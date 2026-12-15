import { getInitials } from "@/lib/initials";
import { requireAdminPage } from "@/lib/auth";
import Link from "next/link";
import {
  Award,
  Users,
  UserCheck,
  UserX,
  Wallet,
  BookOpen,
  GraduationCap,
  Phone,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import { queryAll, getSetting } from "@/lib/db";
import type { Student } from "@/lib/types";
import { PageHeader } from "@/components/page-header";
import { EmptyState } from "@/components/empty-state";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { currency } from "@/lib/format";
import { ExportButton } from "@/components/export-button";
import { exportStudentsCsv } from "@/lib/export";
import { AddStudentDialog } from "@/components/add-student-dialog";
import { getLatestExamSnapshotsByStudent } from "@/lib/student-exams";

export const dynamic = "force-dynamic";

export default async function StudentsPage() {
  await requireAdminPage();
  const [students, currencySymbol, examSnapshots] = await Promise.all([
    queryAll<Pick<Student, "id" | "name" | "subject" | "grade_level" | "phone" | "hourly_rate" | "active">>(
      "SELECT id, name, subject, grade_level, phone, hourly_rate, active FROM students ORDER BY active DESC, name",
    ),
    getSetting("currency"),
    getLatestExamSnapshotsByStudent(),
  ]);

  const activeCount = students.filter((s) => s.active).length;
  const inactiveCount = students.length - activeCount;
  const avgRate =
    students.length > 0
      ? students.reduce((sum, s) => sum + Number(s.hourly_rate), 0) /
        students.length
      : 0;

  const statCards = [
    {
      label: "Total students",
      value: students.length,
      icon: Users,
      bg: "bg-sky-50",
      iconColor: "text-sky-700",
    },
    {
      label: "Active",
      value: activeCount,
      icon: UserCheck,
      bg: "bg-emerald-50",
      iconColor: "text-emerald-700",
    },
    {
      label: "Inactive",
      value: inactiveCount,
      icon: UserX,
      bg: "bg-red-50",
      iconColor: "text-red-700",
    },
    {
      label: "Avg. rate",
      value: currency(avgRate, currencySymbol) + "/hr",
      icon: Wallet,
      bg: "bg-secondary",
      iconColor: "text-primary",
    },
  ];

  return (
    <>
      <PageHeader
        title="Students"
        subtitle={`${activeCount} active · ${students.length} total`}
        action={
          <div className="flex flex-wrap gap-2">
            <ExportButton getData={exportStudentsCsv} filename="students.csv" />
            <AddStudentDialog />
          </div>
        }
      />

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 mb-6">
        {statCards.map((card) => (
          <Card key={card.label}>
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{card.label}</p>
                  <p className="text-2xl font-bold mt-1 text-foreground tabular-nums">
                    {card.value}
                  </p>
                </div>
                <div
                  className={`flex size-10 items-center justify-center rounded-xl ${card.bg}`}
                >
                  <card.icon size={20} className={card.iconColor} aria-hidden="true" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {students.length === 0 ? (
        <EmptyState
          title="No students yet"
          description="Add your first student to start scheduling classes."
          action={<AddStudentDialog />}
        />
      ) : (
        <Card className="border shadow-none">
          <CardContent className="pt-2">
            <div className="overflow-x-auto -mx-6 px-6">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[260px]">Student</TableHead>
                    <TableHead className="hidden md:table-cell">
                      <span className="flex items-center gap-1.5">
                        <BookOpen size={14} className="text-muted-foreground" aria-hidden="true" />
                        Subject
                      </span>
                    </TableHead>
                    <TableHead className="hidden lg:table-cell">
                      <span className="flex items-center gap-1.5">
                        <GraduationCap
                          size={14}
                          className="text-muted-foreground"
                          aria-hidden="true"
                        />
                        Grade
                      </span>
                    </TableHead>
                    <TableHead className="hidden md:table-cell">
                      <span className="flex items-center gap-1.5">
                        <Award
                          size={14}
                          className="text-muted-foreground"
                          aria-hidden="true"
                        />
                        Latest Exam
                      </span>
                    </TableHead>
                    <TableHead className="text-right">
                      <span className="flex items-center gap-1.5 justify-end">
                        <Wallet size={14} className="text-muted-foreground" aria-hidden="true" />
                        Rate
                      </span>
                    </TableHead>
                    <TableHead className="text-right">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {students.map((s) => {
                    const examSnap = examSnapshots.get(s.id);
                    return (
                      <TableRow
                        key={s.id}
                        className="group transition-colors hover:bg-secondary/60"
                      >
                        <TableCell>
                          <Link
                            href={`/students/${s.id}`}
                            className="flex items-center gap-3"
                          >
                            <Avatar className="border-2 border-transparent group-hover:border-primary/30 transition-colors">
                              <AvatarFallback className="bg-secondary text-primary text-xs font-semibold">
                                {getInitials(s.name)}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="font-medium group-hover:text-primary transition-colors">
                                {s.name}
                              </div>
                              {s.phone && (
                                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                  <Phone size={10} />
                                  {s.phone}
                                </div>
                              )}
                            </div>
                          </Link>
                        </TableCell>
                        <TableCell className="hidden md:table-cell">
                          {s.subject ? (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700">
                              {s.subject}
                            </span>
                          ) : (
                            <span className="text-muted-foreground text-sm">
                              —
                            </span>
                          )}
                        </TableCell>
                        <TableCell className="hidden lg:table-cell">
                          {s.grade_level ? (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-700">
                              {s.grade_level}
                            </span>
                          ) : (
                            <span className="text-muted-foreground text-sm">
                              —
                            </span>
                          )}
                        </TableCell>
                        <TableCell className="hidden md:table-cell">
                          {examSnap ? (
                            <Link
                              href={`/students/${s.id}?tab=progress#exams`}
                              className="inline-flex flex-wrap items-center gap-1.5 text-xs hover:underline"
                            >
                              <span className="font-bold text-foreground tabular-nums">
                                {examSnap.latestPct}%
                              </span>
                              <span className="rounded-full border border-teal-200 bg-teal-50 px-2 py-0.5 text-[11px] font-bold text-teal-800">
                                {examSnap.latestGrade}
                              </span>
                              {examSnap.deltaPct !== null &&
                                examSnap.deltaPct !== 0 && (
                                  <span
                                    className={`inline-flex items-center gap-0.5 font-semibold tabular-nums ${
                                      examSnap.deltaPct > 0
                                        ? "text-emerald-700"
                                        : "text-red-700"
                                    }`}
                                  >
                                    {examSnap.deltaPct > 0 ? (
                                      <>
                                        <TrendingUp
                                          size={12}
                                          aria-hidden="true"
                                        />
                                        +{examSnap.deltaPct}%
                                      </>
                                    ) : (
                                      <>
                                        <TrendingDown
                                          size={12}
                                          aria-hidden="true"
                                        />
                                        {examSnap.deltaPct}%
                                      </>
                                    )}
                                  </span>
                                )}
                            </Link>
                          ) : (
                            <Link
                              href={`/students/${s.id}?tab=progress#exams`}
                              className="text-xs font-medium text-primary hover:underline"
                            >
                              + Record exam
                            </Link>
                          )}
                        </TableCell>
                        <TableCell className="text-right">
                          <span className="font-semibold text-foreground">
                            {currency(Number(s.hourly_rate), currencySymbol)}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            /hr
                          </span>
                        </TableCell>
                        <TableCell className="text-right">
                          {s.active ? (
                            <Badge className="bg-emerald-100 text-emerald-700 border-0 hover:bg-emerald-100">
                              Active
                            </Badge>
                          ) : (
                            <Badge className="bg-red-100 text-red-700 border-0 hover:bg-red-100">
                              Inactive
                            </Badge>
                          )}
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      )}
    </>
  );
}
