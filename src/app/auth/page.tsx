"use client";

import React, { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Database, Lock, Mail, ShieldCheck, Sparkles } from "lucide-react";
import { useSkillPet } from "@/lib/store/SkillPetContext";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

function AuthContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialMode = searchParams.get("mode") === "signup" ? "signup" : "signin";

  const [mode, setMode] = useState<"signin" | "signup">(initialMode);
  const [email, setEmail] = useState("petlover@example.com");
  const [password, setPassword] = useState("password123");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { signIn, hasOnboarded } = useSkillPet();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    setLoading(true);
    try {
      const supabase = createSupabaseBrowserClient();
      if (supabase) {
        const res =
          mode === "signup"
            ? await supabase.auth.signUp({ email, password })
            : await supabase.auth.signInWithPassword({ email, password });

        if (res.error) {
          setError(res.error.message);
          setLoading(false);
          return;
        }
      }

      await signIn(email);
      router.push(mode === "signup" || !hasOnboarded ? "/onboarding" : "/dashboard");
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    const supabase = createSupabaseBrowserClient();
    if (supabase) {
      await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/onboarding`,
        },
      });
      return;
    }
    await signIn("moneybeast301@gmail.com", "Money Beast");
    router.push(hasOnboarded ? "/dashboard" : "/onboarding");
  };

  return (
    <div className="min-h-screen bg-skillpet-grid flex items-center justify-center px-4 py-12">
      <div className="mx-auto max-w-6xl w-full grid lg:grid-cols-12 gap-12 items-center">
        {/* Left Info Column */}
        <div className="lg:col-span-6 space-y-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-white border border-slate-200 px-3.5 py-1.5 text-xs font-bold tracking-wider text-emerald-700 shadow-sm"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            SKILLPET AI
          </Link>

          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.12]">
            Authentication that lands cleanly in your app and your backend.
          </h1>

          <p className="text-slate-600 text-lg leading-relaxed max-w-lg">
            Email/password and Google authentication run cleanly through
            Supabase Auth, while learner progress and AI hints sync with Postgres
            and Gemini.
          </p>

          {/* 3-Step Visual Card */}
          <div className="card-surface rounded-3xl p-5 max-w-lg">
            <div className="flex items-center justify-between mb-4">
              <div className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-0.5 text-[11px] font-medium text-slate-500">
                skillpet.ai/auth
              </span>
              <span className="w-8" />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-3.5">
                <ShieldCheck className="h-5 w-5 text-emerald-600 mb-2" />
                <div className="text-[10px] font-bold text-emerald-600">01 AUTH</div>
                <div className="text-xs font-bold text-slate-900 mt-0.5">
                  Supabase Auth
                </div>
                <div className="text-[10px] text-slate-500 mt-0.5">
                  Session &amp; JWT security
                </div>
              </div>
              <div className="rounded-2xl border border-sky-200 bg-sky-50/40 p-3.5">
                <Sparkles className="h-5 w-5 text-sky-600 mb-2" />
                <div className="text-[10px] font-bold text-sky-600">02 OAUTH</div>
                <div className="text-xs font-bold text-slate-900 mt-0.5">
                  Google Login
                </div>
                <div className="text-[10px] text-slate-500 mt-0.5">
                  Direct social callback
                </div>
              </div>
              <div className="rounded-2xl border border-purple-100 bg-purple-50/40 p-3.5">
                <Database className="h-5 w-5 text-purple-600 mb-2" />
                <div className="text-[10px] font-bold text-purple-600">03 SYNC</div>
                <div className="text-xs font-bold text-slate-900 mt-0.5">
                  DB &amp; Gemini
                </div>
                <div className="text-[10px] text-slate-500 mt-0.5">
                  Profile &amp; AI tutor hook
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Auth Card */}
        <div className="lg:col-span-6 flex justify-center">
          <div className="card-surface rounded-[2rem] p-7 sm:p-9 w-full max-w-md">
            {/* Segmented Toggle */}
            <div className="grid grid-cols-2 rounded-2xl bg-slate-100 p-1.5 mb-7">
              <button
                type="button"
                onClick={() => setMode("signin")}
                className={`rounded-xl py-2.5 text-sm font-bold transition cursor-pointer ${
                  mode === "signin"
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => setMode("signup")}
                className={`rounded-xl py-2.5 text-sm font-bold transition cursor-pointer ${
                  mode === "signup"
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                Sign Up
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="rounded-2xl border border-slate-200 px-4 py-3 focus-within:border-emerald-500 transition bg-white">
                <label className="block text-[10px] font-bold tracking-wider text-slate-500 uppercase mb-1">
                  Email Address
                </label>
                <div className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-slate-400" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="petlover@example.com"
                    className="w-full text-sm text-slate-900 outline-none bg-transparent"
                  />
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 px-4 py-3 focus-within:border-emerald-500 transition bg-white">
                <label className="block text-[10px] font-bold tracking-wider text-slate-500 uppercase mb-1">
                  Password
                </label>
                <div className="flex items-center gap-2.5">
                  <Lock className="h-4 w-4 text-slate-400" />
                  <input
                    type="password"
                    required
                    minLength={8}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimum 8 characters"
                    className="w-full text-sm text-slate-900 outline-none bg-transparent"
                  />
                </div>
              </div>

              {error && (
                <div className="rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-xs font-medium text-rose-700">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 rounded-2xl bg-[#1fd655] hover:bg-[#19be4a] disabled:opacity-60 text-white font-bold py-3.5 transition shadow-md shadow-emerald-500/20 cursor-pointer"
              >
                {loading
                  ? "Signing in..."
                  : mode === "signin"
                  ? "Sign In with Email"
                  : "Create Account"}
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            <div className="relative my-6 text-center">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200" />
              </div>
              <span className="relative bg-white px-3 text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                Or continue with
              </span>
            </div>

            <button
              type="button"
              onClick={handleGoogleLogin}
              disabled={loading}
              className="w-full flex items-center justify-center gap-2.5 rounded-2xl border border-slate-200 bg-white hover:bg-slate-50 py-3.5 text-sm font-bold text-slate-800 transition cursor-pointer"
            >
              <span className="font-extrabold text-base bg-gradient-to-r from-blue-500 via-red-500 to-yellow-500 bg-clip-text text-transparent">
                G
              </span>
              Continue with Google
            </button>

            <p className="mt-6 text-center text-xs text-slate-500">
              {mode === "signin" ? "New to SkillPet? " : "Already have an account? "}
              <button
                type="button"
                onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
                className="font-bold text-emerald-600 hover:underline cursor-pointer"
              >
                {mode === "signin" ? "Create one" : "Sign in"}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AuthPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-skillpet-grid" />}>
      <AuthContent />
    </Suspense>
  );
}
