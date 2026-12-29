"use client";

import React from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Clock,
  Code2,
  MessageSquare,
  Pencil,
  Play,
  Sparkles,
} from "lucide-react";
import { getCourseBySlug } from "@/lib/data/courses";
import { useSkillPet } from "@/lib/store/SkillPetContext";
import { CourseIllustration } from "@/components/CourseIllustration";

export default function CourseDetailPage() {
  const params = useParams<{ slug: string }>();
  const router = useRouter();
  const { courseProgress, enrollCourse } = useSkillPet();

  const course = getCourseBySlug(params.slug);
  if (!course) {
    return (
      <div className="card-surface rounded-3xl p-8 text-center">
        <h1 className="text-xl font-bold">Course not found</h1>
        <Link
          href="/dashboard/courses"
          className="mt-4 inline-block text-sm font-bold text-emerald-600 hover:underline"
        >
          Back to Courses
        </Link>
      </div>
    );
  }

  const prog = courseProgress[course.slug];
  const isEnrolled = Boolean(prog?.enrolled);
  const completedIds = prog?.completedChapterIds ?? [];
  const overallPct = Math.round(
    (completedIds.length / course.chapters.length) * 100
  );

  const nextChapter =
    course.chapters.find((ch) => !completedIds.includes(ch.id)) ??
    course.chapters[0];

  const handleStartOrContinue = async () => {
    if (!isEnrolled) {
      await enrollCourse(course.slug);
    }
    router.push(`/dashboard/courses/${course.slug}/chapters/${nextChapter.id}`);
  };

  const renderChapterIcon = (icon: string) => {
    switch (icon) {
      case "pencil":
        return <Pencil className="h-5 w-5 text-amber-500" />;
      case "chat":
        return <MessageSquare className="h-5 w-5 text-slate-600" />;
      case "code":
        return <Code2 className="h-5 w-5 text-indigo-600" />;
      case "sparkles":
        return <Sparkles className="h-5 w-5 text-emerald-600" />;
      default:
        return <ClipboardList className="h-5 w-5 text-sky-600" />;
    }
  };

  return (
    <div className="space-y-6">
      <Link
        href="/dashboard"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 hover:underline"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to dashboard
      </Link>

      {/* Course Hero Card */}
      <div className="card-surface rounded-3xl p-6 sm:p-8 grid md:grid-cols-12 gap-6 items-center">
        <div className="md:col-span-7 space-y-4">
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-emerald-100 text-emerald-800 px-3 py-1 text-xs font-bold">
              {course.difficulty}
            </span>
            <span className="rounded-full bg-indigo-50 text-indigo-700 px-3 py-1 text-xs font-bold">
              {course.isFree ? "Free course" : "Pro course"}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            {course.title}
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed max-w-xl">
            {course.description}
          </p>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 text-emerald-800 px-3 py-1 text-xs font-semibold">
              <Clock className="h-3.5 w-3.5" />
              {course.durationMinutes} minutes
            </span>
            <span className="inline-flex items-center rounded-full bg-slate-100 text-slate-600 px-3 py-1 text-xs font-medium">
              Course slug: {course.slug}
            </span>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={handleStartOrContinue}
              className="inline-flex items-center gap-2 rounded-2xl bg-[#1fd655] hover:bg-[#19be4a] text-white font-bold px-6 py-3.5 shadow-md shadow-emerald-500/20 transition cursor-pointer"
            >
              {isEnrolled ? (
                <>
                  <Play className="h-4 w-4 fill-white" />
                  Continue Course
                  <ArrowRight className="h-4 w-4" />
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  Start Course (Enroll)
                </>
              )}
            </button>
          </div>
        </div>

        <div className="md:col-span-5">
          <CourseIllustration
            type={course.illustrationType}
            className="!h-52"
          />
        </div>
      </div>

      {/* Course Chapters Card */}
      <div className="card-surface rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-100">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">
              Course Chapters
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Track your progress chapter by chapter as you move through the
              course.
            </p>
          </div>

          <div className="w-full sm:w-72">
            <div className="flex items-center justify-between text-xs font-bold mb-1.5">
              <span className="text-slate-600">Overall Progress</span>
              <span className="text-emerald-600">{overallPct}%</span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full rounded-full bg-[#1fd655] transition-all"
                style={{ width: `${overallPct}%` }}
              />
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {course.chapters.map((chapter, idx) => {
            const isDone = completedIds.includes(chapter.id);
            const isFirst = idx === 0;
            return (
              <div
                key={chapter.id}
                className="rounded-2xl border border-slate-200/80 bg-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-emerald-300 transition"
              >
                <div className="flex items-start sm:items-center gap-4">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-full border-2 shrink-0 ${
                      isDone
                        ? "border-emerald-500 bg-emerald-50"
                        : isFirst
                        ? "border-sky-400 bg-sky-50/40"
                        : "border-slate-200 bg-slate-50"
                    }`}
                  >
                    {isDone ? (
                      <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                    ) : (
                      renderChapterIcon(chapter.icon)
                    )}
                  </div>
                  <div>
                    <h3 className="font-extrabold text-slate-900">
                      {chapter.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {chapter.description}
                    </p>
                  </div>
                </div>

                <Link
                  href={`/dashboard/courses/${course.slug}/chapters/${chapter.id}`}
                  onClick={() => {
                    if (!isEnrolled) enrollCourse(course.slug);
                  }}
                  className={`rounded-xl px-4 py-2 text-xs font-bold shrink-0 text-center transition ${
                    isDone
                      ? "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                      : "bg-indigo-50 text-indigo-700 hover:bg-indigo-100"
                  }`}
                >
                  {isDone
                    ? "Review Chapter"
                    : isFirst
                    ? "Start Chapter"
                    : "Open Chapter"}
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
