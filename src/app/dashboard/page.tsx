"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Sparkles, Zap } from "lucide-react";
import { useSkillPet } from "@/lib/store/SkillPetContext";
import { PetAvatar } from "@/components/PetAvatar";
import { COURSES } from "@/lib/data/courses";
import { CourseIllustration } from "@/components/CourseIllustration";

const WEEK_DAYS = ["S", "M", "T", "W", "T", "F", "S"];

export default function DashboardHomePage() {
  const { profile, courseProgress } = useSkillPet();

  const activeDaysCount = profile.weeklyActivity.filter(Boolean).length;
  const enrolledCourses = COURSES.filter(
    (c) => courseProgress[c.slug]?.enrolled
  );
  const activeCourse = enrolledCourses[0];

  return (
    <div className="space-y-8">
      {/* Greeting + Pet Hero */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500">
            Good Morning, <strong className="text-slate-800">{profile.name}</strong>
          </p>
          <h1 className="mt-1 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Let&apos;s learn something amazing today.
          </h1>
        </div>
        <div className="shrink-0">
          <PetAvatar petId={profile.petId} size={112} animate />
        </div>
      </div>

      {/* Daily Streak + Continue Learning Grid */}
      <div className="grid lg:grid-cols-12 gap-6">
        {/* Daily Streak Card */}
        <div className="lg:col-span-6 card-surface rounded-3xl p-6 flex flex-col justify-between">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-lg font-extrabold text-slate-900">
                Daily Streak
              </h2>
              <p className="mt-1 text-xs text-slate-500 leading-relaxed max-w-xs">
                A day counts toward your streak after you make progress in a
                course.
              </p>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 shrink-0">
              <Zap className="h-5 w-5 fill-emerald-500" />
            </div>
          </div>

          <div className="mt-5 flex items-baseline gap-2">
            <span className="text-4xl font-extrabold text-emerald-500">
              {activeDaysCount}
            </span>
            <span className="text-sm font-medium text-slate-500">
              days completed this week
            </span>
          </div>

          <div className="mt-6 grid grid-cols-7 gap-2">
            {WEEK_DAYS.map((day, idx) => {
              const done = profile.weeklyActivity[idx];
              return (
                <div key={idx} className="flex flex-col items-center gap-1.5">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-full transition ${
                      done
                        ? "bg-emerald-500 text-white shadow-sm"
                        : "bg-slate-100 text-slate-400"
                    }`}
                  >
                    <Zap className="h-4 w-4" />
                  </div>
                  <span className="text-xs font-bold text-slate-700">{day}</span>
                  <span className="text-[10px] text-slate-400">
                    {done ? "Done" : "Idle"}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Continue Learning Card */}
        <div className="lg:col-span-6 card-surface rounded-3xl p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-extrabold text-slate-900">
              Continue Learning
            </h2>
            {activeCourse && (
              <Link
                href="/dashboard/courses"
                className="text-xs font-bold text-emerald-600 hover:underline"
              >
                See all
              </Link>
            )}
          </div>

          {activeCourse ? (
            <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4 flex flex-col sm:flex-row items-center gap-4">
              <div className="w-full sm:w-40 shrink-0">
                <CourseIllustration
                  type={activeCourse.illustrationType}
                  className="!h-28"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-extrabold text-slate-900 text-base">
                  {activeCourse.title}
                </h3>
                <div className="text-xs text-slate-500 mt-0.5">
                  {activeCourse.difficulty} • {activeCourse.durationMinutes} min
                </div>
                <p className="mt-2 text-xs text-slate-600 line-clamp-2">
                  {activeCourse.description}
                </p>
                <Link
                  href={`/dashboard/courses/${activeCourse.slug}`}
                  className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-emerald-100 hover:bg-emerald-200 text-emerald-800 text-xs font-bold px-3.5 py-2 transition"
                >
                  Explore Course <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-6 flex-1 flex flex-col justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600 mb-3">
                <BookOpen className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-extrabold text-slate-900 text-lg">
                  Start learning your first course
                </h3>
                <p className="mt-1 text-xs text-slate-500 leading-relaxed">
                  Enroll in an AI course to unlock guided chapters, track
                  progress, and keep your learning streak moving.
                </p>
              </div>
              <Link
                href="/dashboard/courses"
                className="mt-4 inline-flex w-fit items-center gap-2 rounded-xl bg-[#1fd655] hover:bg-[#19be4a] text-white text-xs font-bold px-4 py-2.5 shadow-sm transition"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Explore All AI Courses
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Recommended For You */}
      <div className="card-surface rounded-3xl p-6 space-y-5">
        <div>
          <h2 className="text-lg font-extrabold text-slate-900">
            Recommended For You
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Short, practical AI courses chosen to keep your momentum up.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {COURSES.slice(0, 2).map((course) => {
            const prog = courseProgress[course.slug];
            const pct = prog
              ? Math.round(
                  (prog.completedChapterIds.length / course.chapters.length) *
                    100
                )
              : 0;

            return (
              <Link
                key={course.slug}
                href={`/dashboard/courses/${course.slug}`}
                className="rounded-2xl border border-slate-200/80 hover:border-emerald-300 bg-white p-4 flex flex-col justify-between transition group"
              >
                <CourseIllustration type={course.illustrationType} />
                <div className="mt-4">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-extrabold text-slate-900 group-hover:text-emerald-700 transition">
                      {course.title}
                    </h3>
                    <span className="rounded-full bg-indigo-50 text-indigo-700 text-[11px] font-bold px-2.5 py-0.5">
                      {course.difficulty}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-slate-500 line-clamp-2">
                    {course.description}
                  </p>
                  <div className="mt-4 flex items-center justify-between text-xs font-bold text-emerald-600">
                    <span>{prog?.enrolled ? `${pct}% complete` : "Free course"}</span>
                    <span className="inline-flex items-center gap-1">
                      Open <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
