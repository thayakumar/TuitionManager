import { queryAll } from "./db";

export const EXAM_TYPES = [
  "mid_year",
  "end_year",
  "monthly",
  "trial",
  "other",
] as const;

export type ExamType = (typeof EXAM_TYPES)[number];

export const EXAM_TYPE_META: Record<
  ExamType,
  { label: string; shortLabel: string; sortOrder: number }
> = {
  monthly: {
    label: "Monthly / Term Test",
    shortLabel: "Monthly Test",
    sortOrder: 10,
  },
  mid_year: {
    label: "Mid-Year Exam",
    shortLabel: "Mid-Year",
    sortOrder: 20,
  },
  trial: {
    label: "Trial Exam",
    shortLabel: "Trial Exam",
    sortOrder: 30,
  },
  end_year: {
    label: "End-of-Year Exam",
    shortLabel: "End-Year",
    sortOrder: 40,
  },
  other: {
    label: "Additional Exam",
    shortLabel: "Additional",
    sortOrder: 50,
  },
};

export function isValidExamType(value: unknown): value is ExamType {
  return (
    typeof value === "string" &&
    (EXAM_TYPES as readonly string[]).includes(value)
  );
}

export interface StudentExamRow {
  id: number;
  student_id: number;
  academic_year: number;
  exam_type: ExamType;
  title: string;
  subject: string | null;
  score: number;
  max_score: number;
  grade: string | null;
  exam_date: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface StudentExamEntry extends StudentExamRow {
  percentage: number;
  effectiveGrade: string;
  typeLabel: string;
  shortTypeLabel: string;
  deltaPct: number | null;
}

export interface AcademicYearExamGroup {
  academicYear: number;
  midYearExam: StudentExamEntry | null;
  endYearExam: StudentExamEntry | null;
  allExams: StudentExamEntry[];
  additionalCount: number;
}

export interface StudentExamSummary {
  studentId: number;
  currentAcademicYear: number;
  examsChronological: StudentExamEntry[];
  yearGroups: AcademicYearExamGroup[];
  stats: {
    count: number;
    latestPct: number | null;
    latestGrade: string | null;
    latestTitle: string | null;
    latestDeltaPct: number | null;
    bestPct: number | null;
    averagePct: number | null;
    hasCurrentMidYear: boolean;
    hasCurrentEndYear: boolean;
  };
}

export interface StudentLatestExamSnapshot {
  studentId: number;
  count: number;
  latestPct: number;
  latestScore: number;
  latestMaxScore: number;
  latestGrade: string;
  latestTitle: string;
  academicYear: number;
  deltaPct: number | null;
}

export function roundOneDecimal(value: number): number {
  return Math.round(value * 10) / 10;
}

export function computeExamPercentage(score: number, maxScore: number): number {
  if (!Number.isFinite(score) || !Number.isFinite(maxScore) || maxScore <= 0) {
    return 0;
  }
  return roundOneDecimal(Math.max(0, Math.min(100, (score / maxScore) * 100)));
}

/** Standard Malaysian secondary school letter grade band when custom grade is omitted. */
export function inferMalaysianGrade(percentage: number): string {
  if (percentage >= 80) return "A";
  if (percentage >= 65) return "B";
  if (percentage >= 50) return "C";
  if (percentage >= 40) return "D";
  if (percentage >= 30) return "E";
  return "F";
}

export function currentMalaysiaYear(now = new Date()): number {
  const formatted = new Intl.DateTimeFormat("en-GB", {
    year: "numeric",
    timeZone: "Asia/Kuala_Lumpur",
  }).format(now);
  const parsed = Number(formatted);
  return Number.isInteger(parsed) && parsed >= 2000 ? parsed : now.getUTCFullYear();
}

function compareExamsChronologically(a: StudentExamRow, b: StudentExamRow): number {
  if (a.academic_year !== b.academic_year) {
    return a.academic_year - b.academic_year;
  }
  if (a.exam_date && b.exam_date && a.exam_date !== b.exam_date) {
    return a.exam_date.localeCompare(b.exam_date);
  }
  const orderA = EXAM_TYPE_META[a.exam_type]?.sortOrder ?? 50;
  const orderB = EXAM_TYPE_META[b.exam_type]?.sortOrder ?? 50;
  if (orderA !== orderB) {
    return orderA - orderB;
  }
  if (a.exam_date && !b.exam_date) return -1;
  if (!a.exam_date && b.exam_date) return 1;
  return a.id - b.id;
}

export function buildExamEntries(rows: StudentExamRow[]): StudentExamEntry[] {
  const sorted = [...rows].sort(compareExamsChronologically);
  return sorted.map((row, idx) => {
    const score = Number(row.score);
    const maxScore = Number(row.max_score);
    const percentage = computeExamPercentage(score, maxScore);
    const prev = idx > 0 ? sorted[idx - 1] : null;
    const prevPct = prev
      ? computeExamPercentage(Number(prev.score), Number(prev.max_score))
      : null;
    const meta = EXAM_TYPE_META[row.exam_type] ?? EXAM_TYPE_META.other;
    const trimmedGrade = row.grade?.trim();
    return {
      ...row,
      score,
      max_score: maxScore,
      percentage,
      effectiveGrade: trimmedGrade || inferMalaysianGrade(percentage),
      typeLabel: meta.label,
      shortTypeLabel: meta.shortLabel,
      deltaPct: prevPct === null ? null : roundOneDecimal(percentage - prevPct),
    };
  });
}

export function buildStudentExamSummary(
  studentId: number,
  rows: StudentExamRow[],
  currentYear = currentMalaysiaYear(),
): StudentExamSummary {
  const examsChronological = buildExamEntries(rows);
  const byYearMap = new Map<number, StudentExamEntry[]>();
  for (const entry of examsChronological) {
    const list = byYearMap.get(entry.academic_year) ?? [];
    list.push(entry);
    byYearMap.set(entry.academic_year, list);
  }

  const years = [...byYearMap.keys()].sort((a, b) => b - a);
  const yearGroups: AcademicYearExamGroup[] = years.map((academicYear) => {
    const allExams = byYearMap.get(academicYear) ?? [];
    const midYearExams = allExams.filter((e) => e.exam_type === "mid_year");
    const endYearExams = allExams.filter((e) => e.exam_type === "end_year");
    const midYearExam = midYearExams[midYearExams.length - 1] ?? null;
    const endYearExam = endYearExams[endYearExams.length - 1] ?? null;
    const coreCount = (midYearExam ? 1 : 0) + (endYearExam ? 1 : 0);
    return {
      academicYear,
      midYearExam,
      endYearExam,
      allExams,
      additionalCount: Math.max(0, allExams.length - coreCount),
    };
  });

  const count = examsChronological.length;
  const latest = count > 0 ? examsChronological[count - 1] : null;
  const bestPct =
    count > 0
      ? Math.max(...examsChronological.map((e) => e.percentage))
      : null;
  const averagePct =
    count > 0
      ? roundOneDecimal(
          examsChronological.reduce((acc, e) => acc + e.percentage, 0) / count,
        )
      : null;

  const currentYearExams = byYearMap.get(currentYear) ?? [];

  return {
    studentId,
    currentAcademicYear: currentYear,
    examsChronological,
    yearGroups,
    stats: {
      count,
      latestPct: latest?.percentage ?? null,
      latestGrade: latest?.effectiveGrade ?? null,
      latestTitle: latest?.title ?? null,
      latestDeltaPct: latest?.deltaPct ?? null,
      bestPct,
      averagePct,
      hasCurrentMidYear: currentYearExams.some((e) => e.exam_type === "mid_year"),
      hasCurrentEndYear: currentYearExams.some((e) => e.exam_type === "end_year"),
    },
  };
}

export async function getStudentExamSummary(
  studentId: number,
  currentYear = currentMalaysiaYear(),
): Promise<StudentExamSummary> {
  const rows = await queryAll<StudentExamRow>(
    "SELECT * FROM student_exams WHERE student_id = ? ORDER BY academic_year ASC, id ASC",
    [studentId],
  );
  return buildStudentExamSummary(studentId, rows, currentYear);
}

export async function getLatestExamSnapshotsByStudent(): Promise<
  Map<number, StudentLatestExamSnapshot>
> {
  const rows = await queryAll<StudentExamRow>(
    "SELECT * FROM student_exams ORDER BY student_id ASC, academic_year ASC, id ASC",
  );
  const grouped = new Map<number, StudentExamRow[]>();
  for (const row of rows) {
    const sid = Number(row.student_id);
    const list = grouped.get(sid) ?? [];
    list.push(row);
    grouped.set(sid, list);
  }
  const snapshots = new Map<number, StudentLatestExamSnapshot>();
  for (const [studentId, studentRows] of grouped.entries()) {
    const entries = buildExamEntries(studentRows);
    const latest = entries[entries.length - 1];
    if (!latest) continue;
    snapshots.set(studentId, {
      studentId,
      count: entries.length,
      latestPct: latest.percentage,
      latestScore: latest.score,
      latestMaxScore: latest.max_score,
      latestGrade: latest.effectiveGrade,
      latestTitle: latest.title,
      academicYear: latest.academic_year,
      deltaPct: latest.deltaPct,
    });
  }
  return snapshots;
}
