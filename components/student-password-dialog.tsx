"use client";

import { useState, type FormEvent } from "react";
import { KeyRound } from "lucide-react";
import { changeStudentPassword } from "@/lib/actions";
import { actionError } from "@/lib/action-errors";
import { CopyLoginButton } from "@/components/copy-login-button";
import { Field } from "@/components/form-field";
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

export function StudentPasswordDialog({
  studentId,
  name,
  username,
  active,
}: {
  studentId: number;
  name: string;
  username: string | null;
  active: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [savedPassword, setSavedPassword] = useState<string | null>(null);

  if (!username) return null;

  function toggle(next: boolean) {
    if (pending) return;
    setSavedPassword(null);
    setError(null);
    setOpen(next);
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // The editor can also open inside the student profile form.
    event.stopPropagation();
    if (pending) return;
    const data = new FormData(event.currentTarget);
    const password = String(data.get("new_password"));
    if (password !== data.get("confirm_password")) {
      setError("The passwords do not match.");
      return;
    }
    setPending(true);
    setError(null);
    try {
      const result = await changeStudentPassword(studentId, data);
      if (result.success) setSavedPassword(password);
      else setError(result.error ?? "Could not change the password.");
    } catch (e) {
      setError(actionError(e, "Could not change the password. Please try again."));
    } finally {
      setPending(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={toggle}>
      <DialogTrigger render={<Button type="button" variant="outline" size="sm" />}>
        <KeyRound size={15} aria-hidden="true" />
        Change password
      </DialogTrigger>
      <DialogContent className="overflow-y-auto sm:max-w-md" showCloseButton={!pending}>
        <DialogHeader>
          <DialogTitle>{savedPassword ? "Password updated" : "Change password"}</DialogTitle>
          <DialogDescription className="break-words">
            {name} (@{username}) · Student portal
          </DialogDescription>
        </DialogHeader>
        {savedPassword ? (
          <>
            <p role="status">
              Copy the new login details before closing. You won’t be able to
              view this password again.
            </p>
            <DialogFooter>
              <CopyLoginButton username={username} password={savedPassword} />
              <Button type="button" onClick={() => toggle(false)}>Done</Button>
            </DialogFooter>
          </>
        ) : (
          <form onSubmit={save} className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Use at least 8 characters.{" "}
              {active
                ? "Saving signs the student out immediately."
                : "Changing the password keeps portal access disabled."}
            </p>
            <input type="hidden" autoComplete="username" value={username} />
            <fieldset disabled={pending} className="space-y-4">
              <Field label="New password" name="new_password" type="password"
                autoComplete="new-password" minLength={8} required />
              <Field label="Confirm new password" name="confirm_password" type="password"
                autoComplete="new-password" minLength={8} required />
            </fieldset>
            {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
            <DialogFooter>
              <Button type="button" variant="outline" disabled={pending} onClick={() => toggle(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={pending}>
                {pending ? "Saving…" : "Save password"}
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
