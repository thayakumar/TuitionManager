const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const Module = require("node:module");
const ts = require("typescript");
const root = path.resolve(__dirname, "..");

function fixture() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "tuition-review-quest-"));
  process.env.TURSO_DATABASE_URL = `file:${path.join(dir, "test.db")}`;
  delete process.env.TURSO_AUTH_TOKEN;
  let role = "admin";
  let studentId = null;
  const cache = new Map();
  const auth = {
    verifyAdminSession: async () => role === "admin",
    verifyBrowserAdminSession: async () => role === "admin",
    getStudentSession: async () => (role === "student" ? studentId : null),
    createAdminSession: async () => "tok",
    destroyAdminSession: async () => {},
    createStudentSession: async () => {},
    destroyStudentSession: async () => {},
  };

  function resolveTs(base) {
    for (const candidate of [base + ".ts", path.join(base, "index.ts")]) {
      if (fs.existsSync(candidate)) return candidate;
    }
    return null;
  }

  function load(relative) {
    const filename = path.isAbsolute(relative)
      ? relative
      : path.resolve(root, relative);
    if (cache.has(filename)) return cache.get(filename).exports;
    const m = new Module(filename, module);
    m.filename = filename;
    m.paths = Module._nodeModulePaths(root);
    cache.set(filename, m);
    const original = m.require.bind(m);
    m.require = (name) => {
      if (name === "server-only") return {};
      if (name === "next/cache") return { revalidatePath() {} };
      if (name === "next/navigation") {
        return {
          redirect(url) {
            throw new Error(`REDIRECT:${url}`);
          },
          notFound() {
            throw new Error("NOT_FOUND");
          },
        };
      }
      if (name === "./auth" || name === "../auth" || name === "@/lib/auth") {
        return auth;
      }
      if (name.startsWith("@/")) {
        const hit = resolveTs(path.resolve(root, name.slice(2)));
        if (hit) return load(hit);
      }
      if (name.startsWith(".")) {
        const hit = resolveTs(path.resolve(path.dirname(filename), name));
        if (hit) return load(hit);
      }
      return original(name);
    };
    m._compile(
      ts.transpileModule(fs.readFileSync(filename, "utf8"), {
        compilerOptions: {
          module: ts.ModuleKind.CommonJS,
          target: ts.ScriptTarget.ES2022,
          esModuleInterop: true,
        },
      }).outputText,
      filename,
    );
    return m.exports;
  }

  const db = load("lib/db.ts");
  const service = load("lib/review/service.ts");
  const bank = load("lib/review/bank.ts");
  const curriculumMod = load("lib/review/curriculum.ts");
  const validator = load("lib/review/validate.ts");
  const engine = load("lib/review/engine.ts");
  const standards = load("lib/review/standards.ts");
  const form1 = curriculumMod.curriculumFor(1);
  const form2 = curriculumMod.curriculumFor(2);
  const form3 = curriculumMod.curriculumFor(3);
  const form4 = curriculumMod.curriculumFor(4);
  const form5 = curriculumMod.curriculumFor(5);

  return {
    db,
    load,
    crossword: load("lib/review/crossword.ts"),
    crosswordTerms: load("lib/review/content/crossword/index.ts").crosswordTerms,
    service,
    bank,
    curriculumMod,
    validator,
    engine,
    standards,
    form1,
    form2,
    form3,
    form4,
    form5,
    as(nextRole, nextStudentId = null) {
      role = nextRole;
      studentId = nextStudentId;
    },
    async seed() {
      await db.migrate();
      await db.execute(
        "INSERT INTO students(id, name, subject, grade_level, hourly_rate, active) VALUES (1, 'Aiman', 'Asas Sains Komputer', 'Form 1', 50, 1)",
      );
      await db.execute(
        "INSERT INTO students(id, name, subject, grade_level, hourly_rate, active) VALUES (2, 'Mei Ling', 'Asas Sains Komputer', 'Tingkatan 3', 50, 1)",
      );
    },
    close() {
      try {
        db.getClient().close();
      } catch {}
      fs.rmSync(dir, { recursive: true, force: true });
    },
  };
}

/** Every item a round on this level can hold, closing crossword included. */
function poolOf(checkpoint) {
  const items = checkpoint.crossword ? [...checkpoint.items, checkpoint.crossword] : checkpoint.items;
  return new Map(items.map((i) => [i.id, i]));
}

function crosswordResponse(item, pick = () => true) {
  return {
    kind: "crossword",
    words: Object.fromEntries(item.words.map((w, i) => [w.id, pick(w, i) ? w.answer.replace(/ /g, "") : "SALAH"])),
  };
}

function correctResponseFor(rawItem) {
  switch (rawItem.kind) {
    case "crossword":
      return crosswordResponse(rawItem);
    case "mcq":
      return { kind: "mcq", choice: rawItem.answer };
    case "multi":
      return { kind: "multi", choices: [...rawItem.answer] };
    case "order":
      return { kind: "order", order: rawItem.steps.map((s) => s.id) };
    case "match": {
      const pairs = {};
      for (const p of rawItem.pairs) pairs[p.id] = p.id;
      return { kind: "match", pairs };
    }
    case "sort": {
      const placement = {};
      for (const c of rawItem.cards) placement[c.id] = c.bucket;
      return { kind: "sort", placement };
    }
    case "input":
      return { kind: "input", value: rawItem.accept[0] };
    case "bug":
      return { kind: "bug", line: rawItem.answer };
    case "binary":
      return {
        kind: "binary",
        value: rawItem.target.toString(2).padStart(rawItem.bits, "0"),
      };
  }
}

function wrongResponseFor(rawItem) {
  switch (rawItem.kind) {
    case "crossword":
      return crosswordResponse(rawItem, () => false);
    case "mcq": {
      const wrong =
        rawItem.options.find((o) => o.id !== rawItem.answer && o.misconception) ||
        rawItem.options.find((o) => o.id !== rawItem.answer);
      return { kind: "mcq", choice: wrong.id };
    }
    case "multi": {
      const wrong = rawItem.options.find((o) => !rawItem.answer.includes(o.id));
      return { kind: "multi", choices: [wrong.id] };
    }
    case "order":
      return {
        kind: "order",
        order: [...rawItem.steps.map((s) => s.id)].reverse(),
      };
    case "match": {
      const ids = rawItem.pairs.map((p) => p.id);
      const pairs = {};
      ids.forEach((id, idx) => {
        pairs[id] = ids[(idx + 1) % ids.length];
      });
      return { kind: "match", pairs };
    }
    case "sort": {
      const placement = {};
      for (const c of rawItem.cards) {
        const other = rawItem.buckets.find((b) => b.id !== c.bucket);
        placement[c.id] = other.id;
      }
      return { kind: "sort", placement };
    }
    case "input":
      return {
        kind: "input",
        value: rawItem.traps?.[0]?.answer ?? "__definitely_wrong__",
      };
    case "bug":
      return { kind: "bug", line: (rawItem.answer + 1) % rawItem.lines.length };
    case "binary": {
      const right = rawItem.target.toString(2).padStart(rawItem.bits, "0");
      const flipped = (right[0] === "1" ? "0" : "1") + right.slice(1);
      return { kind: "binary", value: flipped };
    }
  }
}

test("Form 1 ASK question bank validates all 42 checkpoints with zero duplicate IDs", () => {
  const f = fixture();
  try {
    const seen = new Set();
    let totalCheckpoints = 0;
    for (const ch of f.form1.chapters) {
      totalCheckpoints += ch.checkpoints.length;
      const errors = f.validator.validateCheckpoints(
        ch.checkpoints,
        ch.misconceptions,
        seen,
      );
      assert.deepEqual(errors, [], `Chapter ${ch.id} had validation errors`);
    }
    assert.equal(f.form1.chapters.length, 4);
    assert.equal(totalCheckpoints, 42);
    assert.equal(f.curriculumMod.parseForm("Form 1"), 1);
    assert.equal(f.curriculumMod.parseForm("Tingkatan 3"), 3);
    assert.equal(f.curriculumMod.parseForm("F5"), 5);
    assert.equal(f.curriculumMod.parseForm("Year 9"), null);
    // These once read as Form 2, 3 and 1 from the last letter before the number.
    for (const text of ["Part 2", "student 3", "Adult 1", "Gift 4", ""]) assert.equal(f.curriculumMod.parseForm(text), null, text);
  } finally {
    f.close();
  }
});

test("sequential 80% gate locks checkpoints until cleared, strips answers from client items, and isolates students & Forms", async () => {
  const f = fixture();
  try {
    await f.seed();

    // Student 1 cannot view Student 2's map
    f.as("student", 1);
    await assert.rejects(() => f.service.getStudentReviewMap(2), /own Review Quest/);

    // Student 2 is Form 3 ("Tingkatan 3") -> scoped to Form 3, cannot start Form 1 checkpoints
    f.as("student", 2);
    const map2 = await f.service.getStudentReviewMap(2);
    assert.equal(map2.student.form, 3);
    assert.equal(map2.status, "ready");
    assert.equal(map2.curriculum.form, 3);
    await assert.rejects(
      () => f.service.startOrResumeCheckpoint(2, "f1-1.1.1"),
      /does not belong to your Form/i,
    );

    // Form 5 ("Tingkatan 5") is ready and rejects Form 1 checkpoints; unset Form ("Year 9") returns unset_form
    await f.db.execute(
      "INSERT INTO students(id, name, subject, grade_level, hourly_rate, active) VALUES (5, 'Kavitha', 'Sains Komputer', 'Tingkatan 5', 65, 1)",
    );
    f.as("student", 5);
    const map5 = await f.service.getStudentReviewMap(5);
    assert.equal(map5.student.form, 5);
    assert.equal(map5.status, "ready");
    assert.equal(map5.curriculum.form, 5);
    await assert.rejects(
      () => f.service.startOrResumeCheckpoint(5, "f1-1.1.1"),
      /does not belong to your Form/i,
    );

    await f.db.execute(
      "INSERT INTO students(id, name, subject, grade_level, hourly_rate, active) VALUES (6, 'Daniel', 'Sains Komputer', 'Year 9', 60, 1)",
    );
    f.as("student", 6);
    const map6 = await f.service.getStudentReviewMap(6);
    assert.equal(map6.student.form, null);
    assert.equal(map6.status, "unset_form");
    await assert.rejects(
      () => f.service.startOrResumeCheckpoint(6, "f1-1.1.1"),
      /not assigned your Form level yet/i,
    );

    // Student 1 (Form 1) sees Station 1 open, checkpoint 1.1.1 unlocked, 1.1.2 locked
    f.as("student", 1);
    const map1 = await f.service.getStudentReviewMap(1);
    assert.equal(map1.status, "ready");
    const ch1 = map1.curriculum.chapters[0];
    assert.equal(ch1.checkpoints[0].checkpointId, "f1-1.1.1");
    assert.equal(ch1.checkpoints[0].unlocked, true);
    assert.equal(ch1.checkpoints[1].checkpointId, "f1-1.1.2");
    assert.equal(ch1.checkpoints[1].unlocked, false);

    // Locked checkpoint rejects start
    await assert.rejects(
      () => f.service.startOrResumeCheckpoint(1, "f1-1.1.2"),
      /locked/i,
    );

    // Start 1.1.1 and verify client items contain NO answer keys or explanations
    const session1 = await f.service.startOrResumeCheckpoint(1, "f1-1.1.1");
    assert.equal(session1.items.length, 8, "seven questions and the closing crossword");
    assert.equal(session1.items.at(-1).kind, "crossword");
    for (const ci of session1.items) {
      assert.equal("answer" in ci, false);
      assert.equal("explanation" in ci, false);
      assert.equal("accept" in ci, false);
    }

    const rawCp1 = f.form1.chapters[0].checkpoints[0];
    const pool = poolOf(rawCp1);

    // Attempt #1: purposely fail (get only 2/7 right < 80%) with 1 high-confidence wrong blind spot
    let lastRes = null;
    for (let idx = 0; idx < session1.items.length; idx++) {
      const ci = session1.items[idx];
      const raw = pool.get(ci.id);
      const resp = idx < 2 ? correctResponseFor(raw) : wrongResponseFor(raw);
      lastRes = await f.service.submitCheckpointAnswer({
        studentId: 1,
        attemptId: session1.attemptId,
        itemId: ci.id,
        response: resp,
        confidence: idx === 2 ? "sure" : "unsure",
        timeMs: 18_000,
      });
    }
    assert.equal(lastRes.completed, true);
    assert.equal(lastRes.summary.passed, false);
    assert(lastRes.summary.scorePct < 80);

    // 1.1.2 MUST STILL BE LOCKED after failing attempt!
    await assert.rejects(
      () => f.service.startOrResumeCheckpoint(1, "f1-1.1.2"),
      /locked/i,
    );

    // Attempt #2: retry 1.1.1 and score 100% (>= 80%)!
    const session2 = await f.service.startOrResumeCheckpoint(1, "f1-1.1.1");
    assert.equal(session2.attemptNumber, 2);
    for (const ci of session2.items) {
      const raw = pool.get(ci.id);
      lastRes = await f.service.submitCheckpointAnswer({
        studentId: 1,
        attemptId: session2.attemptId,
        itemId: ci.id,
        response: correctResponseFor(raw),
        confidence: "sure",
        timeMs: 9_000,
      });
    }
    assert.equal(lastRes.completed, true);
    assert.equal(lastRes.summary.passed, true);
    assert.equal(lastRes.summary.scorePct, 100);
    assert.equal(lastRes.summary.stars, 3);
    assert.equal(lastRes.summary.nextCheckpoint.checkpointId, "f1-1.1.2");

    // 1.1.2 is NOW UNLOCKED!
    const unlockedSession = await f.service.startOrResumeCheckpoint(1, "f1-1.1.2");
    assert.equal(unlockedSession.checkpoint.id, "f1-1.1.2");
  } finally {
    f.close();
  }
});

test("teacher learner-intelligence report captures retries-to-correct, blind spots, gain, tutor unlock, and preserves history across Form promotion", async () => {
  const f = fixture();
  try {
    await f.seed();

    // Play 2.1.2 (Binary to Decimal) via tutor unlock so we also test misconception tags!
    f.as("admin");
    await f.service.setTutorCheckpointUnlock({
      studentId: 1,
      formLevel: 1,
      checkpointId: "f1-2.1.2",
      unlocked: true,
    });

    f.as("student", 1);
    const s1 = await f.service.startOrResumeCheckpoint(1, "f1-2.1.2");
    const rawCp = f.form1.chapters[1].checkpoints.find((c) => c.id === "f1-2.1.2");
    const pool = poolOf(rawCp);

    // Answer every question wrong (using misconception traps where available) with "sure" on first item
    for (let i = 0; i < s1.items.length; i++) {
      const ci = s1.items[i];
      const raw = pool.get(ci.id);
      await f.service.submitCheckpointAnswer({
        studentId: 1,
        attemptId: s1.attemptId,
        itemId: ci.id,
        response: wrongResponseFor(raw),
        confidence: i === 0 ? "sure" : "unsure",
        timeMs: 22_000,
      });
    }

    // Answer everything right from now on. The first retry holds only new
    // questions, so the missed ones come back in the round after it.
    const missed = new Set(s1.items.map((i) => i.id));
    for (const round of [2, 3]) {
      const s2 = await f.service.startOrResumeCheckpoint(1, "f1-2.1.2");
      const repeats = s2.items.filter((i) => i.kind !== "crossword" && missed.has(i.id)).length;
      if (round === 2) assert.equal(repeats, 0, "the second round must hold no question from the first");
      else assert(repeats > 0, "missed questions return once every question has been seen");
      for (const ci of s2.items) {
        const raw = pool.get(ci.id);
        await f.service.submitCheckpointAnswer({
          studentId: 1,
          attemptId: s2.attemptId,
          itemId: ci.id,
          response: correctResponseFor(raw),
          confidence: "sure",
          timeMs: 10_000,
        });
      }
    }

    // Admin inspects learner report
    f.as("admin");
    const report = await f.service.getTeacherStudentReviewReport(1);
    assert.equal(report.viewingForm, 1);
    assert.equal(report.overview.passedCheckpoints, 1);
    assert.equal(report.overview.completedAttempts, 3);
    assert.equal(report.overview.avgNormalisedGainPct, 100);
    assert.equal(
      report.overview.calibration.sureWrong,
      report.items.filter((i) => i.blindSpot).length,
      "calibration counts the latest answer, so it agrees with the question log",
    );
    assert(report.misconceptions.length >= 1);

    const retriedItems = report.items.filter(
      (it) => it.attemptsToFirstCorrect !== null && it.attemptsToFirstCorrect > 1,
    );
    assert(
      retriedItems.length >= 1,
      "Expected at least one item showing multiple attempts needed to get right",
    );

    // Promote student to Form 2 next year -> switches immediately to Form 2 map while Form 1 history stays preserved!
    await f.service.setStudentReviewForm({ studentId: 1, formLevel: 2 });
    f.as("student", 1);
    const promotedMap = await f.service.getStudentReviewMap(1);
    assert.equal(promotedMap.student.form, 2);
    assert.equal(promotedMap.status, "ready");
    assert.equal(promotedMap.curriculum.form, 2);
    assert.equal(promotedMap.curriculum.chapters[0].checkpoints[0].checkpointId, "f2-1.1.1");
    assert.equal(promotedMap.curriculum.chapters[0].checkpoints[0].passed, false);

    // Form 2 student cannot start Form 1 checkpoints
    await assert.rejects(
      () => f.service.startOrResumeCheckpoint(1, "f1-1.1.1"),
      /does not belong to your Form/i,
    );

    f.as("admin");
    const archivedForm1 = await f.service.getTeacherStudentReviewReport(1, 1);
    assert.deepEqual(archivedForm1.historicalForms, [1, 2]);
    assert.equal(archivedForm1.overview.passedCheckpoints, 1);
    assert.equal(archivedForm1.overview.completedAttempts, 3);
  } finally {
    f.close();
  }
});

test("Form 2 (Tingkatan 2) ASK question bank validates all 36 checkpoints in Bahasa Melayu, maps KSSM standards, and supports gameplay & Bank Studio CRUD", async () => {
  const f = fixture();
  try {
    await f.seed();
    const seen = new Set();
    for (const ch of f.form1.chapters) {
      assert.deepEqual(
        f.validator.validateCheckpoints(ch.checkpoints, ch.misconceptions, seen),
        [],
      );
    }

    let totalF2Checkpoints = 0;
    let totalF2Questions = 0;
    for (const ch of f.form2.chapters) {
      totalF2Checkpoints += ch.checkpoints.length;
      const errors = f.validator.validateCheckpoints(
        ch.checkpoints,
        ch.misconceptions,
        seen,
      );
      assert.deepEqual(errors, [], `Form 2 chapter ${ch.id} had validation errors`);
      for (const cp of ch.checkpoints) {
        totalF2Questions += cp.items.length;
        assert.ok(
          f.standards.FORM2_STANDARDS[cp.id],
          `Missing FORM2_STANDARDS entry for ${cp.id}`,
        );
      }
    }
    assert.equal(f.form2.chapters.length, 3);
    assert.equal(totalF2Checkpoints, 36);
    assert(totalF2Questions >= 380);
    assert.deepEqual(f.curriculumMod.availableForms(), [1, 2, 3, 4, 5]);

    // Enrol a Tingkatan 2 student and verify sequential 80% gate on f2-1.1.1 -> f2-1.1.2-i
    await f.db.execute(
      "INSERT INTO students(id, name, subject, grade_level, hourly_rate, active) VALUES (3, 'Siti', 'Asas Sains Komputer', 'Tingkatan 2', 55, 1)",
    );
    f.as("student", 3);
    const map = await f.service.getStudentReviewMap(3);
    assert.equal(map.status, "ready");
    assert.equal(map.curriculum.form, 2);
    assert.equal(map.curriculum.chapters[0].checkpoints[0].checkpointId, "f2-1.1.1");
    assert.equal(map.curriculum.chapters[0].checkpoints[1].checkpointId, "f2-1.1.2-i");
    assert.equal(map.curriculum.chapters[0].checkpoints[1].unlocked, false);

    const session = await f.service.startOrResumeCheckpoint(3, "f2-1.1.1");
    const rawCp = f.form2.chapters[0].checkpoints[0];
    const pool = poolOf(rawCp);
    let last = null;
    for (const ci of session.items) {
      last = await f.service.submitCheckpointAnswer({
        studentId: 3,
        attemptId: session.attemptId,
        itemId: ci.id,
        response: correctResponseFor(pool.get(ci.id)),
        confidence: "sure",
        timeMs: 12_000,
      });
    }
    assert.equal(last.summary.passed, true);
    assert.equal(last.summary.nextCheckpoint.checkpointId, "f2-1.1.2-i");

    // Admin manages Form 2 Question Bank Studio
    f.as("admin");
    const bank2 = await f.bank.getTeacherQuestionBank(2);
    assert.equal(bank2.form, 2);
    assert.equal(bank2.chapters.length, 3);
    const added2 = await f.bank.saveTeacherBankItem({
      formLevel: 2,
      checkpointId: "f2-1.1.1",
      item: {
        id: "",
        kind: "mcq",
        skill: "recall",
        prompt: "Soalan tambahan guru: manakah digit sah sistem nombor perlapanan?",
        options: [
          { id: "a", text: "0 hingga 7" },
          { id: "b", text: "0 hingga 8" },
          { id: "c", text: "0 hingga 9" },
        ],
        answer: "a",
        explanation: "Sistem nombor perlapanan hanya menggunakan digit 0 hingga 7.",
      },
    });
    assert(added2.itemId.startsWith("custom-f2-1.1.1-"));
  } finally {
    f.close();
  }
});

test("Form 3 (Tingkatan 3) ASK question bank validates all 45 checkpoints in Bahasa Melayu, maps KSSM standards, and supports gameplay & Bank Studio CRUD", async () => {
  const f = fixture();
  try {
    await f.seed();
    const seen = new Set();
    for (const ch of [...f.form1.chapters, ...f.form2.chapters]) {
      assert.deepEqual(
        f.validator.validateCheckpoints(ch.checkpoints, ch.misconceptions, seen),
        [],
      );
    }

    let totalF3Checkpoints = 0;
    let totalF3Questions = 0;
    for (const ch of f.form3.chapters) {
      totalF3Checkpoints += ch.checkpoints.length;
      const errors = f.validator.validateCheckpoints(
        ch.checkpoints,
        ch.misconceptions,
        seen,
      );
      assert.deepEqual(errors, [], `Form 3 chapter ${ch.id} had validation errors`);
      for (const cp of ch.checkpoints) {
        totalF3Questions += cp.items.length;
        assert.ok(
          f.standards.FORM3_STANDARDS[cp.id],
          `Missing FORM3_STANDARDS entry for ${cp.id}`,
        );
      }
    }
    assert.equal(f.form3.chapters.length, 4);
    assert.equal(totalF3Checkpoints, 45);
    assert(totalF3Questions >= 470);

    // Student 2 (Mei Ling, Tingkatan 3) plays f3-1.1.1-i and unlocks f3-1.1.1-ii at >= 80%
    f.as("student", 2);
    const map3 = await f.service.getStudentReviewMap(2);
    assert.equal(map3.status, "ready");
    assert.equal(map3.curriculum.form, 3);
    assert.equal(map3.curriculum.chapters[0].checkpoints[0].checkpointId, "f3-1.1.1-i");
    assert.equal(map3.curriculum.chapters[0].checkpoints[1].checkpointId, "f3-1.1.1-ii");
    assert.equal(map3.curriculum.chapters[0].checkpoints[1].unlocked, false);

    const session3 = await f.service.startOrResumeCheckpoint(2, "f3-1.1.1-i");
    const rawCp3 = f.form3.chapters[0].checkpoints[0];
    const pool3 = poolOf(rawCp3);
    let last3 = null;
    for (const ci of session3.items) {
      last3 = await f.service.submitCheckpointAnswer({
        studentId: 2,
        attemptId: session3.attemptId,
        itemId: ci.id,
        response: correctResponseFor(pool3.get(ci.id)),
        confidence: "sure",
        timeMs: 12_000,
      });
    }
    assert.equal(last3.summary.passed, true);
    assert.equal(last3.summary.nextCheckpoint.checkpointId, "f3-1.1.1-ii");

    // Admin manages Form 3 Question Bank Studio
    f.as("admin");
    const bank3 = await f.bank.getTeacherQuestionBank(3);
    assert.equal(bank3.form, 3);
    assert.equal(bank3.chapters.length, 4);
    const added3 = await f.bank.saveTeacherBankItem({
      formLevel: 3,
      checkpointId: "f3-2.1.1",
      item: {
        id: "",
        kind: "mcq",
        skill: "recall",
        prompt: "Soalan tambahan guru: perkataan Yunani kryptos membawa maksud?",
        options: [
          { id: "a", text: "Sembunyi" },
          { id: "b", text: "Tulis" },
          { id: "c", text: "Kunci" },
        ],
        answer: "a",
        explanation: "Kryptos bermaksud sembunyi manakala graphein bermaksud tulis.",
      },
    });
    assert(added3.itemId.startsWith("custom-f3-2.1.1-"));
  } finally {
    f.close();
  }
});

test("Form 4 (Tingkatan 4) Sains Komputer question bank validates all 65 checkpoints in Bahasa Melayu, maps KSSM standards, and supports gameplay & Bank Studio CRUD", async () => {
  const f = fixture();
  try {
    await f.seed();
    const seen = new Set();
    for (const ch of [
      ...f.form1.chapters,
      ...f.form2.chapters,
      ...f.form3.chapters,
    ]) {
      assert.deepEqual(
        f.validator.validateCheckpoints(ch.checkpoints, ch.misconceptions, seen),
        [],
      );
    }

    let totalF4Checkpoints = 0;
    let totalF4Questions = 0;
    for (const ch of f.form4.chapters) {
      totalF4Checkpoints += ch.checkpoints.length;
      const errors = f.validator.validateCheckpoints(
        ch.checkpoints,
        ch.misconceptions,
        seen,
      );
      assert.deepEqual(errors, [], `Form 4 chapter ${ch.id} had validation errors`);
      for (const cp of ch.checkpoints) {
        totalF4Questions += cp.items.length;
        assert.ok(
          f.standards.FORM4_STANDARDS[cp.id],
          `Missing FORM4_STANDARDS entry for ${cp.id}`,
        );
      }
    }
    assert.equal(f.form4.subject, "Sains Komputer");
    assert.equal(f.form4.chapters.length, 3);
    assert.equal(totalF4Checkpoints, 65);
    assert(totalF4Questions >= 660);

    // Enrol a Tingkatan 4 Sains Komputer student and verify sequential 80% gate on f4-1.1.1 -> f4-1.1.2
    await f.db.execute(
      "INSERT INTO students(id, name, subject, grade_level, hourly_rate, active) VALUES (4, 'Ravi', 'Sains Komputer', 'Tingkatan 4', 60, 1)",
    );
    f.as("student", 4);
    const map4 = await f.service.getStudentReviewMap(4);
    assert.equal(map4.status, "ready");
    assert.equal(map4.curriculum.form, 4);
    assert.equal(map4.curriculum.subject, "Sains Komputer");
    assert.equal(map4.curriculum.chapters[0].checkpoints[0].checkpointId, "f4-1.1.1");
    assert.equal(map4.curriculum.chapters[0].checkpoints[1].checkpointId, "f4-1.1.2");
    assert.equal(map4.curriculum.chapters[0].checkpoints[1].unlocked, false);

    const session4 = await f.service.startOrResumeCheckpoint(4, "f4-1.1.1");
    const rawCp4 = f.form4.chapters[0].checkpoints[0];
    const pool4 = poolOf(rawCp4);
    let last4 = null;
    for (const ci of session4.items) {
      last4 = await f.service.submitCheckpointAnswer({
        studentId: 4,
        attemptId: session4.attemptId,
        itemId: ci.id,
        response: correctResponseFor(pool4.get(ci.id)),
        confidence: "sure",
        timeMs: 12_000,
      });
    }
    assert.equal(last4.summary.passed, true);
    assert.equal(last4.summary.nextCheckpoint.checkpointId, "f4-1.1.2");

    // Admin manages Form 4 Question Bank Studio
    f.as("admin");
    const bank4 = await f.bank.getTeacherQuestionBank(4);
    assert.equal(bank4.form, 4);
    assert.equal(bank4.chapters.length, 3);
    const added4 = await f.bank.saveTeacherBankItem({
      formLevel: 4,
      checkpointId: "f4-1.1.1",
      item: {
        id: "",
        kind: "mcq",
        skill: "recall",
        prompt: "Soalan tambahan guru: komponen manakah dalam komputer yang melaksanakan arahan penyelesaian masalah?",
        options: [
          { id: "a", text: "Unit Pemprosesan Utama (CPU)" },
          { id: "b", text: "Papan Kekunci" },
          { id: "c", text: "Pencetak" },
        ],
        answer: "a",
        explanation: "CPU melaksanakan arahan yang diterima bagi memproses data kepada maklumat.",
      },
    });
    assert(added4.itemId.startsWith("custom-f4-1.1.1-"));
  } finally {
    f.close();
  }
});

test("Form 5 (Tingkatan 5) Sains Komputer question bank validates all 59 checkpoints in Bahasa Melayu, maps KSSM standards, and supports gameplay & Bank Studio CRUD", async () => {
  const f = fixture();
  try {
    await f.seed();
    const seen = new Set();
    for (const ch of [
      ...f.form1.chapters,
      ...f.form2.chapters,
      ...f.form3.chapters,
      ...f.form4.chapters,
    ]) {
      assert.deepEqual(
        f.validator.validateCheckpoints(ch.checkpoints, ch.misconceptions, seen),
        [],
      );
    }

    let totalF5Checkpoints = 0;
    let totalF5Questions = 0;
    for (const ch of f.form5.chapters) {
      totalF5Checkpoints += ch.checkpoints.length;
      const errors = f.validator.validateCheckpoints(
        ch.checkpoints,
        ch.misconceptions,
        seen,
      );
      assert.deepEqual(errors, [], `Form 5 chapter ${ch.id} had validation errors`);
      for (const cp of ch.checkpoints) {
        totalF5Questions += cp.items.length;
        assert.ok(
          f.standards.FORM5_STANDARDS[cp.id],
          `Missing FORM5_STANDARDS entry for ${cp.id}`,
        );
      }
    }
    assert.equal(f.form5.subject, "Sains Komputer");
    assert.equal(f.form5.chapters.length, 3);
    assert.equal(totalF5Checkpoints, 59);
    assert(totalF5Questions >= 600);

    // Enrol a Tingkatan 5 Sains Komputer student and verify sequential 80% gate on f5-1.1.1 -> f5-1.1.2
    await f.db.execute(
      "INSERT INTO students(id, name, subject, grade_level, hourly_rate, active) VALUES (5, 'Kavitha', 'Sains Komputer', 'Tingkatan 5', 65, 1)",
    );
    f.as("student", 5);
    const map5 = await f.service.getStudentReviewMap(5);
    assert.equal(map5.status, "ready");
    assert.equal(map5.curriculum.form, 5);
    assert.equal(map5.curriculum.subject, "Sains Komputer");
    assert.equal(map5.curriculum.chapters[0].checkpoints[0].checkpointId, "f5-1.1.1");
    assert.equal(map5.curriculum.chapters[0].checkpoints[1].checkpointId, "f5-1.1.2");
    assert.equal(map5.curriculum.chapters[0].checkpoints[1].unlocked, false);

    const session5 = await f.service.startOrResumeCheckpoint(5, "f5-1.1.1");
    const rawCp5 = f.form5.chapters[0].checkpoints[0];
    const pool5 = poolOf(rawCp5);
    let last5 = null;
    for (const ci of session5.items) {
      last5 = await f.service.submitCheckpointAnswer({
        studentId: 5,
        attemptId: session5.attemptId,
        itemId: ci.id,
        response: correctResponseFor(pool5.get(ci.id)),
        confidence: "sure",
        timeMs: 12_000,
      });
    }
    assert.equal(last5.summary.passed, true);
    assert.equal(last5.summary.nextCheckpoint.checkpointId, "f5-1.1.2");

    // Admin manages Form 5 Question Bank Studio
    f.as("admin");
    const bank5 = await f.bank.getTeacherQuestionBank(5);
    assert.equal(bank5.form, 5);
    assert.equal(bank5.chapters.length, 3);
    const added5 = await f.bank.saveTeacherBankItem({
      formLevel: 5,
      checkpointId: "f5-1.3.1",
      item: {
        id: "",
        kind: "mcq",
        skill: "recall",
        prompt: "Soalan tambahan guru: bahan logam apakah menyambungkan serpihan silikon kepada pin litar bersepadu?",
        options: [
          { id: "a", text: "Lembaran emas" },
          { id: "b", text: "Plastik PVC" },
          { id: "c", text: "Getah asli" },
        ],
        answer: "a",
        explanation: "Lembaran emas digunakan untuk menyambungkan serpihan silikon pada pin-pin litar bersepadu.",
      },
    });
    assert(added5.itemId.startsWith("custom-f5-1.3.1-"));
  } finally {
    f.close();
  }
});

test("teacher question bank supports adding, editing, deleting, and restoring questions with live overlay", async () => {
  const f = fixture();
  try {
    await f.seed();

    // Students cannot mutate the question bank
    f.as("student", 1);
    await assert.rejects(() => f.bank.getTeacherQuestionBank(1), /Tutor access/);

    // Admin adds a custom MCQ question to 1.1.1 (Match Up supports match & mcq)
    f.as("admin");
    const added = await f.bank.saveTeacherBankItem({
      formLevel: 1,
      checkpointId: "f1-1.1.1",
      item: {
        id: "",
        kind: "mcq",
        skill: "apply",
        prompt: "Custom teacher question: splitting a robotics build into chassis, sensors, and code is?",
        options: [
          { id: "a", text: "Decomposition (Leraian)" },
          { id: "b", text: "Abstraction (Peniskalaan)" },
          { id: "c", text: "Generalisation (Pengitlakan)" },
        ],
        answer: "a",
        explanation: "Breaking a build into subsystems is decomposition.",
      },
    });
    assert(added.itemId.startsWith("custom-f1-1.1.1-"));

    // Edit built-in question f1-1.1.1-q05
    await f.bank.saveTeacherBankItem({
      formLevel: 1,
      checkpointId: "f1-1.1.1",
      item: {
        id: "f1-1.1.1-q05",
        kind: "mcq",
        skill: "analyse",
        prompt: "Updated prompt by Cikgu: ignoring wrapper cartoons when baking 60 cupcakes uses?",
        options: [
          { id: "a", text: "Abstraction (Peniskalaan)" },
          { id: "b", text: "Decomposition (Leraian)" },
          { id: "c", text: "Pattern recognition" },
        ],
        answer: "a",
        explanation: "Updated teacher explanation.",
      },
    });

    // Delete built-in question f1-1.1.1-q01 (soft-hides it)
    await f.bank.deleteTeacherBankItem({
      formLevel: 1,
      checkpointId: "f1-1.1.1",
      itemId: "f1-1.1.1-q01",
    });

    const eff = await f.bank.loadEffectiveCurriculum(1);
    const cp = eff.chapters[0].checkpoints[0];
    assert.equal(cp.items.some((i) => i.id === "f1-1.1.1-q01"), false);
    assert.equal(cp.items.some((i) => i.id === added.itemId), true);
    assert.match(
      cp.items.find((i) => i.id === "f1-1.1.1-q05").prompt,
      /Updated prompt by Cikgu/,
    );

    // Restore f1-1.1.1-q01 back to textbook default
    await f.bank.restoreBuiltinBankItem({
      formLevel: 1,
      checkpointId: "f1-1.1.1",
      itemId: "f1-1.1.1-q01",
    });
    const effAfterRestore = await f.bank.loadEffectiveCurriculum(1);
    assert.equal(
      effAfterRestore.chapters[0].checkpoints[0].items.some(
        (i) => i.id === "f1-1.1.1-q01",
      ),
      true,
    );
  } finally {
    f.close();
  }
});


test("typed answers honour case-sensitive keys and curly quotes, and the validator rejects answer-revealing hints", () => {
  const f = fixture();
  try {
    const all = [f.form1, f.form2, f.form3, f.form4, f.form5].flatMap((form) =>
      form.chapters.flatMap((ch) => ch.checkpoints.flatMap((cp) => cp.items.map((item) => ({ item, ch })))),
    );
    const find = (id) => {
      const hit = all.find((x) => x.item.id === id);
      assert.ok(hit, `missing item ${id}`);
      return hit;
    };
    const grade = (id, value) => {
      const { item, ch } = find(id);
      return f.engine.gradeItem(item, { kind: "input", value }, ch.misconceptions);
    };

    // Java keys: the exact case is right, the wrong case is a tagged misconception.
    assert.equal(grade("f4-1.3.4-q02", "String").correct, true);
    assert.equal(grade("f4-1.3.4-q02", "string").correct, false);
    assert.equal(grade("f4-1.3.4-q02", "string").misconception, "mc-f4-1a-java-syntax-literal");
    assert.equal(grade("f4-1.3.4-q05", "True").correct, false);
    assert.equal(grade("f4-1.3.6-q05", " System.in ").correct, true);
    assert.equal(grade("f1-2.1.6-q05", "m").correct, false);

    // Phone keyboards type curly quotes; they grade like straight ones.
    assert.equal(grade("f4-1.4.1-ii-q06", "case \u2018B\u2019:").correct, true);
    assert.equal(grade("f4-1.4.1-ii-q06", "case 'b':").misconception, "mc-f4-1b-case-sensitive");

    // Items without the flag stay case-insensitive.
    assert.equal(grade("f1-4.2.3-q01", "<H1>").correct, true);

    // Students see the case note flag, never the key.
    const client = f.engine.toClientItem(find("f4-1.3.4-q02").item, 7);
    assert.equal(client.caseSensitive, true);
    assert.equal("accept" in client, false);

    // Numeric keys with decimals and the fixed rounding item.
    assert.equal(grade("f5-2.1-b03", "331.67").correct, true);
    assert.equal(grade("f5-2.1-b03", "331.66").correct, false);
    assert.equal(grade("f3-2.1.3-iii-q06", "MERDEKA").correct, true);

    // Validator: hints that reveal the key, negative numeric keys and numbered steps are errors.
    const base = { skill: "apply", explanation: "x" };
    const items = [
      { ...base, id: "t-ph", kind: "input", prompt: "p", accept: ["1011"], placeholder: "Contoh: 1011" },
      { ...base, id: "t-ex", kind: "input", prompt: "Tulis bit (seperti `1,1`)", accept: ["1,1"] },
      { ...base, id: "t-neg", kind: "input", prompt: "p", inputMode: "numeric", accept: ["-1"] },
      { ...base, id: "t-cs", kind: "input", prompt: "p", caseSensitive: true, accept: ["String"], traps: [{ answer: "string", misconception: "m" }] },
      { ...base, id: "t-ci", kind: "input", prompt: "p", accept: ["String"], traps: [{ answer: "string", misconception: "m" }] },
      { ...base, id: "t-ord", kind: "order", prompt: "p", steps: [{ id: "s1", text: "Langkah 1: a" }, { id: "s2", text: "2. b" }, { id: "s3", text: "3.14 ialah pi" }, { id: "s4", text: "3NF: c" }] },
      { ...base, id: "t-ok1", kind: "input", prompt: "p", accept: ["7"] },
    ];
    const errors = f.validator.validateCheckpoints(
      [{ id: "t", code: "t", title: "t", titleMs: "t", objective: "t", game: "escape-room", draw: 5, items }],
      { m: "m" },
    ).filter((e) => e.startsWith("t-"));
    assert.deepEqual(errors.sort(), [
      "t-ci: trap equals an accepted answer",
      "t-ex: prompt format example shows an accepted answer",
      't-neg: numeric input has a negative answer, but the decimal keypad has no minus key (use inputMode "text")',
      "t-ord: step s1 starts with a position label, which gives the order away",
      "t-ord: step s2 starts with a position label, which gives the order away",
      "t-ord: step s4 starts with a position label, which gives the order away",
      "t-ph: placeholder shows an accepted answer",
    ]);
  } finally {
    f.close();
  }
});

test("order items accept listed alternative orders, match pairs record misconceptions, and question text renders light markdown", () => {
  const f = fixture();
  try {
    const base = { skill: "apply", explanation: "x", prompt: "p" };
    const order = {
      ...base,
      id: "t-alt",
      kind: "order",
      steps: [
        { id: "a", text: "x = int(input())" },
        { id: "b", text: "y = int(input())" },
        { id: "c", text: "print(x + y)" },
      ],
      altOrders: [["b", "a", "c"]],
    };
    const gradeOrder = (ids) => f.engine.gradeItem(order, { kind: "order", order: ids }, {});
    assert.equal(gradeOrder(["a", "b", "c"]).correct, true);
    assert.equal(gradeOrder(["b", "a", "c"]).correct, true);
    assert.equal(gradeOrder(["c", "a", "b"]).correct, false);
    assert.equal(gradeOrder(["a", "b"]).correct, false);
    // The client never receives an order that is already correct, nor the alternatives.
    for (let seed = 1; seed <= 40; seed++) {
      const client = f.engine.toClientItem(order, seed);
      assert.equal("altOrders" in client, false);
      assert.equal(gradeOrder(client.steps.map((s) => s.id)).correct, false);
    }
    assert.match(f.standards.formatItemAnswerKey(order), /also correct: 2-1-3/);

    // A base written as a trailing subscript is notation, in every input mode.
    const gradeInput = (item, value) => f.engine.gradeItem({ ...base, id: "t-in", kind: "input", ...item }, { kind: "input", value }, {}).correct;
    assert.equal(gradeInput({ accept: ["1011"] }, "1011₂"), true);
    assert.equal(gradeInput({ accept: ["1011"] }, "(1011)₂"), true);
    assert.equal(gradeInput({ accept: ["A5"] }, "A5₁₆"), true);
    assert.equal(gradeInput({ accept: ["53"], inputMode: "numeric" }, "53₈"), true);
    assert.equal(gradeInput({ accept: ["1011"] }, "1012₂"), false);

    const match = {
      ...base,
      id: "t-match",
      kind: "match",
      pairs: [
        { id: "p1", left: "RAM", right: "Meruap", misconception: "ram-rom" },
        { id: "p2", left: "ROM", right: "Tidak meruap" },
        { id: "p3", left: "CPU", right: "Memproses" },
      ],
    };
    const wrong = f.engine.gradeItem(match, { kind: "match", pairs: { p1: "p2", p2: "p1", p3: "p3" } }, {});
    assert.equal(wrong.misconception, "ram-rom");
    const right = f.engine.gradeItem(match, { kind: "match", pairs: { p1: "p1", p2: "p2", p3: "p3" } }, {});
    assert.equal(right.misconception, null);

    const errors = f.validator
      .validateCheckpoints(
        [
          {
            id: "t",
            code: "t",
            title: "t",
            titleMs: "t",
            objective: "t",
            game: "escape-room",
            draw: 3,
            items: [
              { ...order, id: "t-bad", altOrders: [["a", "b", "c"], ["a", "a", "c"]] },
              { ...match, id: "t-tag", pairs: match.pairs.map((p) => ({ ...p, misconception: p.misconception && "nope" })) },
              { ...base, id: "t-tex", kind: "input", prompt: "Kira $\\lceil \\sqrt{n} \\rceil$", accept: ["4"] },
            ],
          },
        ],
        { "ram-rom": "m" },
      )
      .filter((e) => e.startsWith("t-"));
    assert.deepEqual(errors.sort(), [
      "t-bad: altOrders repeats an accepted order",
      "t-bad: each altOrders entry must list every step id exactly once",
      't-tag: unknown misconception "nope" (pair p1)',
      "t-tex: prompt uses LaTeX, which the player shows as raw text (write it with Unicode, e.g. ⌈√n⌉)",
    ]);
  } finally {
    f.close();
  }

  const filename = path.join(root, "lib/review/quest-text.ts");
  const m = new Module(filename, module);
  m.filename = filename;
  m.paths = Module._nodeModulePaths(root);
  m._compile(
    ts.transpileModule(fs.readFileSync(filename, "utf8"), {
      compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
    }).outputText,
    filename,
  );
  const { parseQuestText, questTextPlain } = m.exports;
  assert.deepEqual(parseQuestText("Apakah **output** bagi `print(2**3)`?"), [
    {
      kind: "text",
      spans: [
        { text: "Apakah " },
        { text: "output", bold: true },
        { text: " bagi " },
        { text: "print(2**3)", code: true },
        { text: "?" },
      ],
    },
  ]);
  // Python's power operator in plain text is not bold.
  assert.deepEqual(parseQuestText("x ** 2 dan 2**3"), [{ kind: "text", spans: [{ text: "x ** 2 dan 2**3" }] }]);
  // Bold may wrap inline code.
  assert.deepEqual(parseQuestText("**Guna `int()`** dulu")[0].spans, [
    { text: "Guna ", bold: true },
    { text: "int()", code: true, bold: true },
    { text: " dulu" },
  ]);
  // Fenced code keeps its indentation and splits the text around it.
  const blocks = parseQuestText("Kod:\n```python\nfor i in range(2):\n    print(i)\n```\nOutput?");
  assert.deepEqual(blocks.map((b) => b.kind), ["text", "code", "text"]);
  assert.equal(blocks[1].lang, "python");
  assert.equal(blocks[1].text, "for i in range(2):\n    print(i)");
  assert.equal(questTextPlain("Nilai **`x`**"), "Nilai x");
});

/** Play one round. `score(item, index)` says whether to answer correctly. */
async function playRound(f, studentId, checkpoint, score, options = {}) {
  const pool = poolOf(checkpoint);
  const session = await f.service.startOrResumeCheckpoint(studentId, checkpoint.id, { forceRestart: !!options.restart });
  const items = session.items.slice(0, options.stopAfter ?? session.items.length);
  let last = null;
  for (const [index, ci] of items.entries()) {
    const raw = pool.get(ci.id);
    last = await f.service.submitCheckpointAnswer({
      studentId,
      attemptId: session.attemptId,
      itemId: ci.id,
      response: score(raw, index) ? correctResponseFor(raw) : wrongResponseFor(raw),
      confidence: options.confidence ?? "sure",
      timeMs: 5_000,
    });
  }
  return { session, last };
}

test("theory crosswords: valid terms, solvable grids, and a boss that repeats every term of its section", () => {
  const f = fixture();
  try {
    let grids = 0;
    for (const form of [1, 2, 3, 4, 5]) {
      const curriculum = f.curriculumMod.curriculumFor(form);
      const levels = curriculum.chapters.flatMap((c) => c.checkpoints);
      const leaves = levels.filter((c) => !c.boss);
      const terms = f.crosswordTerms[form];
      assert.deepEqual(f.validator.validateCrosswordTerms(terms, new Set(leaves.map((c) => c.code))), []);
      for (const leaf of leaves) assert(leaf.crossword?.words.length >= 4, `Form ${form} ${leaf.code} needs a crossword`);
      for (const cp of levels) {
        assert(cp.crossword, `${cp.id} needs a crossword`);
        grids++;
        if (cp.boss) {
          const section = f.crossword.sectionOf(cp.code);
          const inSection = leaves.filter((l) => f.crossword.sectionOf(l.code) === section).flatMap((l) => l.crossword.words);
          const letters = (list) => [...new Set(list.map((w) => f.crossword.gridLetters(w.answer)))].sort();
          assert.deepEqual(letters(cp.crossword.words), letters(inSection), `boss ${cp.code} must hold every term of its section`);
          assert.equal(cp.crossword.words.length, letters(inSection).length, `boss ${cp.code} asks each term once`);
        }
        for (const seed of [1, 987654321]) {
          const layout = f.crossword.layoutCrossword(cp.crossword.words, seed);
          assert.deepEqual(layout, f.crossword.layoutCrossword(cp.crossword.words, seed), "a resumed round shows the same grid");
          assert.equal(new Set(layout.words.map((w) => w.id)).size, cp.crossword.words.length);
          const text = new Map(cp.crossword.words.map((w) => [w.id, f.crossword.gridLetters(w.answer)]));
          const cells = new Map();
          for (const w of layout.words)
            [...text.get(w.id)].forEach((ch, i) => {
              const at = `${w.row + (w.dir === "down" ? i : 0)},${w.col + (w.dir === "across" ? i : 0)}`;
              assert(!cells.has(at) || cells.get(at) === ch, `${cp.id}: two letters in one square`);
              cells.set(at, ch);
            });
          // Every run of two or more letters must be a real word, or the clues would not match the grid.
          let runs = 0;
          for (const [r, c] of [[0, 1], [1, 0]])
            for (const at of cells.keys()) {
              const [row, col] = at.split(",").map(Number);
              if (!cells.has(`${row - r},${col - c}`) && cells.has(`${row + r},${col + c}`)) runs++;
            }
          assert.equal(runs, cp.crossword.words.length, `${cp.id}: stray letters touch in the grid`);
        }
      }
    }
    assert.equal(grids, 247, "every level of every form closes with a crossword");
  } finally {
    f.close();
  }
});

test("every level holds two full rounds, so a retry can always bring new questions", () => {
  const f = fixture();
  try {
    const short = [1, 2, 3, 4, 5].flatMap((form) =>
      f.curriculumMod
        .curriculumFor(form)
        .chapters.flatMap((c) => c.checkpoints)
        .filter((cp) => cp.items.length < 2 * cp.draw)
        .map((cp) => `${cp.id}: ${cp.items.length} questions, a round draws ${cp.draw}`),
    );
    assert.deepEqual(short, []);
  } finally {
    f.close();
  }
});

test("the crossword closes the round, never sends answers, counts towards 80% and cannot be skipped or carry a round alone", async () => {
  const f = fixture();
  try {
    await f.seed();
    for (let n = 1; n <= 20; n++) {
      const marks = f.crossword.crosswordMarks(n);
      assert(n / (n + marks) < 0.8, `${n} questions alone must stay under 80%`);
      assert(marks / (n + marks) <= 0.5, `${n}: the crossword must not outweigh the questions`);
    }
    const [first, second] = f.form1.chapters[0].checkpoints;
    f.as("student", 1);
    const skipped = await playRound(f, 1, first, (item) => item.kind !== "crossword");
    const sent = skipped.session.items.at(-1);
    assert.equal(sent.kind, "crossword");
    assert(!/"answer|answerEn|clueEn|"words"/.test(JSON.stringify(sent)));
    for (const w of first.crossword.words) assert(!JSON.stringify(sent).includes(`"${w.answer}"`));
    assert.equal(sent.entries.length, first.crossword.words.length);
    assert.equal(skipped.last.summary.passed, false, "all questions right but no crossword is not a pass");
    assert.equal(skipped.last.summary.scorePct, 70, "7 questions + 3 crossword marks");
    assert.deepEqual(
      Object.values(skipped.last.result.words).map((w) => w.correct),
      first.crossword.words.map(() => false),
    );

    const memorised = await playRound(f, 1, first, (item) => item.kind === "crossword");
    assert.equal(memorised.last.summary.scorePct, 30);
    assert.equal(memorised.last.summary.passed, false);

    // Junk keys are dropped before the answer is stored.
    const session = await f.service.startOrResumeCheckpoint(1, first.id);
    await f.service.submitCheckpointAnswer({
      studentId: 1, attemptId: session.attemptId, itemId: first.crossword.id, confidence: null, timeMs: 1,
      response: { kind: "crossword", words: { [first.crossword.words[0].id]: "a".repeat(500), junk: "x" } },
    });
    const stored = await f.db.queryOne("SELECT response_json FROM review_item_responses WHERE attempt_id = ?", [session.attemptId]);
    const words = JSON.parse(stored.response_json).words;
    assert.equal("junk" in words, false);
    assert.equal(words[first.crossword.words[0].id].length, 24);

    const passed = await playRound(f, 1, first, () => true, { restart: true });
    assert.equal(passed.last.summary.scorePct, 100);
    assert.equal(passed.last.summary.nextCheckpoint.checkpointId, second.id);
  } finally {
    f.close();
  }
});

test("teaching recommendations fit the skill and do not call one wrong answer a pattern", async () => {
  const f = fixture();
  try {
    await f.seed();
    const [first] = f.form1.chapters[0].checkpoints;
    f.as("student", 1);
    const session = await f.service.startOrResumeCheckpoint(1, first.id);
    const pool = poolOf(first);
    const tagged = session.items.map((ci) => pool.get(ci.id)).find((i) => i.kind === "mcq" && i.options.some((o) => o.misconception));
    assert(tagged, "the round needs a multiple choice question with a tagged wrong option");
    const trap = tagged.options.find((o) => o.misconception);
    for (const ci of session.items) {
      const raw = pool.get(ci.id);
      await f.service.submitCheckpointAnswer({
        studentId: 1, attemptId: session.attemptId, itemId: ci.id, confidence: "sure", timeMs: 100,
        response: raw === tagged ? { kind: "mcq", choice: trap.id } : correctResponseFor(raw),
      });
    }
    f.as("admin");
    const oneSlip = (await f.service.getTeacherStudentReviewReport(1)).recommendations;
    const hint = oneSlip.find((r) => /misconception/i.test(r.title));
    assert.match(hint.title, /^Possible misconception \(1 question/);
    assert.equal(hint.severity, "focus");
    assert.equal(oneSlip.some((r) => r.severity === "critical"), false);

    // Weak recall gets recall practice, not trace tables.
    const played = new Set(session.items.map((ci) => ci.id));
    const recall = f.form1.chapters.flatMap((c) => c.checkpoints).flatMap((cp) => cp.items.map((item) => ({ cp, item })))
      .filter(({ item }) => item.skill === "recall" && item.kind === "mcq" && !played.has(item.id)).slice(0, 20);
    for (const [n, { cp, item }] of recall.entries())
      await f.db.execute(
        `INSERT INTO review_item_responses (attempt_id, student_id, form_level, checkpoint_id, item_id, position, skill, response_json, score, correct, answered_at)
         VALUES (?, 1, 1, ?, ?, ?, 'recall', ?, 0, 0, ?)`,
        [session.attemptId, cp.id, item.id, 100 + n, JSON.stringify({ kind: "mcq", choice: "none" }), new Date().toISOString()],
      );
    const gap = (await f.service.getTeacherStudentReviewReport(1)).recommendations.find((r) => /^Skill gap/.test(r.title));
    assert.match(gap.title, /Recall/);
    assert.match(gap.action, /from memory/);
    assert.doesNotMatch(gap.action, /trace/i);
  } finally {
    f.close();
  }
});

test("teacher sees theory recall apart from understanding, and memorising alone is called out", async () => {
  const f = fixture();
  try {
    await f.seed();
    const [first] = f.form1.chapters[0].checkpoints;
    f.as("student", 1);
    await playRound(f, 1, first, (item) => item.kind === "crossword");
    f.as("admin");
    const memoriser = await f.service.getTeacherStudentReviewReport(1);
    assert.equal(memoriser.theory.theoryPct, 100);
    assert.equal(memoriser.theory.understandingPct < 70, true);
    assert.equal(memoriser.theory.verdict, "memorises");
    assert.match(memoriser.recommendations[0].title, /Knows the terms/);
    assert.equal(memoriser.items.some((i) => i.kind === "crossword"), false, "the crossword stays out of the question log");
    assert.equal(memoriser.overview.overallItemAccuracyPct, 0, "and out of question accuracy");

    // Second round: one word goes wrong. Its teacher row is bilingual with the textbook page.
    f.as("student", 1);
    const missedWord = first.crossword.words[0];
    const session = await f.service.startOrResumeCheckpoint(1, first.id);
    const pool = poolOf(first);
    for (const ci of session.items) {
      const raw = pool.get(ci.id);
      await f.service.submitCheckpointAnswer({
        studentId: 1, attemptId: session.attemptId, itemId: ci.id, confidence: "sure", timeMs: 100,
        response: raw.kind === "crossword" ? crosswordResponse(raw, (w) => w.id !== missedWord.id) : correctResponseFor(raw),
      });
    }
    f.as("admin");
    const later = await f.service.getTeacherStudentReviewReport(1);
    assert.deepEqual(later.theory.weakWords.map((w) => w.wordId), [missedWord.id]);
    assert.equal(later.theory.weakWords[0].answerEn, missedWord.answerEn);
    assert.equal(later.theory.weakWords[0].page, missedWord.page);
    assert.equal(later.theory.weakWords[0].lastTyped, "SALAH");
    assert.equal(later.theory.weakWords[0].timesAsked, 2);
    const row = (await f.service.getTeacherReviewOverview()).students.find((s) => s.studentId === 1);
    assert.equal(row.understandingPct, later.theory.understandingPct);
    assert.equal(row.theoryPct, later.theory.theoryPct, "the list and the report count words the same way");

    // A second level with a different number of words, all wrong: averages per level and per word now differ.
    f.as("student", 1);
    const second = f.form1.chapters[0].checkpoints[1];
    await playRound(f, 1, second, (item) => item.kind !== "crossword");
    f.as("admin");
    const [listed, detailed] = [
      (await f.service.getTeacherReviewOverview()).students.find((s) => s.studentId === 1),
      await f.service.getTeacherStudentReviewReport(1),
    ];
    const asked = first.crossword.words.length + second.crossword.words.length;
    assert.equal(detailed.theory.theoryPct, Math.round(((first.crossword.words.length - 1) / asked) * 100));
    assert.equal(listed.theoryPct, detailed.theory.theoryPct);

    const insights = await f.service.getTeacherFormInsights(1);
    assert.equal(insights.studentsPlayed, 1);
    assert(insights.hardest.length > 0);
    assert(insights.weakestWords.some((w) => w.wordId === missedWord.id));
    f.as("student", 1);
    await assert.rejects(() => f.service.getTeacherFormInsights(1), /Tutor access required/);
  } finally {
    f.close();
  }
});

test("restarting a round counts as a try, blind spots clear once fixed, and retries put unseen questions first", async () => {
  const f = fixture();
  try {
    await f.seed();
    const [first] = f.form1.chapters[0].checkpoints;
    f.as("student", 1);
    await playRound(f, 1, first, () => false, { stopAfter: 5 });
    f.as("admin");
    const before = (await f.service.getTeacherReviewOverview()).students.find((s) => s.studentId === 1);
    assert.equal(before.blindSpotCount, 5);

    f.as("student", 1);
    await playRound(f, 1, first, () => true, { restart: true });
    await f.service.startOrResumeCheckpoint(1, first.id);
    await f.service.startOrResumeCheckpoint(1, first.id, { forceRestart: true }); // nothing answered: not a try

    f.as("admin");
    const report = await f.service.getTeacherStudentReviewReport(1);
    const cp = report.chapters[0].checkpoints[0];
    assert.equal(cp.attempts, 2);
    assert.equal(cp.restarts, 1);
    assert.equal(cp.firstScore, 0);
    assert.equal(cp.bestScore, 100);
    assert.equal(cp.triesToPass, 2);
    assert(cp.timeToPassMs > 0);
    assert.equal(report.overview.firstTryPassRatePct, 0, "a restart is not a first-try pass");
    assert.equal(report.overview.restartedAttempts, 1);
    assert.equal(cp.attemptHistory[0].wrong.length, 5);
    assert(cp.attemptHistory[0].wrong.every((w) => w.prompt && w.given && w.solution));
    const overview = async () => (await f.service.getTeacherReviewOverview()).students.find((s) => s.studentId === 1);
    assert.equal((await overview()).blindSpotCount, report.items.filter((i) => i.blindSpot).length);

    // A blind spot stays until that same question is answered right: the second
    // round held new questions, so the missed ones return in the third.
    f.as("student", 1);
    await playRound(f, 1, first, () => true);
    f.as("admin");
    assert((await overview()).blindSpotCount < before.blindSpotCount);

    // Unseen questions come before missed ones, and missed ones before mastered ones.
    const pool = Array.from({ length: 12 }, (_, i) => ({ id: `q${i}` }));
    for (let seed = 1; seed < 40; seed++) {
      const drawn = f.engine.selectAttemptItems(pool, 6, seed, new Set(["q0", "q1", "q2"]), new Set(["q0", "q1", "q2", "q3", "q4", "q5", "q6", "q7"]));
      for (const id of ["q8", "q9", "q10", "q11"]) assert(drawn.includes(id), `unseen ${id} must be drawn`);
      assert.equal(drawn.filter((id) => ["q0", "q1", "q2"].includes(id)).length, 2);
    }
    // A round spreads the formats: 9 mcq, 4 bug and 1 sort give 6 questions as 3 + 2 + 1 (or 2 + 3 + 1).
    const mixed = ["mcq", "mcq", "mcq", "mcq", "mcq", "mcq", "mcq", "mcq", "mcq", "bug", "bug", "bug", "bug", "sort"].map((kind, i) => ({ id: `${kind}${i}`, kind }));
    for (let seed = 1; seed < 40; seed++) {
      const drawn = f.engine.selectAttemptItems(mixed, 6, seed);
      const count = (kind) => drawn.filter((id) => id.startsWith(kind)).length;
      assert.equal(new Set(drawn).size, 6);
      assert.equal(count("sort"), 1);
      assert(count("mcq") >= 2 && count("bug") >= 2);
    }
  } finally {
    f.close();
  }
});

test("every built-in question has teacher-only English, and an edited question shows none", async () => {
  const f = fixture();
  try {
    const { englishItem } = f.load("lib/review/english.ts");
    const { englishText } = f.load("lib/review/content/english/index.ts");
    const missing = [];
    const orphans = [];
    for (const form of [1, 2, 3, 4, 5]) {
      const items = new Map(
        f.curriculumMod.curriculumFor(form).chapters.flatMap((c) => c.checkpoints.flatMap((cp) => cp.items.map((i) => [i.id, i]))),
      );
      for (const [id, item] of items) {
        const en = englishItem(form, item);
        if (!en) {
          missing.push(id);
          continue;
        }
        // Same key and same parts as the Malay: only the wording may differ.
        const shape = (i) =>
          JSON.stringify([i.kind, i.answer, i.target, i.code, i.options?.map((o) => o.id), i.steps?.map((o) => o.id), i.pairs?.map((o) => o.id), i.cards?.map((o) => [o.id, o.bucket]), i.lines?.length]);
        assert.equal(shape(en), shape(item), id);
        assert(en.prompt.trim() && en.explanation.trim(), id);
      }
      for (const [id, en] of Object.entries(englishText[form])) {
        const item = items.get(id);
        const known = (part, list) => Object.keys(en[part] ?? {}).every((k) => list?.some((x) => x.id === k));
        if (
          !item ||
          !known("options", item.options) ||
          !known("steps", item.steps) ||
          !known("pairs", item.pairs) ||
          !known("buckets", item.buckets) ||
          !known("cards", item.cards) ||
          !Object.keys(en.lines ?? {}).every((i) => item.lines?.[i] !== undefined)
        )
          orphans.push(id);
      }
    }
    assert.deepEqual(missing, []);
    assert.deepEqual(orphans, []);

    const item = f.form1.chapters[0].checkpoints[0].items[0];
    assert.equal(englishItem(1, structuredClone(item)).prompt, englishItem(1, item).prompt);
    assert.equal(englishItem(1, { ...item, prompt: item.prompt + " (diubah)" }), null);
    assert.equal(englishItem(1, { ...item, id: "custom-1" }), null);
  } finally {
    f.close();
  }
});

test("students never receive the English; the teacher's report, class view and question bank do", async () => {
  const f = fixture();
  try {
    await f.seed();
    const { englishText } = f.load("lib/review/content/english/index.ts");
    const [first] = f.form1.chapters[0].checkpoints;
    f.as("student", 1);
    const session = await f.service.startOrResumeCheckpoint(1, first.id);
    const pool = poolOf(first);
    const sent = [JSON.stringify(session), JSON.stringify(await f.service.getStudentReviewMap(1))];
    for (const ci of session.items)
      sent.push(
        JSON.stringify(
          await f.service.submitCheckpointAnswer({
            studentId: 1,
            attemptId: session.attemptId,
            itemId: ci.id,
            response: wrongResponseFor(pool.get(ci.id)),
            confidence: "sure",
            timeMs: 5_000,
          }),
        ),
      );
    for (const [id, en] of Object.entries(englishText[1]))
      for (const text of [en.prompt, en.explanation])
        assert(!sent.some((s) => s.includes(JSON.stringify(text).slice(1, -1))), `${id} English reached a student`);

    f.as("admin");
    const report = await f.service.getTeacherStudentReviewReport(1);
    for (const it of report.items) assert.equal(it.english.prompt, englishText[1][it.itemId].prompt);
    for (const w of report.chapters[0].checkpoints[0].attemptHistory[0].wrong)
      if (!w.itemId.endsWith("-xw")) assert(w.english.prompt && w.english.solution && typeof w.english.given === "string");
    for (const q of (await f.service.getTeacherFormInsights(1)).hardest) assert(q.english.prompt && q.english.solution);
  } finally {
    f.close();
  }
});

test("teacher guides hold answer keys: outside public/, and only a real teacher session can open them", async () => {
  const f = fixture();
  try {
    assert.equal(fs.existsSync(path.join(root, "public", "teacher-guides")), false);
    const { GET } = f.load("app/teacher-guides/[file]/route.ts");
    const open = (file) => GET(new Request("http://x/"), { params: Promise.resolve({ file }) });
    f.as("student", 1);
    assert.equal((await open("Form1-Bab1-Teachers-Guide.pdf")).status, 403);
    f.as("nobody");
    assert.equal((await open("Form1-Bab1-Teachers-Guide.pdf")).status, 403);
    f.as("admin");
    const ok = await open("Form1-Bab1-Teachers-Guide.pdf");
    assert.equal(ok.status, 200);
    assert.equal(ok.headers.get("cache-control"), "private, no-store");
    assert.equal(Buffer.from(await ok.arrayBuffer()).subarray(0, 5).toString(), "%PDF-");
    for (const file of ["../package.json", "Form9-Bab1-Teachers-Guide.pdf", "Form1-Bab9-Teachers-Guide.pdf"])
      assert.equal((await open(file)).status, 404, file);
    const curriculum = [1, 2, 3, 4, 5].flatMap((n) => f.curriculumMod.curriculumFor(n).chapters.map((c) => `Form${n}-Bab${c.number}-Teachers-Guide.pdf`));
    for (const file of curriculum) assert(fs.existsSync(path.join(root, "teacher-guides", file)), file);
  } finally {
    f.close();
  }
});
