"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { login, register } from "@/server/auth-actions";
import type { FormState } from "@/lib/types";

function Submit({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <button className="btn btn-stamp" type="submit" disabled={pending}>
      {pending ? "Working…" : label}
    </button>
  );
}

export function LoginForm({ next }: { next: string }) {
  const [state, action] = useActionState(login, { error: "" } satisfies FormState);
  return (
    <form className="fields" action={action}>
      <input type="hidden" name="next" value={next} />
      {state.error ? <p className="note-bad" role="alert">{state.error}</p> : null}
      <label>
        Email
        <input name="email" type="email" autoComplete="username" required />
      </label>
      <label>
        Password
        <input name="password" type="password" autoComplete="current-password" required minLength={8} />
      </label>
      <Submit label="Sign in" />
    </form>
  );
}

export function RegisterForm() {
  const [state, action] = useActionState(register, { error: "" } satisfies FormState);
  return (
    <form className="fields" action={action}>
      {state.error ? <p className="note-bad" role="alert">{state.error}</p> : null}
      <label>
        Your name
        <input name="name" autoComplete="name" required maxLength={80} />
      </label>
      <label>
        Learner name
        <input name="learnerName" required maxLength={80} placeholder="One name, stored as text" />
      </label>
      <p className="muted">This opens a parent account. It does not create a child login.</p>
      <label>
        Email
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        Password
        <input name="password" type="password" autoComplete="new-password" required minLength={8} maxLength={72} />
      </label>
      <Submit label="Open a folder" />
    </form>
  );
}
