"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import SetupNotice from "@/components/SetupNotice";
import { supabase } from "@/lib/supabase";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const isSignup = mode === "signup";

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!supabase) return;
    setBusy(true);
    setError("");
    const { error } = isSignup
      ? await supabase.auth.signUp({ email, password })
      : await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) {
      setError(error.message);
      return;
    }
    router.push("/");
  }

  return (
    <>
      <SetupNotice />
      <section className="card">
        <h1>{isSignup ? "Create an account" : "Log in"}</h1>
        <form className="form" onSubmit={submit}>
          <div>
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" autoComplete="email" spellCheck={false}
              required value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div>
            <label htmlFor="password">Password</label>
            <input id="password" name="password" type="password" minLength={6} required
              autoComplete={isSignup ? "new-password" : "current-password"}
              value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>
          <button type="submit" className="btn" disabled={busy || !supabase}>
            {busy ? (isSignup ? "Creating account…" : "Logging in…") : isSignup ? "Create account" : "Log in"}
          </button>
          <p className="status error" role="alert">{error}</p>
        </form>
        <p className="switch-mode">
          {isSignup ? "Already have an account? " : "New here? "}
          <button type="button" className="link-button" style={{ display: "inline", minHeight: 0, padding: 0, color: "var(--accent)" }}
            onClick={() => { setMode(isSignup ? "login" : "signup"); setError(""); }}>
            {isSignup ? "Log in" : "Create an account"}
          </button>
        </p>
      </section>
    </>
  );
}
