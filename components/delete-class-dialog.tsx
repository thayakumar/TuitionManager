"use client";

import { useState } from "react";
import { unstable_rethrow } from "next/navigation";
import { Trash2 } from "lucide-react";
import { toast } from "sonner";
import { deletePlannedClass } from "@/lib/actions";
import { actionError } from "@/lib/action-errors";
import { fmtDateTime } from "@/lib/format";
import type { ClassWithStudent } from "@/lib/types";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

type Booking = Pick<
  ClassWithStudent,
  "id" | "student_name" | "scheduled_at" | "duration_minutes" | "recurrence_id"
>;

export function DeleteClassDialog({
  lesson,
  disabled,
  onDeleted,
}: {
  lesson: Booking;
  disabled?: boolean;
  onDeleted?: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function remove() {
    if (pending) return;
    setPending(true);
    setError(null);
    try {
      await deletePlannedClass(
        lesson.id,
        lesson.scheduled_at,
        lesson.duration_minutes,
        !onDeleted,
      );
      setOpen(false);
      onDeleted?.();
      toast.success("Class deleted");
    } catch (reason) {
      unstable_rethrow(reason);
      setError(actionError(reason, "Could not delete this class. Please try again."));
    } finally {
      setPending(false);
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (pending) return;
        setError(null);
        setOpen(next);
      }}
    >
      <DialogTrigger
        render={<Button type="button" variant="outline" disabled={disabled} className="text-destructive hover:text-destructive" />}
      >
        <Trash2 aria-hidden="true" /> Delete class
      </DialogTrigger>
      <DialogContent className="overflow-y-auto sm:max-w-lg" showCloseButton={!pending}>
        <DialogHeader>
          <DialogTitle>Delete this class?</DialogTitle>
          <DialogDescription>
            {lesson.student_name} · {fmtDateTime(lesson.scheduled_at)} MYT · {lesson.duration_minutes} minutes
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-3 leading-relaxed">
          <p>
            This permanently removes the booking from the schedule and notifies
            the student. You can’t undo this.
          </p>
          {lesson.recurrence_id !== null && (
            <p className="font-medium">Only this occurrence will be deleted. The rest of the series stays scheduled.</p>
          )}
          <p className="text-muted-foreground">
            To keep a record of a cancellation, choose Cancel class instead.
          </p>
          {error && <p role="alert" className="text-destructive">{error}</p>}
        </div>
        <DialogFooter>
          <Button type="button" variant="outline" disabled={pending} onClick={() => setOpen(false)}>
            Keep class
          </Button>
          <Button type="button" variant="destructive" disabled={pending} onClick={remove}>
            {pending ? "Deleting…" : "Delete permanently"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
