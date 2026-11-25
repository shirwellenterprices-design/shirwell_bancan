"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import {
  AuthFieldShell,
  authCardClass,
  authInputClass,
  authPageBgClass,
  authPrimaryButtonClass,
} from "@/components/auth/auth-ui";
import { AuthCloseButton } from "@/components/auth/auth-close-button";
import {
  SocialAuthButtons,
  SocialAuthPrivacyNote,
} from "@/components/auth/social-auth-buttons";
import { createBrowserSupabaseClientAsync } from "@/lib/supabase/client";
import { SUPABASE_AUTH_SETUP_MESSAGE } from "@/lib/supabase/env";
import type { SupabaseClient } from "@supabase/supabase-js";

export function LoginClient({
  defaultMode = "login",
}: {
  defaultMode?: "login" | "signup";
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [mode, setMode] = useState(defaultMode);
  const [supabase, setSupabase] = useState<SupabaseClient | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const redirectParam = searchParams.get("redirect");
  const safeRedirect =
    redirectParam?.startsWith("/") && !redirectParam.startsWith("//")
      ? redirectParam
      : "/profile";

  useEffect(() => {
    let mounted = true;
    createBrowserSupabaseClientAsync()
      .then((client) => {
        if (mounted) setSupabase(client);
      })
      .catch(() => {
        if (mounted) setSupabase(null);
      });
    return () => {
      mounted = false;
    };
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!supabase) {
      setError(SUPABASE_AUTH_SETUP_MESSAGE);
      return;
    }

    setBusy(true);
    setError(null);

    const result =
      mode === "signup"
        ? await supabase.auth.signUp({
            email,
            password,
            options: { emailRedirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(safeRedirect)}` },
          })
        : await supabase.auth.signInWithPassword({ email, password });

    setBusy(false);
    if (result.error) {
      setError(result.error.message);
      return;
    }

    if (mode === "signup" && "data" in result) {
      setError("Check your email to confirm your account.");
      return;
    }
    router.replace(safeRedirect);
    router.refresh();
  }

  return (
    <main className={`relative flex min-h-[100dvh] items-center justify-center px-4 py-10 ${authPageBgClass}`}>
      <div className="relative w-full max-w-md">
        <div className={`${authCardClass} relative p-6 sm:p-8`}>
          <AuthCloseButton
            onClick={() => router.back()}
            label={mode === "signup" ? "Close sign up" : "Close sign in"}
          />
          <h1 className="pr-10 text-center text-2xl font-medium text-[#202124]">
            {mode === "signup" ? "Create your account" : "Sign in"}
          </h1>
          <p className="mt-2 text-center text-sm text-[#5f6368]">
            {mode === "signup" ? "Join Shirwell" : "to continue to Shirwell"}
          </p>

          <SocialAuthButtons
            supabase={supabase}
            nextAfterAuth={safeRedirect}
            busy={busy}
            setBusy={setBusy}
            setError={setError}
            onMissingSupabase={() => setError(SUPABASE_AUTH_SETUP_MESSAGE)}
            mode={mode}
            showPrivacyNote
            onSwitchMode={() => setMode(mode === "signup" ? "login" : "signup")}
          />

          <form className="mt-5 space-y-3" onSubmit={submit}>
            <AuthFieldShell icon={<span aria-hidden>@</span>}>
              <input
                className={authInputClass}
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Email"
              />
            </AuthFieldShell>
            <AuthFieldShell icon={<span aria-hidden>*</span>}>
              <input
                className={authInputClass}
                type="password"
                required
                minLength={6}
                autoComplete={mode === "signup" ? "new-password" : "current-password"}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Password"
              />
            </AuthFieldShell>
            {error ? (
              <p className="text-sm text-red-700" role="alert">{error}</p>
            ) : null}
            <button className={authPrimaryButtonClass} type="submit" disabled={busy}>
              {busy ? "Please wait..." : mode === "signup" ? "Create account" : "Sign in"}
            </button>
          </form>

          <p className="mt-4 text-center text-xs text-[#5f6368]">
            <Link href="/privacy" className="text-[#1a73e8] underline">
              Privacy Policy
            </Link>
          </p>
        </div>
      </div>
      <SocialAuthPrivacyNote />
    </main>
  );
}
