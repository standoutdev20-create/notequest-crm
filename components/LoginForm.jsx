"use client";

import { useActionState } from "react";
import { Loader2 } from "lucide-react";
import { login } from "@/app/actions";

export default function LoginForm({ expired }) {
  const [state, action, pending] = useActionState(login, {});
  return (
    <form action={action} className="space-y-4">
      {expired && !state.error && (
        <p className="rounded-xl bg-amber-50 px-4 py-3 text-sm font-medium text-amber-700">Your session ended. Please log in again.</p>
      )}
      <label className="block">
        <span className="label">Email</span>
        <input name="email" type="email" required autoComplete="email" defaultValue={state.email} className="input" />
      </label>
      <label className="block">
        <span className="label">Password</span>
        <input name="password" type="password" required autoComplete="current-password" className="input" />
      </label>
      {state.error && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-600">{state.error}</p>}
      <button type="submit" disabled={pending} className="btn-primary w-full py-3">
        {pending && <Loader2 className="h-4 w-4 animate-spin" />} Log in to CRM
      </button>
    </form>
  );
}
