"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Flame, Gem, Heart, Sparkles } from "lucide-react";
import { PetAvatar } from "@/components/PetAvatar";
import { PETS } from "@/lib/data/pets";

export default function LandingPage() {
  const [evolved, setEvolved] = useState(false);
  const [simGems, setSimGems] = useState(340);

  const handleEvolveDemo = () => {
    if (!evolved && simGems >= 100) {
      setSimGems((g) => g - 100);
      setEvolved(true);
    } else if (evolved) {
      setSimGems(340);
      setEvolved(false);
    }
  };

  return (
    <div className="min-h-screen bg-skillpet-grid text-slate-900">
      {/* Top Floating Navbar */}
      <header className="sticky top-4 z-40 mx-auto max-w-6xl px-4">
        <nav className="flex items-center justify-between rounded-2xl bg-white/90 backdrop-blur-md px-5 py-3 shadow-sm border border-slate-200/70">
          <Link href="/" className="flex items-center gap-2.5 font-extrabold text-lg">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-500 text-white shadow-sm">
              <Sparkles className="h-4 w-4" />
            </span>
            <span>
              SkillPet <span className="text-emerald-600">AI</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#features" className="hover:text-slate-900 transition">
              Features
            </a>
            <a href="#companions" className="hover:text-slate-900 transition">
              Companions
            </a>
            <a href="#pricing" className="hover:text-slate-900 transition">
              Pricing
            </a>
            <a href="#faq" className="hover:text-slate-900 transition">
              FAQ
            </a>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/auth"
              className="text-sm font-semibold text-slate-700 hover:text-slate-900 px-3 py-2"
            >
              Sign In
            </Link>
            <Link
              href="/auth?mode=signup"
              className="rounded-full bg-[#1fd655] hover:bg-[#19be4a] text-white text-sm font-bold px-5 py-2.5 shadow-sm transition"
            >
              Adopt a Pet Free
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="mx-auto max-w-6xl px-4 pt-14 pb-20">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100/80 border border-emerald-200 px-3.5 py-1.5 text-xs font-bold tracking-wider text-emerald-800">
              <Flame className="h-3.5 w-3.5 text-emerald-600" />
              NEXT-GEN GAMIFIED LEARNING
            </div>

            <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight leading-[1.08] text-slate-900">
              Master Tech Skills.
              <br />
              Evolve Your{" "}
              <span className="text-[#1fd655] squiggle-underline">AI</span>
              <br />
              <span className="text-[#1fd655] squiggle-underline">Companion</span>
            </h1>

            <p className="text-lg text-slate-600 max-w-xl leading-relaxed">
              Adopt a customizable AI pet that journeys with you. Maintain
              streaks, earn gems, and complete hands-on interactive courses on
              coding, AI, math, and design.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/auth?mode=signup"
                className="inline-flex items-center gap-2 rounded-2xl bg-[#1fd655] hover:bg-[#19be4a] text-white font-bold px-7 py-4 shadow-lg shadow-emerald-500/20 transition"
              >
                Adopt Your Pet Free <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/dashboard/courses"
                className="inline-flex items-center justify-center rounded-2xl bg-white hover:bg-slate-50 text-slate-800 font-bold px-7 py-4 border border-slate-200 shadow-sm transition"
              >
                Browse Courses
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-6 max-w-lg border-t border-slate-200/70">
              <div>
                <div className="text-3xl font-extrabold text-slate-900">10k+</div>
                <div className="text-xs font-medium text-slate-500 mt-0.5">
                  Active Learners
                </div>
              </div>
              <div>
                <div className="text-3xl font-extrabold text-slate-900">8</div>
                <div className="text-xs font-medium text-slate-500 mt-0.5">
                  Unique Pets
                </div>
              </div>
              <div>
                <div className="text-3xl font-extrabold text-slate-900">25+</div>
                <div className="text-xs font-medium text-slate-500 mt-0.5">
                  Bite-sized Chapters
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Pet Evolution Simulator Card */}
          <div className="lg:col-span-5">
            <div className="card-surface rounded-3xl p-6 sm:p-7">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-rose-400" />
                  <span className="h-3 w-3 rounded-full bg-amber-400" />
                  <span className="h-3 w-3 rounded-full bg-emerald-400" />
                </div>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-[10px] font-bold tracking-widest text-slate-500">
                  PET EVOLUTION SIMULATOR
                </span>
              </div>

              <div className="flex flex-col items-center text-center">
                <div
                  className={`relative flex h-44 w-44 items-center justify-center rounded-full transition-all duration-500 ${
                    evolved
                      ? "bg-gradient-to-br from-emerald-100 via-teal-50 to-sky-100 ring-4 ring-emerald-400/40 scale-105"
                      : "bg-slate-50 border border-slate-100"
                  }`}
                >
                  <PetAvatar petId="byte" size={128} animate />
                  {evolved && (
                    <span className="absolute -top-2 right-2 rounded-full bg-emerald-500 px-2.5 py-0.5 text-[10px] font-bold text-white shadow">
                      LVL 2 EVOLVED!
                    </span>
                  )}
                </div>

                <div className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                  <Sparkles className="h-3.5 w-3.5" />
                  {evolved ? "Evolved Form: Cyber Byte" : "Base Form: Byte Pup"}
                </div>

                <h3 className="mt-2 text-2xl font-extrabold text-slate-900">
                  {evolved ? "Cyber Byte" : "Byte"}
                </h3>
                <p className="mt-1.5 text-sm text-slate-500 max-w-xs">
                  Learning basic data types and simple operations. Feed him
                  correct answers to level up!
                </p>

                <button
                  onClick={handleEvolveDemo}
                  className="mt-6 w-full flex items-center justify-center gap-2 rounded-2xl bg-[#071b12] hover:bg-[#0d2d1e] text-white font-bold py-3.5 px-5 transition cursor-pointer"
                >
                  <Gem className="h-4 w-4 text-sky-400" />
                  {evolved
                    ? "Reset Simulator"
                    : `Evolve Pet (Spend 100 Gems • ${simGems} left)`}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* App Highlight Section */}
      <section id="features" className="mx-auto max-w-6xl px-4 py-12">
        <div className="card-surface rounded-[2rem] p-8 sm:p-12 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-block rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-bold tracking-wider text-emerald-700">
              APP HIGHLIGHT
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
              Stay motivated with a gamified wallet &amp; streaks
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Just like your favorite language apps, SkillPet keeps you coming
              back daily with an elegant status panel. Use gems to evolve pets,
              hearts for AI-powered hints, and streaks to prove consistency.
            </p>
            <ul className="space-y-3 pt-2">
              {[
                "Daily streaks build strong, permanent learning habits",
                "Earn gems and unlock companion evolutions",
                "Achievements board showcases your learning rank",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm font-medium text-slate-700">
                  <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl bg-gradient-to-br from-emerald-50 via-green-50/70 to-white border border-emerald-100 p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900">Dashboard Wallet</span>
                <span className="text-[11px] font-bold tracking-wider text-slate-500">
                  CURRENT STATUS
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-2xl bg-white p-4 text-center shadow-sm border border-slate-100">
                  <Gem className="h-5 w-5 text-sky-500 mx-auto mb-1.5" />
                  <div className="text-2xl font-extrabold">{simGems}</div>
                  <div className="text-[10px] font-bold tracking-wider text-slate-400">
                    GEMS
                  </div>
                </div>
                <div className="rounded-2xl bg-white p-4 text-center shadow-sm border border-slate-100">
                  <Heart className="h-5 w-5 text-rose-500 fill-rose-500 mx-auto mb-1.5" />
                  <div className="text-2xl font-extrabold">5 / 5</div>
                  <div className="text-[10px] font-bold tracking-wider text-slate-400">
                    HEARTS
                  </div>
                </div>
                <div className="rounded-2xl bg-white p-4 text-center shadow-sm border border-slate-100">
                  <Flame className="h-5 w-5 text-amber-500 mx-auto mb-1.5" />
                  <div className="text-2xl font-extrabold">15</div>
                  <div className="text-[10px] font-bold tracking-wider text-slate-400">
                    STREAK
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-white p-4 shadow-sm border border-slate-100">
                <div className="flex items-center justify-between text-xs font-bold mb-2">
                  <span className="text-slate-800">Next Level Progress</span>
                  <span className="text-emerald-600">80% (800 / 1000 XP)</span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div className="h-full w-4/5 rounded-full bg-[#1fd655]" />
                </div>
                <p className="mt-2 text-xs text-slate-500">
                  Earn 200 more XP to evolve Byte to Level 2 and unlock custom badges!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Companions Section */}
      <section id="companions" className="mx-auto max-w-6xl px-4 py-14">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-block rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700 mb-3">
            8 STUDY BUDDIES
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            Choose your study companion
          </h2>
          <p className="mt-2 text-slate-600">
            Pick a pet during onboarding—and switch anytime from your Profile.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
          {PETS.map((pet) => (
            <Link
              key={pet.id}
              href={`/onboarding?pet=${pet.id}`}
              className="card-surface rounded-3xl p-5 flex flex-col items-center text-center hover:-translate-y-1 hover:border-emerald-300 transition"
            >
              <PetAvatar petId={pet.id} size={88} />
              <div className="mt-3 font-bold text-slate-900">{pet.name}</div>
              <div className="text-xs text-slate-500 mt-0.5">{pet.species}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="mx-auto max-w-5xl px-4 py-14">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-extrabold text-slate-900">
            Simple, transparent pricing
          </h2>
          <p className="mt-2 text-slate-600">
            Start learning free, or upgrade to Pro for the full SkillPet catalog.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="card-surface rounded-3xl p-8">
            <div className="text-xs font-bold tracking-wider text-slate-400">
              MONTHLY
            </div>
            <div className="mt-2 text-4xl font-extrabold">$5.99</div>
            <p className="mt-2 text-sm text-slate-600">
              Flexible monthly access for all paid and locked freemium chapters.
            </p>
            <Link
              href="/auth?mode=signup"
              className="mt-6 block w-full text-center rounded-2xl bg-[#1fd655] hover:bg-[#19be4a] text-white font-bold py-3.5 transition"
            >
              Get Started Monthly
            </Link>
          </div>
          <div className="card-surface rounded-3xl p-8 border-2 border-emerald-400 relative">
            <span className="absolute -top-3 right-6 rounded-full bg-emerald-500 text-white text-xs font-bold px-3 py-1">
              BEST VALUE
            </span>
            <div className="text-xs font-bold tracking-wider text-emerald-600">
              YEARLY
            </div>
            <div className="mt-2 text-4xl font-extrabold">$49.99</div>
            <p className="mt-2 text-sm text-slate-600">
              Best value annual access for the full SkillPet learning catalog.
            </p>
            <Link
              href="/auth?mode=signup"
              className="mt-6 block w-full text-center rounded-2xl bg-[#1fd655] hover:bg-[#19be4a] text-white font-bold py-3.5 transition"
            >
              Choose Yearly
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="mx-auto max-w-4xl px-4 py-14 pb-24">
        <h2 className="text-2xl font-extrabold text-center mb-8">
          Frequently Asked Questions
        </h2>
        <div className="space-y-4">
          {[
            {
              q: "How does SkillPet AI use Supabase & Gemini?",
              a: "User profiles, streaks, gems, course enrollments, and leaderboards sync with Supabase Postgres, while Gemini powers AI hints ('Use Heart') and interactive study buddy tutoring.",
            },
            {
              q: "Can I switch my study buddy later?",
              a: "Yes! You can switch between all 8 companions anytime from your Profile settings without losing your XP or streaks.",
            },
          ].map((faq) => (
            <div key={faq.q} className="card-surface rounded-2xl p-6">
              <div className="font-bold text-slate-900">{faq.q}</div>
              <p className="mt-1.5 text-sm text-slate-600">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
