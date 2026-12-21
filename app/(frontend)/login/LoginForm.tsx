"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";

/** Posts to Payload's login endpoint (sets the auth cookie), then opens the admin. */
export default function LoginForm() {
  const params = useSearchParams();
  // Payload sends ?redirect=/admin/..., cms/access.ts deny() ?redirect=/api/... (PDF links);
  // only follow those paths on this site, never another one.
  const wanted = params.get("redirect") ?? "";
  const target = /^\/(admin|api)(\/|$)/.test(wanted) ? wanted : "/admin";
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const login = String(form.get("login")).trim();
    setSending(true);
    setError("");
    try {
      const res = await fetch("/api/users/login", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ [login.includes("@") ? "email" : "username"]: login, password: form.get("password") }),
      });
      if (res.ok) return window.location.assign(target);
      const body = await res.json().catch(() => ({}));
      const locked = JSON.stringify(body).toLowerCase().includes("locked");
      setError(locked ? "Zu viele Fehlversuche. Bitte in 10 Minuten erneut versuchen." : "Benutzername oder Passwort ist falsch.");
    } catch {
      setError("Keine Verbindung. Bitte versuche es erneut.");
    }
    setSending(false);
  }

  return (
    <form onSubmit={submit} className="mt-8 space-y-5">
      <label className="block">
        <span className="font-semibold">Benutzername oder E-Mail</span>
        <input name="login" required autoComplete="username" autoCapitalize="none" spellCheck={false} className="input mt-2 w-full" />
      </label>
      <label className="block">
        <span className="font-semibold">Passwort</span>
        <input name="password" type="password" required autoComplete="current-password" className="input mt-2 w-full" />
      </label>
      <div aria-live="assertive">
        {error && <p className="rounded-field border border-error/40 bg-error/10 p-4 text-sm">{error}</p>}
      </div>
      <button type="submit" disabled={sending} className="btn btn-accent btn-lg w-full rounded-(--radius-button)">
        {sending ? "Wird angemeldet …" : "Anmelden"}
      </button>
      {/* Payload's own form; the link in the mail leads to /admin/reset/<token> */}
      <p className="text-center text-sm">
        <Link href="/admin/forgot" prefetch={false} className="link link-hover">Passwort vergessen?</Link>
      </p>
    </form>
  );
}
