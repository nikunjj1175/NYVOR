"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import NyvorLogo from "@/components/brand/NyvorLogo";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    const response = await fetch("/api/admin/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await response.json();
    setBusy(false);

    if (!response.ok) {
      setError(data.error || "Login failed");
      return;
    }

    router.push(searchParams.get("from") || "/admin/dashboard");
    router.refresh();
  }

  return (
    <form
      onSubmit={onSubmit}
      className="w-full max-w-md rounded-[2rem] border border-line bg-surface p-8 shadow-[var(--shadow-soft)]"
    >
      <NyvorLogo href="/" />
      <h1 className="mt-6 font-serif text-3xl">Admin login</h1>
      <p className="mt-2 text-sm text-muted">
        There is no public registration. Create the first admin with the seed script.
      </p>
      <label className="mt-6 block text-sm">
        Email
        <input
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="mt-2 min-h-11 w-full rounded-xl border border-line px-3"
        />
      </label>
      <label className="mt-4 block text-sm">
        Password
        <input
          type="password"
          required
          minLength={8}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className="mt-2 min-h-11 w-full rounded-xl border border-line px-3"
        />
      </label>
      {error ? <p className="mt-4 text-sm text-red-700">{error}</p> : null}
      <button
        type="submit"
        disabled={busy}
        className="mt-6 min-h-12 w-full rounded-full bg-gold-strong text-sm tracking-[0.16em] text-white uppercase disabled:opacity-60"
      >
        {busy ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}

export default function AdminLoginPage() {
  return (
    <div className="grid min-h-full place-items-center px-4 py-16">
      <Suspense
        fallback={
          <div className="w-full max-w-md rounded-[2rem] border border-line bg-surface p-8 shadow-[var(--shadow-soft)]">
            <NyvorLogo href="/" />
            <p className="mt-6 text-sm text-muted">Loading…</p>
          </div>
        }
      >
        <LoginForm />
      </Suspense>
    </div>
  );
}
