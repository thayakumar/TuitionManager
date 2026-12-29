"use client";

import { useState } from "react";
import { unstable_rethrow } from "next/navigation";
import { Trash2, UserRoundCheck, UserRoundX } from "lucide-react";
import { toast } from "sonner";
import {
  deactivateStudent,
  deleteStudentPermanently,
  patchStudentAtomic,
} from "@/lib/actions";
import { actionError } from "@/lib/action-errors";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

type StudentAccount = { studentId: number; name: string; active: boolean };

export function StudentAccountActions(props: StudentAccount) {
  return (
    <div className="flex flex-wrap gap-1 sm:justify-end">
      <AccountAction {...props} remove={false} />
      <AccountAction {...props} remove />
    </div>
  );
}

function AccountAction({
  studentId,
  name,
  active,
  remove,
}: StudentAccount & { remove: boolean }) {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [confirmation, setConfirmation] = useState("");
  const [error, setError] = useState<string | null>(null);
  const label = remove
    ? "Delete student"
    : active ? "Deactivate student" : "Reactivate student";
  const Icon = remove ? Trash2 : active ? UserRoundX : UserRoundCheck;
  const matches = confirmation.trim() !== "" && confirmation.trim() === name.trim();

  async function confirm() {
    if (busy || (remove && !matches)) return;
    setBusy(true);
    setError(null);
    try {
      if (remove) {
        await deleteStudentPermanently(studentId, confirmation);
        return;
      }
      if (active) await deactivateStudent(studentId);
      else await patchStudentAtomic(studentId, { active: true });
      toast.success(active ? "Student deactivated" : "Student reactivated");
      setOpen(false);
    } catch (reason) {
      unstable_rethrow(reason);
      setError(actionError(reason));
    } finally {
      setBusy(false);
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (busy) return;
        if (next) {
          setConfirmation("");
          setError(null);
        }
        setOpen(next);
      }}
    >
      <DialogTrigger
        render={
          <Button
            type="button"
            size="sm"
            variant="ghost"
            className={remove ? "text-destructive hover:text-destructive" : ""}
          />
        }
      >
        <Icon aria-hidden="true" /> {label}
      </DialogTrigger>
      <DialogContent className="overflow-y-auto sm:max-w-lg" showCloseButton={!busy}>
        <DialogHeader>
          <DialogTitle>{remove ? "Delete student permanently?" : label + "?"}</DialogTitle>
          <DialogDescription className="break-words">
            <strong className="whitespace-pre-wrap [overflow-wrap:anywhere]">{name}</strong> · Student #{studentId}
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 leading-relaxed">
          {remove ? (
            <>
              <p>
                This permanently removes the student, their lessons, attendance,
                reports, work, chats and parent links. <strong>All invoices,
                including paid invoices, will be deleted.</strong> Financial totals
                may change. This cannot be undone.
              </p>
              <p className="text-muted-foreground">
                Tutor documents and files stored in Google Drive are kept.
                {active && "To keep the student’s history, use deactivation instead."}
              </p>
              <label className="block space-y-2 break-words">
                <span>Type <strong className="whitespace-pre-wrap [overflow-wrap:anywhere]">{name}</strong> to confirm.</span>
                <Input
                  autoComplete="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  disabled={busy}
                  value={confirmation}
                  onChange={(event) => setConfirmation(event.target.value)}
                />
              </label>
            </>
          ) : active ? (
            <p>
              This signs the student out and blocks new logins. All records,
              scheduled lessons and parent links stay in place. You can
              reactivate the student at any time.
            </p>
          ) : (
            <p>
              The student can sign in again with their existing credentials
              and access their history. Previous sessions stay signed out.
            </p>
          )}
          {error && <p role="alert" className="text-destructive">{error}</p>}
        </div>
        <DialogFooter>
          <Button type="button" variant="outline" disabled={busy} onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button
            type="button"
            variant={remove ? "destructive" : "default"}
            disabled={busy || (remove && !matches)}
            onClick={confirm}
          >
            {busy ? "Saving…" : remove ? "Delete permanently" : label}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
