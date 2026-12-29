"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Lock, Search, Zap } from "lucide-react";
import { COURSES } from "@/lib/data/courses";
import { useSkillPet } from "@/lib/store/SkillPetContext";
import { CourseIllustration } from "@/components/CourseIllustration";
import { PetAvatar } from "@/components/PetAvatar";

const WEEK_DAYS = ["S", "M", "T", "W", "T", "F", "S"];

export default function CoursesPage() {
  const { profile, courseProgress } = useSkillPet();
  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState("all");

  const filtered = useMemo(() => {
    return COURSES.filter((course) => {
      const matchesSearch =
        course.title.toLowerCase().includes(search.toLowerCase()) ||
        course.description.toLowerCase().includes(search.toLowerCase());
      const matchesDiff =
        difficulty === "all" || course.difficulty === difficulty;
      return matchesSearch && matchesDiff;
    });
  }, [search, difficulty]);

  const activeDaysCount = profile.weeklyActivity.filter(Boolean).length;

  return (
    <div className="grid lg:grid-cols-12 gap-6 items-start">
      {/* Main Left Column */}
      <div className="lg:col-span-8 space-y-6">
        <div className="card-surface rounded-3xl p-6 sm:p-7 space-y-5">
          <div>
            <div className="text-[11px] font-bold tracking-widest text-slate-400 uppercase">
              Course Library
            </div>
            <h1 className="mt-1 text-3xl font-extrabold text-slate-900">
              Explore Courses
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Choose a path and keep building your AI skills with interactive
              chapters.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1 flex items-center gap-2.5 rounded-2xl border border-slate-200 bg-slate-50/50 px-4 py-3 focus-within:border-emerald-500 focus-within:bg-white transition">
              <Search className="h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search courses by title or description"
                className="w-full text-sm bg-transparent outline-none text-slate-900"
              />
            </div>

            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 outline-none focus:border-emerald-500 cursor-pointer"
            >
              <option value="all">all</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>
        </div>

        {/* Courses Grid */}
        <div className="grid sm:grid-cols-2 gap-5">
          {filtered.map((course) => {
            const prog = courseProgress[course.slug];
            const isEnrolled = Boolean(prog?.enrolled);
            const pct = prog
              ? Math.round(
                  (prog.completedChapterIds.length / course.chapters.length) *
                    100
                )
              : 0;
            const locked = !course.isFree && profile.planTier === "free";

            return (
              <div
                key={course.slug}
                className="card-surface rounded-3xl p-5 flex flex-col justify-between"
              >
                <div>
                  <CourseIllustration type={course.illustrationType} />
                  <div className="mt-4 flex items-center justify-between gap-2">
                    <h2 className="font-extrabold text-lg text-slate-900 leading-snug">
                      {course.title}
                    </h2>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold shrink-0 ${
                        course.difficulty === "Beginner"
                          ? "bg-indigo-50 text-indigo-700"
                          : course.difficulty === "Intermediate"
                          ? "bg-amber-50 text-amber-700"
                          : "bg-purple-50 text-purple-700"
                      }`}
                    >
                      {course.difficulty}
                    </span>
                  </div>

                  <p className="mt-2 text-xs text-slate-500 leading-relaxed">
                    {course.description}
                  </p>
                </div>

                <div className="mt-5 space-y-3">
                  {isEnrolled ? (
                    <div>
                      <div className="flex justify-between text-[11px] font-semibold text-slate-500 mb-1">
                        <span>Progress</span>
                        <span>{pct}%</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#1fd655] transition-all"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
                      {locked ? (
                        <>
                          <Lock className="h-3.5 w-3.5 text-amber-500" />
                          <span>Pro course</span>
                        </>
                      ) : (
                        <>
                          <BookOpen className="h-3.5 w-3.5" />
                          <span>Not started yet</span>
                        </>
                      )}
                    </div>
                  )}

                  <Link
                    href={`/dashboard/courses/${course.slug}`}
                    className={`w-full flex items-center justify-center gap-2 rounded-2xl py-3 text-sm font-bold transition ${
                      isEnrolled
                        ? "bg-indigo-50 hover:bg-indigo-100 text-indigo-700"
                        : "bg-[#1fd655] hover:bg-[#19be4a] text-white shadow-sm"
                    }`}
                  >
                    {isEnrolled ? "Continue" : "Start"}{" "}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right Sidebar Widgets */}
      <div className="lg:col-span-4 space-y-5">
        {/* Weekly Streak */}
        <div className="card-surface rounded-3xl p-5">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="font-extrabold text-slate-900">Weekly Streak</h3>
              <p className="mt-1 text-xs text-slate-500">
                Active days are based on your saved course progress.
              </p>
            </div>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 shrink-0">
              <Zap className="h-4 w-4 fill-emerald-500" />
            </div>
          </div>

          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-indigo-600">
              {activeDaysCount}
            </span>
            <span className="text-xs font-medium text-slate-500">
              active days this week
            </span>
          </div>

          <div className="mt-4 grid grid-cols-7 gap-1.5">
            {WEEK_DAYS.map((day, idx) => {
              const done = profile.weeklyActivity[idx];
              return (
                <div key={idx} className="flex flex-col items-center gap-1">
                  <div
                    className={`flex h-8 w-8 items-center justify-center rounded-full ${
                      done
                        ? "bg-emerald-500 text-white"
                        : "bg-slate-100 text-slate-400"
                    }`}
                  >
                    <Zap className="h-3.5 w-3.5" />
                  </div>
                  <span className="text-[11px] font-bold text-slate-600">
                    {day}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Keep Going Pet Card */}
        <div className="card-surface rounded-3xl p-5 space-y-4">
          <div>
            <h3 className="font-extrabold text-slate-900">Keep Going</h3>
            <p className="mt-1 text-xs text-slate-500">
              Pick up where you left off and keep your learning momentum moving.
            </p>
          </div>

          <div className="rounded-2xl bg-gradient-to-br from-purple-50 via-emerald-50 to-white border border-slate-100 p-6 flex items-center justify-center">
            <PetAvatar petId={profile.petId} size={120} animate />
          </div>

          <Link
            href="/dashboard/progress"
            className="w-full flex items-center justify-center gap-2 rounded-2xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold py-3 transition"
          >
            Go to Progress <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
