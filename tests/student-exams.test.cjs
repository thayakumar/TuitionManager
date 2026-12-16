const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const Module = require("node:module");
const ts = require("typescript");

const root = path.resolve(__dirname, "..");

function createFixture() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "tuition-student-exams-"));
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
          notFound() {
            throw new Error("NOT_FOUND");
          },
          useRouter: () => ({
            refresh() {},
            push() {},
            replace() {},
          }),
          usePathname: () => "/students/1",
          useSearchParams: () => new URLSearchParams(),
        };
      }
      if (name === "next/link") {
        const React = require("react");
        return {
          __esModule: true,
          default: ({ children, href, ...props }) =>
            React.createElement("a", { ...props, href }, children),
        };
      }
      if (name === "@/components/action-busy") {
        return {
          FormBusy: () => null,
          useActionBusy: () => {},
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

test("per-student actual exam tracker supports Mid-Year, End-of-Year, and additional exams with chronological progress deltas and ownership guards", async () => {
  const f = createFixture();
  try {
    await f.db.ensureMigrated();
    const exams = f.load("lib/student-exams.ts");
    const actions = f.load("lib/actions.ts");

    await f.db.execute(
      "INSERT INTO students(id, name, subject, grade_level) VALUES (1, 'Aiman', 'Sains Komputer', 'Form 4'), (2, 'Sara', 'Asas Sains Komputer', 'Form 2')",
    );

    // Record End-of-Year out of order before Mid-Year for 2026 to verify chronological sort
    const endYearRes = await actions.saveStudentExam({
      studentId: 1,
      academicYear: 2026,
      examType: "end_year",
      score: 84,
      maxScore: 100,
      notes: "Huge improvement on SQL normalization",
    });
    assert.equal(endYearRes.success, true);

    const midYearRes = await actions.saveStudentExam({
      studentId: 1,
      academicYear: 2026,
      examType: "mid_year",
      score: 68,
      maxScore: 100,
    });
    assert.equal(midYearRes.success, true);

    // Record an additional Monthly Test (out of 50 marks) earlier in the year + a Trial Exam
    const monthlyRes = await actions.saveStudentExam({
      studentId: 1,
      academicYear: 2026,
      examType: "monthly",
      title: "Ujian Bulanan 1",
      score: 29,
      maxScore: 50,
      examDate: "2026-03-15",
    });
    assert.equal(monthlyRes.success, true);

    const trialRes = await actions.saveStudentExam({
      studentId: 1,
      academicYear: 2026,
      examType: "trial",
      title: "Peperiksaan Percubaan",
      score: 76,
      maxScore: 100,
      grade: "A-",
    });
    assert.equal(trialRes.success, true);

    const summary = await exams.getStudentExamSummary(1, 2026);
    assert.equal(summary.stats.count, 4);
    assert.equal(summary.stats.hasCurrentMidYear, true);
    assert.equal(summary.stats.hasCurrentEndYear, true);

    // Chronological order: Monthly (58%) -> Mid-Year (68%) -> Trial (76%) -> End-Year (84%)
    assert.deepEqual(
      summary.examsChronological.map((e) => e.percentage),
      [58, 68, 76, 84],
    );
    assert.deepEqual(
      summary.examsChronological.map((e) => e.deltaPct),
      [null, 10, 8, 8],
    );
    assert.equal(summary.examsChronological[2].effectiveGrade, "A-");
    assert.equal(summary.examsChronological[3].effectiveGrade, "A");
    assert.equal(summary.stats.latestPct, 84);
    assert.equal(summary.stats.latestDeltaPct, 8);
    assert.equal(summary.stats.bestPct, 84);
    assert.equal(summary.stats.averagePct, 71.5);
    assert.equal(summary.yearGroups[0].additionalCount, 2);

    // Directory batch snapshots
    const snapshots = await exams.getLatestExamSnapshotsByStudent();
    assert.equal(snapshots.get(1).latestPct, 84);
    assert.equal(snapshots.get(1).deltaPct, 8);
    assert.equal(snapshots.has(2), false);

    // Edit End-of-Year score -> 88%
    const editRes = await actions.saveStudentExam({
      id: endYearRes.examId,
      studentId: 1,
      academicYear: 2026,
      examType: "end_year",
      title: "Peperiksaan Akhir Tahun",
      score: 88,
      maxScore: 100,
    });
    assert.equal(editRes.success, true);
    const updatedSummary = await exams.getStudentExamSummary(1, 2026);
    assert.equal(updatedSummary.stats.latestPct, 88);
    assert.equal(updatedSummary.stats.latestDeltaPct, 12);

    // Validation & cross-student ownership guards
    const invalidScore = await actions.saveStudentExam({
      studentId: 1,
      academicYear: 2026,
      examType: "other",
      score: 105,
      maxScore: 100,
    });
    assert.equal(invalidScore.success, false);

    const crossStudentEdit = await actions.saveStudentExam({
      id: endYearRes.examId,
      studentId: 2,
      academicYear: 2026,
      examType: "end_year",
      score: 50,
      maxScore: 100,
    });
    assert.equal(crossStudentEdit.success, false);

    const crossStudentDelete = await actions.deleteStudentExam(
      2,
      endYearRes.examId,
    );
    assert.equal(crossStudentDelete.success, false);

    // Non-admin rejected
    f.setRole("none");
    const unauthSave = await actions.saveStudentExam({
      studentId: 1,
      academicYear: 2026,
      examType: "other",
      score: 70,
      maxScore: 100,
    });
    assert.equal(unauthSave.success, false);
    const unauthDelete = await actions.deleteStudentExam(1, endYearRes.examId);
    assert.equal(unauthDelete.success, false);

    // Admin delete works
    f.setRole("admin");
    const delOk = await actions.deleteStudentExam(1, monthlyRes.examId);
    assert.equal(delOk.success, true);
    assert.equal((await exams.getStudentExamSummary(1, 2026)).stats.count, 3);
  } finally {
    f.close();
  }
});

test("students directory removes All students header and student detail workspace implements 6-tab redesign with all linked data points", async () => {
  const studentsPageSrc = fs.readFileSync(
    path.join(root, "app/students/page.tsx"),
    "utf8",
  );
  assert.equal(
    studentsPageSrc.includes("Manage your students and view their details."),
    false,
  );
  assert.equal(/All students/.test(studentsPageSrc), false);

  const examCardSrc = fs.readFileSync(
    path.join(root, "components/student-exam-tracker-card.tsx"),
    "utf8",
  );
  const headerMatch = examCardSrc.match(/<CardHeader[\s\S]*?<\/CardHeader>/);
  assert.ok(headerMatch, "CardHeader exists");
  assert.equal(
    headerMatch[0].includes("<Button"),
    false,
    "CardHeader contains no top-right buttons",
  );
  assert.ok(examCardSrc.includes("Record Mid-Year Exam"));
  assert.ok(examCardSrc.includes("Record End-of-Year Exam"));
  assert.ok(examCardSrc.includes("Additional exam"));

  const tabsSrc = fs.readFileSync(
    path.join(root, "components/student-detail-tabs.tsx"),
    "utf8",
  );
  for (const label of [
    "Overview",
    "Classes",
    "Progress",
    "Notes",
    "Reports",
    "Invoices",
  ]) {
    assert.ok(tabsSrc.includes(`"${label}"`), `Tab ${label} exists`);
  }

  const contactsDialogSrc = fs.readFileSync(
    path.join(root, "components/student-profile-contacts-dialog.tsx"),
    "utf8",
  );
  assert.ok(contactsDialogSrc.includes("Profile &amp; contacts"));

  const studentDetailSrc = fs.readFileSync(
    path.join(root, "app/students/[id]/page.tsx"),
    "utf8",
  );
  assert.ok(studentDetailSrc.includes("<StudentProfileContactsDialog"));
  assert.ok(studentDetailSrc.includes("<ScheduleClassDialog"));
  assert.ok(studentDetailSrc.includes("<StudentDetailTabs"));
  assert.equal(
    studentDetailSrc.includes("isStudentTabId"),
    false,
    "Server Component must not call a runtime function exported from a 'use client' module",
  );

  // Verify Overview panel does not repeat ReportRow, NotesTable, or Schedule & Regular Slot / Next Lesson Plan Focus
  const overviewChunk = studentDetailSrc.slice(
    studentDetailSrc.indexOf("const overviewPanel ="),
    studentDetailSrc.indexOf("const classesPanel ="),
  );
  assert.equal(overviewChunk.includes("<ReportRow"), false);
  assert.equal(overviewChunk.includes("<NotesTable"), false);
  assert.equal(overviewChunk.includes("Schedule &amp; Regular Slot"), false);
  assert.equal(overviewChunk.includes("Next Lesson Plan Focus"), false);
  assert.ok(overviewChunk.includes("Connected Workspaces"));

  // Verify Progress panel places StudentExamTrackerCard at the bottom after StudentLessonPlanCard
  const progressChunk = studentDetailSrc.slice(
    studentDetailSrc.indexOf("const progressPanel ="),
    studentDetailSrc.indexOf("const notesPanel ="),
  );
  const lessonPlanIdx = progressChunk.indexOf("<StudentLessonPlanCard");
  const examCardIdx = progressChunk.indexOf("<StudentExamTrackerCard");
  assert.ok(
    lessonPlanIdx > 0 && examCardIdx > lessonPlanIdx,
    "StudentExamTrackerCard sits at the bottom of Progress tab after StudentLessonPlanCard",
  );

  // Verify Notes panel places Class Notes & Whiteboards above Running Notes
  const notesChunk = studentDetailSrc.slice(
    studentDetailSrc.indexOf("const notesPanel ="),
    studentDetailSrc.indexOf("const reportsPanel ="),
  );
  const classNotesIdx = notesChunk.indexOf("Class Notes &amp; Whiteboards");
  const runningNotesIdx = notesChunk.indexOf("Running Notes");
  assert.ok(
    classNotesIdx > 0 && runningNotesIdx > classNotesIdx,
    "Class Notes & Whiteboards sits at top of Notes tab above Running Notes",
  );

  // Verify student-linked SQL queries execute cleanly against a migrated SQLite database
  const f = createFixture();
  try {
    await f.db.ensureMigrated();
    await f.db.execute(
      "INSERT INTO students(id, name, subject, grade_level, hourly_rate) VALUES (1, 'Alia Rahman', 'Sains Komputer', 'Form 4', 80)",
    );
    await f.db.execute(
      "INSERT INTO classes(id, student_id, scheduled_at, duration_minutes, status, attendance) VALUES (10, 1, '2026-01-10T12:00:00Z', 60, 'completed', 'present')",
    );
    await f.db.execute(
      "INSERT INTO class_notes(class_id, scope, content) VALUES (10, 'student', 'My own notes from class')",
    );
    await f.db.execute(
      "INSERT INTO posts(id, type, title, student_id) VALUES (5, 'assignment', 'SQL Practice', 1)",
    );
    await f.db.execute(
      "INSERT INTO submissions(post_id, student_id, content) VALUES (5, 1, 'SELECT * FROM students')",
    );

    const { renderToStaticMarkup } = require("react-dom/server");
    const PageModule = f.load("app/students/[id]/page.tsx");
    for (const tab of [
      "overview",
      "classes",
      "progress",
      "notes",
      "reports",
      "invoices",
    ]) {
      const tree = await PageModule.default({
        params: Promise.resolve({ id: "1" }),
        searchParams: Promise.resolve({ tab }),
      });
      assert.ok(tree, `StudentDetailPage resolves for tab=${tab}`);
      const html = renderToStaticMarkup(tree);
      assert.ok(html.includes("Alia Rahman"), `Renders student header on tab=${tab}`);
      if (tab === "overview") {
        assert.ok(html.includes("1 submission to grade"));
        assert.ok(html.includes("1 unbilled completed lesson"));
        assert.equal(html.includes("Schedule &amp; Regular Slot"), false);
        assert.equal(html.includes("Next Lesson Plan Focus"), false);
      }
      if (tab === "notes") {
        assert.ok(html.includes("Student note"));
        assert.ok(html.includes("My own notes from class"));
        assert.ok(
          html.indexOf("Class Notes &amp; Whiteboards") <
            html.indexOf("Running Notes"),
        );
      }
    }
  } finally {
    f.close();
  }
});
