"use client";
import { useId } from "react";
import {
  DateField,
  DateTimeField,
  TimeField,
  DurationField,
} from "@/components/scheduling-fields";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { FORM_LEVELS, parseForm } from "@/lib/review/form-level";

/**
 * The form decides which Review Quest a student sees, so it is picked from a
 * list. Free text once read "Part 2" as Form 2. A saved value that is not a
 * form stays selectable, so editing a phone number never changes it silently.
 */
function FormLevelField({ id, label, name, defaultValue, required }: {
  id: string;
  label: string;
  name: string;
  defaultValue: string;
  required?: boolean;
}) {
  const form = parseForm(defaultValue);
  const other = defaultValue && !form ? defaultValue : null;
  return (
    <div className="field-group">
      <Label htmlFor={id}>{label}</Label>
      <select
        id={id}
        name={name}
        defaultValue={form ? `Form ${form}` : (other ?? "")}
        required={required}
        className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-ring"
      >
        <option value="">Not set</option>
        {FORM_LEVELS.map((f) => (
          <option key={f} value={`Form ${f}`}>Form {f}</option>
        ))}
        {other && <option value={other}>{other} (no Review Quest)</option>}
      </select>
    </div>
  );
}

export function Field({
  label,
  name,
  type = "text",
  timeLabel,
  defaultValue,
  required,
  step,
  placeholder,
  min,
  max,
  minLength,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  timeLabel?: string;
  defaultValue?: string | number;
  required?: boolean;
  step?: string;
  placeholder?: string;
  min?: number | string;
  max?: number | string;
  minLength?: number;
  autoComplete?: string;
}) {
  const fieldId = useId();
  if (type === "datetime-local")
    return (
      <DateTimeField
        name={name}
        label={label}
        timeLabel={timeLabel}
        defaultValue={String(defaultValue ?? "")}
        required={required}
      />
    );
  if (type === "date")
    return (
      <DateField
        name={name}
        label={label}
        defaultValue={String(defaultValue ?? "")}
        required={required}
      />
    );
  if (type === "time")
    return (
      <TimeField
        name={name}
        label={label}
        defaultValue={String(defaultValue ?? "09:00")}
        required={required}
      />
    );
  if (name === "duration_minutes")
    return <DurationField defaultValue={Number(defaultValue ?? 60)} />;
  if (name === "grade_level")
    return (
      <FormLevelField
        id={fieldId}
        label={label}
        name={name}
        defaultValue={String(defaultValue ?? "").trim()}
        required={required}
      />
    );
  return (
    <div className="field-group">
      <Label htmlFor={fieldId}>{label}</Label>
      <Input
        id={fieldId}
        name={name}
        type={type}
        defaultValue={defaultValue ?? ""}
        required={required}
        step={step}
        min={min}
        max={max}
        minLength={minLength}
        autoComplete={autoComplete}
        placeholder={placeholder}
      />
    </div>
  );
}

export function TextAreaField({
  label,
  name,
  defaultValue,
  rows = 3,
  placeholder,
}: {
  label: string;
  name: string;
  defaultValue?: string;
  rows?: number;
  placeholder?: string;
}) {
  const fieldId = useId();
  return (
    <div className="field-group">
      <Label htmlFor={fieldId}>{label}</Label>
      <Textarea
        id={fieldId}
        name={name}
        defaultValue={defaultValue ?? ""}
        rows={rows}
        placeholder={placeholder}
      />
    </div>
  );
}

export function SelectField({
  label,
  name,
  defaultValue,
  options,
}: {
  label: string;
  name: string;
  defaultValue?: string;
  options: Array<{ value: string; label: string }>;
}) {
  const fieldId = useId();
  return (
    <div className="field-group">
      <Label htmlFor={fieldId}>{label}</Label>
      <select
        id={fieldId}
        name={name}
        defaultValue={defaultValue}
        className="flex min-h-11 w-full rounded-xl border border-input bg-card px-3 py-1 text-sm shadow-xs transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}
