"use client";

import { isValidElement, useState, type ReactElement, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CalendarPlus, Repeat } from "lucide-react";
import { toast } from "sonner";
import { createClassQuick, createRecurrenceQuick } from "@/lib/actions";
import { actionError } from "@/lib/action-errors";
import { fmtDateInput } from "@/lib/format";
import { useActionBusy } from "@/components/action-busy";
import { DateField, TimeField, DurationField } from "@/components/scheduling-fields";
import {
  Dialog, DialogTrigger, DialogContent, DialogHeader,
  DialogTitle, DialogDescription, DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

type Options = {
  students: { id: number; name: string }[];
  defaultStudentId?: number;
  defaultDateTime?: string;
  defaultDuration?: number;
};

export function ScheduleClassDialog({
  trigger,
  ...options
}: Options & { trigger?: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <LessonPlanner
      {...options}
      open={open}
      onOpenChange={setOpen}
      trigger={isValidElement(trigger) ? trigger : (
        <Button><CalendarPlus aria-hidden="true" /> Schedule class</Button>
      )}
    />
  );
}

export function LessonPlanner({
  open, onOpenChange, trigger, ...options
}: Options & {
  open: boolean;
  onOpenChange: (value: boolean) => void;
  trigger: ReactElement;
}) {
  const [pending, setPending] = useState(false);
  useActionBusy(pending, "Scheduling lessons…");
  return (
    <Dialog open={open} onOpenChange={(value) => !pending && onOpenChange(value)}>
      <DialogTrigger render={trigger} />
      <DialogContent className="sm:max-w-2xl" showCloseButton={!pending}>
        <DialogHeader>
          <DialogTitle>Plan a lesson</DialogTitle>
          <DialogDescription>All lesson times are in Malaysia time (MYT).</DialogDescription>
        </DialogHeader>
        {open && (options.students.length ? (
          <PlannerForm
            {...options}
            pending={pending}
            setPending={setPending}
            close={() => onOpenChange(false)}
          />
        ) : (
          <div className="space-y-4">
            <p>Add or reactivate a student before scheduling a lesson.</p>
            <Button asChild><Link href="/students">Manage students</Link></Button>
          </div>
        ))}
      </DialogContent>
    </Dialog>
  );
}

const weekdays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const weekday = (date: string) => new Date(date + "T00:00:00Z").getUTCDay();

function PlannerForm({
  students, defaultStudentId, defaultDateTime, defaultDuration, pending, setPending, close,
}: Options & {
  pending: boolean;
  setPending: (value: boolean) => void;
  close: () => void;
}) {
  const router = useRouter();
  const [start, setStart] = useState(() =>
    (defaultDateTime || fmtDateInput(new Date().toISOString())).slice(0, 10),
  );
  const [series, setSeries] = useState(true);
  const [frequency, setFrequency] = useState("weekly");
  const [days, setDays] = useState<number[]>(() => [weekday(start)]);
  const [error, setError] = useState<string | null>(null);

  async function submit(data: FormData) {
    if (pending) return;
    setPending(true);
    setError(null);
    try {
      if (series) {
        await createRecurrenceQuick(data);
        toast.success("Lesson series scheduled");
      } else {
        data.set("scheduled_at", start + "T" + data.get("time"));
        await createClassQuick(data);
        toast.success("Class scheduled");
      }
      close();
      router.refresh();
    } catch (reason) {
      setError(actionError(reason, "Could not schedule the lesson. Please try again."));
    } finally {
      setPending(false);
    }
  }

  return (
    <form
      className="space-y-4"
      aria-busy={pending}
      onSubmit={(event) => {
        event.preventDefault();
        void submit(new FormData(event.currentTarget));
      }}
    >
      <fieldset disabled={pending} className="schedule-composer min-w-0 border-0 p-0">
        <div role="group" aria-label="Lesson type" className="grid grid-cols-2 gap-1 rounded-xl bg-muted p-1">
          {[true, false].map((repeat) => (
            <Button
              key={String(repeat)}
              type="button"
              aria-pressed={series === repeat}
              variant={series === repeat ? "default" : "ghost"}
              className="whitespace-normal px-2"
              onClick={() => { setSeries(repeat); setError(null); }}
            >
              {repeat ? <Repeat aria-hidden="true" /> : <CalendarPlus aria-hidden="true" />}
              {repeat ? "Recurring series" : "Single lesson"}
            </Button>
          ))}
        </div>
        <label className="field-group">
          <span className="field-label">Student</span>
          <select name="student_id" required defaultValue={defaultStudentId || ""} className="studio-input w-full">
            <option value="" disabled>Choose a student</option>
            {students.map((student) => (
              <option key={student.id} value={student.id}>{student.name}</option>
            ))}
          </select>
        </label>
        <div className="grid items-start gap-4 sm:grid-cols-2">
          <DateField
            name="start_date"
            label={series ? "First date" : "Lesson date"}
            defaultValue={start}
            required
            onDateChange={(date) => {
              if (days.length === 1 && days[0] === weekday(start)) setDays([weekday(date)]);
              setStart(date);
            }}
          />
          <TimeField name="time" label="Start time" defaultValue={defaultDateTime?.slice(11, 16) || "16:00"} />
        </div>
        <DurationField defaultValue={defaultDuration} />
        {series ? (
          <>
            <fieldset className="min-w-0">
              <legend className="field-label mb-2">
                Repeat on {!days.length && <span className="font-normal text-destructive"> (select at least one day)</span>}
              </legend>
              <div className="grid grid-cols-7 gap-1">
                {weekdays.map((name, day) => (
                  <label
                    key={name}
                    className={`flex min-h-11 cursor-pointer items-center justify-center rounded-lg border text-xs font-medium focus-within:ring-2 focus-within:ring-ring sm:text-sm ${days.includes(day) ? "border-primary bg-secondary text-primary" : "border-border"}`}
                  >
                    <input
                      className="sr-only"
                      aria-label={name}
                      type="checkbox"
                      name="day_of_week"
                      value={day}
                      checked={days.includes(day)}
                      onChange={(event) => setDays(event.target.checked
                        ? [...days, day] : days.filter((d) => d !== day))}
                    />
                    {name.slice(0, 3)}
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="grid items-start gap-4 sm:grid-cols-2">
              <label className="field-group">
                <span className="field-label">Repeat</span>
                <select
                  name="frequency"
                  className="studio-input w-full"
                  value={frequency}
                  onChange={(event) => setFrequency(event.target.value)}
                >
                  <option value="weekly">Every week</option>
                  <option value="biweekly">Every 2 weeks</option>
                  <option value="custom">Custom interval</option>
                </select>
              </label>
              <DateField name="end_date" label="Last date · optional" />
              {frequency === "custom" && (
                <label className="field-group">
                  <span className="field-label">Days between lessons</span>
                  <input className="studio-input" type="number" name="custom_interval_days" required min={1} max={366} defaultValue={7} />
                </label>
              )}
            </div>
            <p className="text-sm text-muted-foreground">
              Each selected weekday starts a series. Leave the last date blank to
              schedule through 31 December {start.slice(0, 4)}.
            </p>
          </>
        ) : (
          <label className="compact-trial-option">
            <input type="checkbox" name="is_trial" />
            <span>Trial lesson (free)</span>
          </label>
        )}
      </fieldset>
      <DialogFooter className="flex-wrap">
        {error && <p role="alert" className="w-full text-sm text-destructive">{error}</p>}
        <Button type="button" variant="outline" disabled={pending} onClick={close}>Cancel</Button>
        <Button type="submit" disabled={pending || (series && !days.length)}>
          {pending ? "Scheduling…" : series ? "Create lesson series" : "Schedule class"}
        </Button>
      </DialogFooter>
    </form>
  );
}
