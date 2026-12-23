const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const Module = require("node:module");
const ts = require("typescript");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");

const root = path.resolve(__dirname, "..");

function createFixture() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "tuition-lesson-plan-"));
  process.env.TURSO_DATABASE_URL = "file:" + path.join(dir, "test.db");
  delete process.env.TURSO_AUTH_TOKEN;

  let role = "admin";
  const cache = new Map();

  const authStub = {
    verifyAdminSession: async () => role === "admin",
    requireAdminPage: async () => {
      if (role !== "admin") throw new Error("UNAUTHORIZED");
    },
    getStudentSession: async () => null,
    createAdminSession: async () => {},
    destroyAdminSession: async () => {},
    createStudentSession: async () => {},
    destroyStudentSession: async () => {},
  };

  function load(rel) {
    const filename = path.isAbsolute(rel) ? rel : path.resolve(root, rel);
    if (cache.has(filename)) return cache.get(filename).exports;
    const m = new Module(filename, module);
    m.filename = filename;
    m.paths = Module._nodeModulePaths(root);
    cache.set(filename, m);
    const original = m.require.bind(m);
    m.require = (name) => {
      if (name === "next/cache") return { revalidatePath() {} };
      if (name === "next/navigation") {
        return {
          redirect(url) {
            throw new Error(`REDIRECT:${url}`);
          },
        };
      }
      if (name === "next/link") {
        return {
          __esModule: true,
          default: ({ children, href, ...props }) =>
            React.createElement("a", { ...props, href }, children),
        };
      }
      if (name === "./auth" || name === "../auth" || name === "@/lib/auth") {
        return authStub;
      }
      if (name.startsWith(".") || name.startsWith("@/")) {
        const base = name.startsWith("@/")
          ? path.resolve(root, name.slice(2))
          : path.resolve(path.dirname(filename), name);
        for (const candidate of [
          base + ".ts",
          base + ".tsx",
          path.join(base, "index.ts"),
          path.join(base, "index.tsx"),
        ]) {
          if (fs.existsSync(candidate)) return load(candidate);
        }
      }
      return original(name);
    };
    m._compile(
      ts.transpileModule(fs.readFileSync(filename, "utf8"), {
        compilerOptions: {
          module: ts.ModuleKind.CommonJS,
          target: ts.ScriptTarget.ES2022,
          jsx: ts.JsxEmit.ReactJSX,
          esModuleInterop: true,
        },
      }).outputText,
      filename,
    );
    return m.exports;
  }

  const db = load("lib/db.ts");
  return {
    db,
    load,
    setRole(nextRole) {
      role = nextRole;
    },
    close() {
      try {
        db.getClient().close();
      } catch {}
      fs.rmSync(dir, { recursive: true, force: true });
    },
  };
}

test("per-student Form 1–5 lesson plans filter completed subchapters out of subsequent class reports and surface next 2 unchecked on Dashboard", async () => {
  const f = createFixture();
  try {
    await f.db.ensureMigrated();
    const lessonPlans = f.load("lib/lesson-plans.ts");
    const actions = f.load("lib/actions.ts");

    // Verify all 5 Forms produce ordered non-boss textbook subchapters
    for (const formLevel of [1, 2, 3, 4, 5]) {
      const plan = lessonPlans.getFormLessonPlan(formLevel);
      assert.ok(plan, `Form ${formLevel} plan exists`);
      assert.ok(plan.subchapters.length >= 30, `Form ${formLevel} has >=30 textbook subchapters`);
      assert.ok(
        plan.subchapters.every((s) => !/^(f[1-5]-\d+\.\d+)$/.test(s.id)),
        `Form ${formLevel} excludes section boss mastery gates`,
      );
    }

    // Seed two active students: Form 4 and Form 5, plus one without Form
    await f.db.execute(
      "INSERT INTO students (id, name, subject, grade_level, active) VALUES (1, 'Aiman', 'Sains Komputer', 'Tingkatan 4', 1), (2, 'Balqis', 'Sains Komputer', 'Form 5', 1), (3, 'Chong', 'Coding', 'Year 8', 1)",
    );
    await f.db.execute(
      "INSERT INTO classes (id, student_id, scheduled_at, duration_minutes, status) VALUES (101, 1, '2026-12-01T10:00:00Z', 60, 'scheduled'), (102, 1, '2026-12-08T10:00:00Z', 60, 'scheduled'), (201, 2, '2026-12-10T10:00:00Z', 60, 'scheduled')",
    );

    const f4Plan = lessonPlans.getFormLessonPlan(4);
    const [s1, s2, s3, s4] = f4Plan.subchapters;

    // Initial Dashboard glance for Aiman shows first 2 Form 4 subchapters (1.1.1 & 1.1.2)
    let dash = await lessonPlans.getDashboardLessonPlans("2026-12-05T00:00:00Z");
    const aimanInit = dash.find((p) => p.studentId === 1);
    assert.equal(aimanInit.form, 4);
    assert.equal(aimanInit.completedCount, 0);
    assert.deepEqual(
      aimanInit.nextSubchapters.map((s) => s.id),
      [s1.id, s2.id],
    );
    assert.equal(aimanInit.nextClass.id, 102);

    // Class #101 report initially offers all Form 4 subchapters
    const class101Before = await lessonPlans.getClassReportLessonPlan(1, "Tingkatan 4", 101);
    assert.equal(class101Before.availableSubchapters.length, f4Plan.subchapters.length);
    assert.deepEqual(class101Before.checkedIdsForThisClass, []);

    // Tutor checks 2 subchapters (s1 and s2) in Class #101 report
    const fd1 = new FormData();
    fd1.set("topics_covered", `${s1.code} & ${s2.code}`);
    fd1.set("rating", "5");
    fd1.set("lesson_plan_present", "1");
    fd1.append("completed_subchapters", s1.id);
    fd1.append("completed_subchapters", s2.id);
    fd1.append("completed_subchapters", "f5-1.1.1"); // forged wrong-form ID ignored
    await actions.saveReportQuick(101, fd1);

    // Re-opening Class #101 still shows s1 & s2 as checked for THIS class (editable)
    const class101Edit = await lessonPlans.getClassReportLessonPlan(1, "Tingkatan 4", 101);
    assert.deepEqual(class101Edit.checkedIdsForThisClass.sort(), [s1.id, s2.id].sort());
    assert.equal(class101Edit.availableSubchapters.length, f4Plan.subchapters.length);

    // NEXT CLASS (#102) MUST NOT populate s1 or s2! Its list starts right at s3!
    const class102 = await lessonPlans.getClassReportLessonPlan(1, "Tingkatan 4", 102);
    assert.equal(class102.completedBeforeCount, 2);
    assert.equal(class102.availableSubchapters.length, f4Plan.subchapters.length - 2);
    assert.ok(!class102.availableSubchapters.some((s) => s.id === s1.id || s.id === s2.id));
    assert.equal(class102.availableSubchapters[0].id, s3.id);

    // Dashboard now advances Aiman's next 2 lesson plans to [s3, s4] while Balqis stays at Form 5's first 2!
    dash = await lessonPlans.getDashboardLessonPlans("2026-12-05T00:00:00Z");
    const aimanAfter = dash.find((p) => p.studentId === 1);
    assert.equal(aimanAfter.completedCount, 2);
    assert.deepEqual(
      aimanAfter.nextSubchapters.map((s) => s.id),
      [s3.id, s4.id],
    );
    const balqis = dash.find((p) => p.studentId === 2);
    assert.equal(balqis.form, 5);
    assert.equal(balqis.completedCount, 0);
    assert.equal(balqis.nextSubchapters.length, 2);
    assert.equal(balqis.nextSubchapters[0].code, "1.1.1");

    const chong = dash.find((p) => p.studentId === 3);
    assert.equal(chong.form, null);
    assert.deepEqual(chong.nextSubchapters, []);

    // If tutor edits Class #101 and unchecks s2, s2 returns to Class #102 and Dashboard next 2 becomes [s2, s3]!
    const fd1Edit = new FormData();
    fd1Edit.set("topics_covered", s1.code);
    fd1Edit.set("rating", "5");
    fd1Edit.set("lesson_plan_present", "1");
    fd1Edit.append("completed_subchapters", s1.id);
    await actions.saveReport(101, fd1Edit);

    const class102AfterUncheck = await lessonPlans.getClassReportLessonPlan(1, "Tingkatan 4", 102);
    assert.equal(class102AfterUncheck.completedBeforeCount, 1);
    assert.equal(class102AfterUncheck.availableSubchapters[0].id, s2.id);

    dash = await lessonPlans.getDashboardLessonPlans("2026-12-05T00:00:00Z");
    assert.deepEqual(
      dash.find((p) => p.studentId === 1).nextSubchapters.map((s) => s.id),
      [s2.id, s3.id],
    );

    // Manual toggle on Student Profile works for admin and rejects non-admin
    const toggleOk = await actions.toggleStudentLessonSubchapter(1, s2.id, true);
    assert.equal(toggleOk.success, true);
    dash = await lessonPlans.getDashboardLessonPlans("2026-12-05T00:00:00Z");
    assert.deepEqual(
      dash.find((p) => p.studentId === 1).nextSubchapters.map((s) => s.id),
      [s3.id, s4.id],
    );

    f.setRole("none");
    const toggleDenied = await actions.toggleStudentLessonSubchapter(1, s3.id, true);
    assert.equal(toggleDenied.success, false);
    f.setRole("admin");

    // Promoting Aiman to Form 5 switches to fresh Form 5 lesson plan while preserving Form 4 rows
    await f.db.execute("UPDATE students SET grade_level = 'Tingkatan 5' WHERE id = 1");
    const promoted = await lessonPlans.getStudentFullLessonPlan(1, "Tingkatan 5");
    assert.equal(promoted.form, 5);
    assert.equal(promoted.completedCount, 0);
    const preservedF4 = await f.db.queryAll(
      "SELECT subchapter_id FROM student_lesson_progress WHERE student_id = 1 AND form_level = 4",
    );
    assert.equal(preservedF4.length, 2);

    // Review Quest /review page renders the 2-tab ReviewSubnav (Students | Question Bank) without stacking 5 guide cards above roster
    const ReviewPage = f.load("app/review/page.tsx").default;
    const reviewHtml = renderToStaticMarkup(await ReviewPage({ searchParams: Promise.resolve({}) }));
    assert.ok(reviewHtml.includes('aria-label="Review Quest sections"'));
    assert.ok(reviewHtml.includes(">Students</a>"));
    assert.ok(reviewHtml.includes(">Question Bank</a>"));
    assert.ok(reviewHtml.includes("Aiman"));
    assert.ok(!reviewHtml.includes("Scroll Guide"), "/review Students tab no longer stacks curriculum guide cards above students");
    assert.ok(!reviewHtml.includes("Active Learners") && !reviewHtml.includes("Completed Checkpoint Rounds"), "/review Students tab omits the 3 KPI summary cards");
  } finally {
    f.close();
  }
});
