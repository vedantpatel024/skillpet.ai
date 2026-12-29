"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Award,
  BarChart3,
  BookOpen,
  CreditCard,
  Flame,
  Gem,
  Heart,
  Home,
  LogOut,
  MessageCircle,
  PanelLeft,
  Send,
  Sparkles,
  User,
  X,
  Zap,
} from "lucide-react";
import { useSkillPet } from "@/lib/store/SkillPetContext";
import { PetAvatar } from "@/components/PetAvatar";
import { getPetById } from "@/lib/data/pets";

const NAV_ITEMS = [
  { label: "Home", href: "/dashboard", icon: Home },
  { label: "Courses", href: "/dashboard/courses", icon: BookOpen },
  { label: "Progress", href: "/dashboard/progress", icon: BarChart3 },
  { label: "Achievements", href: "/dashboard/achievements", icon: Award },
  { label: "Billing", href: "/dashboard/billing", icon: CreditCard },
  { label: "Profile", href: "/dashboard/profile", icon: User },
];

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { profile, signOut } = useSkillPet();
  const [collapsed, setCollapsed] = useState(false);
  const [showStreakPopover, setShowStreakPopover] = useState(false);
  const [showTutor, setShowTutor] = useState(false);
  const [tutorInput, setTutorInput] = useState("");
  const [tutorMessages, setTutorMessages] = useState<
    { role: "user" | "pet"; text: string }[]
  >([]);
  const [tutorLoading, setTutorLoading] = useState(false);

  const pet = getPetById(profile.petId);

  const handleSignOut = async () => {
    await signOut();
    router.push("/auth");
  };

  const handleAskTutor = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tutorInput.trim() || tutorLoading) return;
    const msg = tutorInput.trim();
    setTutorInput("");
    setTutorMessages((prev) => [...prev, { role: "user", text: msg }]);
    setTutorLoading(true);
    try {
      const res = await fetch("/api/ai/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: msg, petName: pet.name }),
      });
      const data = (await res.json()) as { reply: string };
      setTutorMessages((prev) => [...prev, { role: "pet", text: data.reply }]);
    } catch {
      setTutorMessages((prev) => [
        ...prev,
        { role: "pet", text: "I'm having trouble connecting right now!" },
      ]);
    } finally {
      setTutorLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-skillpet-dashboard flex">
      {/* Left Sidebar */}
      <aside
        className={`${
          collapsed ? "w-20" : "w-64"
        } bg-white border-r border-slate-200/80 flex flex-col justify-between transition-all duration-200 shrink-0 sticky top-0 h-screen`}
      >
        <div>
          {/* Brand */}
          <div className="flex items-center gap-3 px-5 py-5 border-b border-slate-100">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#1fd655] text-white shadow-sm shrink-0">
              <Sparkles className="h-5 w-5" />
            </div>
            {!collapsed && (
              <div>
                <div className="text-[10px] font-bold tracking-widest text-slate-400">
                  LEARN MODE
                </div>
                <div className="font-extrabold text-slate-900 leading-tight">
                  SkillPet
                </div>
              </div>
            )}
          </div>

          {/* Nav Links */}
          <nav className="p-3 space-y-1">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/dashboard"
                  ? pathname === "/dashboard"
                  : pathname.startsWith(item.href);
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition ${
                    isActive
                      ? "bg-slate-100 text-slate-900"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      isActive ? "text-slate-900" : "text-slate-500"
                    }`}
                  />
                  {!collapsed && <span>{item.label}</span>}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom Promo + Sign Out */}
        <div className="p-3 space-y-3">
          {!collapsed && (
            <div className="rounded-2xl bg-gradient-to-br from-emerald-50 to-green-100/70 border border-emerald-200/60 p-4">
              <div className="flex items-center gap-2 font-bold text-sm text-slate-900">
                <Sparkles className="h-4 w-4 text-emerald-600" />
                {profile.planTier === "free" ? "Upgrade to Pro" : "Pro Active"}
              </div>
              <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                {profile.planTier === "free"
                  ? "Unlock the full SkillPet catalog and premium lessons."
                  : "You have full access to all courses and AI features."}
              </p>
              <Link
                href="/dashboard/billing"
                className="mt-3 block w-full text-center rounded-xl bg-[#1fd655] hover:bg-[#19be4a] text-white text-xs font-bold py-2.5 transition"
              >
                {profile.planTier === "free" ? "View plans" : "Manage billing"}
              </Link>
            </div>
          )}

          <button
            type="button"
            onClick={handleSignOut}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-600 hover:bg-rose-50 hover:text-rose-600 transition cursor-pointer"
          >
            <LogOut className="h-4 w-4 shrink-0" />
            {!collapsed && <span>Sign Out</span>}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-white/75 backdrop-blur-md border-b border-slate-200/60 px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setCollapsed((c) => !c)}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:text-slate-900 cursor-pointer"
              aria-label="Toggle sidebar"
            >
              <PanelLeft className="h-4 w-4" />
            </button>
            <div>
              <div className="text-[10px] font-bold tracking-widest text-slate-400">
                DASHBOARD
              </div>
              <div className="text-sm font-extrabold text-slate-900 leading-tight">
                SkillPet
              </div>
            </div>
          </div>

          {/* Right Status Pills */}
          <div className="relative flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setShowStreakPopover((s) => !s)}
              className="flex items-center gap-1.5 rounded-full bg-white border border-slate-200 px-3.5 py-1.5 text-xs font-bold text-slate-800 shadow-xs hover:border-amber-300 transition cursor-pointer"
            >
              <Zap className="h-3.5 w-3.5 text-amber-500 fill-amber-500" />
              {profile.streakDays}
            </button>

            <div className="flex items-center gap-1.5 rounded-full bg-white border border-slate-200 px-3.5 py-1.5 text-xs font-bold text-slate-800 shadow-xs">
              <Gem className="h-3.5 w-3.5 text-sky-500 fill-sky-400" />
              {profile.gems}
            </div>

            <div className="flex items-center gap-1.5 rounded-full bg-white border border-slate-200 px-3.5 py-1.5 text-xs font-bold text-slate-800 shadow-xs">
              <Heart className="h-3.5 w-3.5 text-rose-500 fill-rose-500" />
              {profile.hearts}
            </div>

            <Link
              href="/dashboard/profile"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-50 border border-emerald-200 overflow-hidden"
              title={`Companion: ${pet.name}`}
            >
              <PetAvatar petId={profile.petId} size={32} />
            </Link>

            {/* Daily Streak Popover */}
            {showStreakPopover && (
              <div className="absolute right-0 top-12 w-72 rounded-2xl bg-white border border-slate-200 shadow-xl p-4 z-50">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-1.5 font-bold text-sm text-slate-900">
                    <Flame className="h-4 w-4 text-orange-500 fill-orange-500" />
                    Daily Streak
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowStreakPopover(false)}
                    className="text-slate-400 hover:text-slate-700 cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Complete at least one chapter every day to keep your streak
                  going!
                </p>
                <div className="mt-3 rounded-xl bg-amber-50 border border-amber-200/70 p-2.5 text-[11px] text-amber-800 font-medium">
                  ⚠️ If you miss a day, your streak will reset to 0. Keep it
                  active!
                </div>
              </div>
            )}
          </div>
        </header>

        {/* Page Body */}
        <main className="flex-1 p-6 sm:p-8 max-w-6xl w-full mx-auto">
          {children}
        </main>
      </div>

      {/* Floating Gemini AI Study Buddy Chat */}
      <div className="fixed bottom-5 right-5 z-40">
        {showTutor ? (
          <div className="w-80 sm:w-96 rounded-3xl bg-white border border-slate-200 shadow-2xl overflow-hidden flex flex-col">
            <div className="bg-emerald-600 text-white px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="h-8 w-8 rounded-full bg-white/90 flex items-center justify-center">
                  <PetAvatar petId={profile.petId} size={28} />
                </div>
                <div>
                  <div className="text-sm font-bold">{pet.name} AI Tutor</div>
                  <div className="text-[10px] text-emerald-100">
                    Powered by Gemini
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowTutor(false)}
                className="text-white/80 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="h-64 overflow-y-auto p-4 space-y-3 bg-slate-50/70 text-xs">
              {tutorMessages.length === 0 && (
                <div className="rounded-2xl bg-white border border-slate-200 p-3 text-slate-600">
                  Hi! I&apos;m <strong>{pet.name}</strong>. Ask me anything about
                  Prompt Engineering, AI, or Machine Learning!
                </div>
              )}
              {tutorMessages.map((m, i) => (
                <div
                  key={i}
                  className={`rounded-2xl px-3.5 py-2.5 max-w-[85%] ${
                    m.role === "user"
                      ? "ml-auto bg-emerald-600 text-white"
                      : "bg-white border border-slate-200 text-slate-800"
                  }`}
                >
                  {m.text}
                </div>
              ))}
              {tutorLoading && (
                <div className="text-slate-400 italic">
                  {pet.name} is thinking...
                </div>
              )}
            </div>

            <form
              onSubmit={handleAskTutor}
              className="p-2.5 bg-white border-t border-slate-100 flex items-center gap-2"
            >
              <input
                type="text"
                value={tutorInput}
                onChange={(e) => setTutorInput(e.target.value)}
                placeholder={`Ask ${pet.name} a question...`}
                className="flex-1 text-xs px-3 py-2 rounded-xl bg-slate-100 outline-none"
              />
              <button
                type="submit"
                disabled={tutorLoading}
                className="h-8 w-8 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white flex items-center justify-center cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setShowTutor(true)}
            className="flex items-center gap-2 rounded-full bg-slate-900 hover:bg-slate-800 text-white px-4 py-3 text-xs font-bold shadow-xl transition cursor-pointer"
          >
            <MessageCircle className="h-4 w-4 text-emerald-400" />
            Ask {pet.name} (Gemini)
          </button>
        )}
      </div>
    </div>
  );
}
