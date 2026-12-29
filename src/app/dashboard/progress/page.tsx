"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Zap } from "lucide-react";
import { useSkillPet } from "@/lib/store/SkillPetContext";
import { COURSES } from "@/lib/data/courses";

const WEEK_DAYS = ["S", "M", "T", "W", "T", "F", "S"];

export default function ProgressPage() {
  const { profile, courseProgress } = useSkillPet();

  const activeDaysCount = profile.weeklyActivity.filter(Boolean).length;
  const enrolledCourses = COURSES.filter(
    (c) => courseProgress[c.slug]?.enrolled
  );

  return (
    <div className="space-y-6">
      <div className="card-surface rounded-3xl p-6 sm:p-8">
        <div className="text-[11px] font-bold tracking-widest text-slate-400 uppercase">
          Progress
        </div>
        <h1 className="mt-1 text-3xl font-extrabold text-slate-900">
          {profile.name} learning progress
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          This page reflects your saved course progress and weekly learning
          activity.
        </p>
      </div>

      <div className="grid md:grid-cols-12 gap-6">
        {/* Active days this week */}
        <div className="md:col-span-7 card-surface rounded-3xl p-6">
          <h2 className="font-extrabold text-slate-900">
            Active days this week
          </h2>
          <div className="mt-3 text-4xl font-extrabold text-indigo-600">
            {activeDaysCount}
          </div>

          <div className="mt-5 grid grid-cols-7 gap-2">
            {WEEK_DAYS.map((day, idx) => {
              const done = profile.weeklyActivity[idx];
              return (
                <div key={idx} className="flex flex-col items-center gap-1.5">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-full ${
                      done
                        ? "bg-emerald-500 text-white"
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

        {/* Tracked courses */}
        <div className="md:col-span-5 card-surface rounded-3xl p-6 flex flex-col justify-between">
          <div>
            <h2 className="font-extrabold text-slate-900">Tracked courses</h2>
            <div className="mt-3 text-4xl font-extrabold text-slate-900">
              {enrolledCourses.length}
            </div>
            <p className="mt-2 text-xs text-slate-500 leading-relaxed">
              Courses appear here after you start them from the Explore Courses
              page.
            </p>
          </div>
          <Link
            href="/dashboard/courses"
            className="mt-5 inline-flex w-fit items-center rounded-2xl bg-[#1fd655] hover:bg-[#19be4a] text-white text-xs font-bold px-5 py-3 transition"
          >
            Browse Courses
          </Link>
        </div>
      </div>

      {/* Enrolled Courses List */}
      <div className="card-surface rounded-3xl p-6 sm:p-8 space-y-5">
        <div>
          <div className="text-[11px] font-bold tracking-widest text-slate-400 uppercase">
            Enrolled Courses
          </div>
          <h2 className="mt-1 text-xl font-extrabold text-slate-900">
            Keep going where you left off
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Every enrolled course appears here with its saved progress.
          </p>
        </div>

        {enrolledCourses.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-200 p-8 text-center">
            <p className="text-sm font-medium text-slate-500">
              You haven&apos;t enrolled in any courses yet.
            </p>
            <Link
              href="/dashboard/courses"
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 hover:underline"
            >
              Explore Courses <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {enrolledCourses.map((course) => {
              const prog = courseProgress[course.slug];
              const doneCount = prog?.completedChapterIds.length ?? 0;
              const pct = Math.round((doneCount / course.chapters.length) * 100);
              return (
                <div
                  key={course.slug}
                  className="rounded-2xl border border-slate-200/80 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-extrabold text-slate-900">
                        {course.title}
                      </h3>
                      <span className="rounded-full bg-indigo-50 text-indigo-700 px-2.5 py-0.5 text-[11px] font-bold">
                        {course.difficulty}
                      </span>
                    </div>
                    <div className="mt-2 flex items-center gap-3">
                      <div className="h-2 flex-1 max-w-xs rounded-full bg-slate-100 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#1fd655]"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="text-xs font-bold text-slate-600">
                        {pct}% ({doneCount}/{course.chapters.length} chapters)
                      </span>
                    </div>
                  </div>
                  <Link
                    href={`/dashboard/courses/${course.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-bold px-4 py-2.5 transition shrink-0"
                  >
                    Continue <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
