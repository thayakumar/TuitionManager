"use client";

import { useState } from "react";
import {
  BookOpen,
  Calendar,
  GraduationCap,
  KeyRound,
  Mail,
  Phone,
  ShieldCheck,
  UserCircle,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { EditStudentDialog } from "@/components/edit-student-dialog";
import { ShareTokenButton } from "@/components/share-token-button";
import { CopyLoginButton } from "@/components/copy-login-button";
import { getInitials } from "@/lib/initials";
import { fmtDate } from "@/lib/format";
import { StudentPasswordDialog } from "@/components/student-password-dialog";
import type { Student } from "@/lib/types";

export function StudentProfileContactsDialog({
  student,
  shareToken,
  lastPortalLoginAt,
}: {
  student: Student;
  shareToken: string | null;
  lastPortalLoginAt: string | null;
}) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button variant="outline">
            <UserCircle size={16} aria-hidden="true" />
            Profile &amp; contacts
          </Button>
        }
      />
      <DialogContent className="overflow-y-auto sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>Profile &amp; contacts</DialogTitle>
          <DialogDescription>
            Contact details, guardian info, portal login credentials, and parent
            share link.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Student Identity */}
          <div className="flex items-center gap-4 rounded-lg border border-border bg-muted/25 p-3.5">
            <Avatar className="size-14 border-2 border-primary/20">
              {student.profile_photo_url && (
                <AvatarImage
                  src={student.profile_photo_url}
                  alt={student.name}
                />
              )}
              <AvatarFallback className="bg-primary text-lg font-bold text-primary-foreground">
                {getInitials(student.name)}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="truncate text-base font-bold text-foreground">
                  {student.name}
                </h3>
                {student.active ? (
                  <Badge className="border-0 bg-emerald-100 text-emerald-700 hover:bg-emerald-100">
                    Active
                  </Badge>
                ) : (
                  <Badge className="border-0 bg-red-100 text-red-700 hover:bg-red-100">
                    Inactive
                  </Badge>
                )}
              </div>
              <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                {student.subject && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2 py-0.5 font-medium text-blue-700">
                    <BookOpen size={11} aria-hidden="true" />
                    {student.subject}
                  </span>
                )}
                {student.grade_level && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 font-medium text-amber-700">
                    <GraduationCap size={11} aria-hidden="true" />
                    {student.grade_level}
                  </span>
                )}
                {student.created_at && (
                  <span className="inline-flex items-center gap-1 tabular-nums">
                    <Calendar size={11} aria-hidden="true" />
                    Enrolled {fmtDate(student.created_at)}
                  </span>
                )}
              </div>
              {lastPortalLoginAt && (
                <p className="mt-1 inline-flex items-center gap-1 text-[11px] text-muted-foreground tabular-nums">
                  <ShieldCheck
                    size={12}
                    className="text-primary"
                    aria-hidden="true"
                  />
                  Last portal session: {fmtDate(lastPortalLoginAt)}
                </p>
              )}
            </div>
          </div>

          {/* Direct Contact & Guardian */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="flex items-start gap-2.5 rounded-lg border border-border p-3">
              <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-blue-50">
                <Phone size={15} className="text-blue-600" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Phone
                </div>
                <div className="mt-0.5 break-words text-sm font-medium text-foreground">
                  {student.phone || "—"}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-2.5 rounded-lg border border-border p-3">
              <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-emerald-50">
                <Mail
                  size={15}
                  className="text-emerald-600"
                  aria-hidden="true"
                />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Email
                </div>
                <div className="mt-0.5 break-all text-sm font-medium text-foreground">
                  {student.email || "—"}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-2.5 rounded-lg border border-border p-3">
              <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-secondary">
                <UserCircle
                  size={15}
                  className="text-primary"
                  aria-hidden="true"
                />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Guardian
                </div>
                <div className="mt-0.5 break-words text-sm font-medium text-foreground">
                  {student.guardian_name || "—"}
                </div>
                {student.guardian_contact && (
                  <div className="mt-0.5 break-words text-xs text-muted-foreground">
                    {student.guardian_contact}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Student Portal Credentials */}
          <div className="rounded-lg border border-border p-3.5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-secondary">
                  <KeyRound
                    size={15}
                    className="text-primary"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <p className="text-xs font-semibold text-foreground">
                    Student Portal Login
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    Credentials for signing in at /portal/student
                  </p>
                </div>
              </div>
              <StudentPasswordDialog
                key={student.id}
                studentId={student.id}
                name={student.name}
                username={student.username}
                active={!!student.active}
              />
            </div>
            <div className="mt-3 grid grid-cols-2 gap-3 rounded-md bg-muted/35 px-3 py-2 text-xs">
              <div>
                <span className="block text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Username
                </span>
                <span className="mt-0.5 block break-all font-mono font-medium text-foreground">
                  {student.username || "Not set"}
                </span>
              </div>
              <div>
                <span className="block text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Password
                </span>
                <span className="mt-0.5 block break-all font-mono font-medium text-foreground">
                  {student.password || (student.username ? "Private" : "Not set")}
                </span>
              </div>
            </div>
            {student.username && student.password && (
              <div className="mt-3">
                <CopyLoginButton
                  username={student.username}
                  password={student.password}
                />
              </div>
            )}
          </div>

          {/* Parent Share Access */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border p-3.5">
            <div>
              <p className="text-xs font-semibold text-foreground">
                Parent Share Link
              </p>
              <p className="text-[11px] text-muted-foreground">
                Read-only schedule, attendance, invoices &amp; family chat link
              </p>
            </div>
            <ShareTokenButton
              studentId={student.id}
              existingToken={shareToken}
            />
          </div>

          {student.notes && (
            <>
              <Separator />
              <div>
                <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Profile Notes
                </p>
                <p className="whitespace-pre-wrap rounded-md bg-muted/30 p-3 text-sm text-foreground">
                  {student.notes}
                </p>
              </div>
            </>
          )}
        </div>

        <DialogFooter className="flex flex-wrap items-center justify-between gap-2 pt-2 sm:justify-between">
          <EditStudentDialog student={student} />
          <Button
            type="button"
            variant="outline"
            onClick={() => setOpen(false)}
          >
            Done
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
