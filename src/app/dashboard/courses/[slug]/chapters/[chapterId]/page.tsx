"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Gem,
  Heart,
  Lightbulb,
  MessageSquareQuote,
  Sparkles,
  XCircle,
} from "lucide-react";
import { getCourseBySlug } from "@/lib/data/courses";
import { useSkillPet } from "@/lib/store/SkillPetContext";
import { PetAvatar } from "@/components/PetAvatar";
import { getPetById } from "@/lib/data/pets";

export default function ChapterPlayerPage() {
  const params = useParams<{ slug: string; chapterId: string }>();
  const router = useRouter();
  const { profile, completeChapter, spendHeart } = useSkillPet();

  const course = getCourseBySlug(params.slug);
  const chapter = course?.chapters.find((c) => c.id === params.chapterId);

  const [stepIdx, setStepIdx] = useState(0);
  const [selectedMcq, setSelectedMcq] = useState<number | null>(null);
  const [selectedBlank, setSelectedBlank] = useState<string>("");
  const [checked, setChecked] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [hintText, setHintText] = useState<string | null>(null);
  const [loadingHint, setLoadingHint] = useState(false);
  const [finished, setFinished] = useState(false);

  if (!course || !chapter) {
    return (
      <div className="card-surface rounded-3xl p-8 text-center">
        <p className="font-bold">Chapter not found.</p>
        <Link
          href="/dashboard/courses"
          className="mt-3 inline-block text-sm font-bold text-emerald-600"
        >
          Back to Courses
        </Link>
      </div>
    );
  }

  const pet = getPetById(profile.petId);
  const step = chapter.steps[stepIdx];
  const progressPct = finished
    ? 100
    : Math.round((stepIdx / chapter.steps.length) * 100);

  const resetStepState = () => {
    setSelectedMcq(null);
    setSelectedBlank("");
    setChecked(false);
    setIsCorrect(null);
    setHintText(null);
  };

  const handleSelectMcq = (idx: number) => {
    setSelectedMcq(idx);
    setChecked(true);
    setIsCorrect(idx === step.correctOptionIndex);
  };

  const handleCheckBlank = () => {
    if (!selectedBlank) return;
    setChecked(true);
    setIsCorrect(selectedBlank === step.correctChoice);
  };

  const handleUseHeart = async () => {
    if (loadingHint || hintText) return;
    if (profile.hearts <= 0) {
      setHintText("No hearts left! Review the topic notes carefully.");
      return;
    }
    spendHeart();
    setLoadingHint(true);
    try {
      const res = await fetch("/api/ai/hint", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: `${step.title}: ${step.prompt || step.sentenceBefore || ""}`,
          petName: pet.name,
          fallbackHint: step.hint,
        }),
      });
      const data = (await res.json()) as { hint: string };
      setHintText(data.hint);
    } catch {
      setHintText(step.hint);
    } finally {
      setLoadingHint(false);
    }
  };

  const canContinue =
    step.type === "topic" || (checked && isCorrect === true);

  const handleContinue = async () => {
    if (stepIdx + 1 < chapter.steps.length) {
      setStepIdx((i) => i + 1);
      resetStepState();
    } else {
      await completeChapter(
        course.slug,
        chapter.id,
        chapter.gemsReward,
        chapter.xpReward
      );
      setFinished(true);
    }
  };

  if (finished) {
    return (
      <div className="max-w-3xl mx-auto">
        <div className="card-surface rounded-[2rem] p-8 sm:p-12 text-center space-y-6">
          <div className="flex justify-center">
            <PetAvatar petId={profile.petId} size={136} animate />
          </div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 text-emerald-800 px-4 py-1.5 text-xs font-bold">
            <Sparkles className="h-4 w-4" />
            CHAPTER COMPLETED!
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900">
            {chapter.title} Complete!
          </h1>
          <p className="text-sm text-slate-600 max-w-md mx-auto">
            {pet.name} is thrilled! You earned{" "}
            <strong>+{chapter.gemsReward} Gems</strong> and{" "}
            <strong>+{chapter.xpReward} XP</strong> toward your daily streak.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => router.push(`/dashboard/courses/${course.slug}`)}
              className="rounded-2xl bg-[#1fd655] hover:bg-[#19be4a] text-white font-bold px-8 py-3.5 shadow-md transition cursor-pointer"
            >
              Back to Course Chapters
            </button>
            <Link
              href="/dashboard"
              className="rounded-2xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 font-bold px-6 py-3.5 transition"
            >
              Dashboard Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="card-surface rounded-[2rem] p-6 sm:p-8 space-y-8">
        {/* Top Progress Header */}
        <div className="flex items-center gap-4">
          <Link
            href={`/dashboard/courses/${course.slug}`}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-600 hover:text-slate-900 shrink-0"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>

          <div className="shrink-0">
            <div className="text-[11px] font-bold text-slate-400">
              Chapter {chapter.order}
            </div>
            <div className="text-sm font-extrabold text-slate-900">
              {chapter.title}
            </div>
          </div>

          <div className="flex-1 flex items-center gap-3 px-2">
            <div className="h-2.5 flex-1 rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full rounded-full bg-[#1fd655] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <span className="text-xs font-bold text-slate-600 w-9 text-right">
              {progressPct}%
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-2 shrink-0">
            <span className="flex items-center gap-1.5 rounded-full border border-slate-200 px-3 py-1.5 text-xs font-bold">
              <Gem className="h-3.5 w-3.5 text-sky-500 fill-sky-400" />
              {profile.gems}
            </span>
            <span className="flex items-center gap-1.5 rounded-full border border-slate-200 px-3 py-1.5 text-xs font-bold">
              <Heart className="h-3.5 w-3.5 text-rose-500 fill-rose-500" />
              {profile.hearts}
            </span>
          </div>
        </div>

        {/* Main Step Card */}
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-xs space-y-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
              <MessageSquareQuote className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[10px] font-bold tracking-widest text-slate-400 uppercase">
                {step.badge || "TOPIC"}
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                {step.title}
              </h2>
            </div>
          </div>

          {/* Step Type: TOPIC */}
          {step.type === "topic" && (
            <div className="space-y-4 text-sm text-slate-700 leading-relaxed">
              {step.prompt && <p>{step.prompt}</p>}
              {step.bullets && (
                <ul className="space-y-2.5 pl-2">
                  {step.bullets.map((b) => (
                    <li key={b} className="flex items-center gap-2.5 font-semibold text-slate-900">
                      <span className="h-1.5 w-1.5 rounded-full bg-slate-900" />
                      {b}
                    </li>
                  ))}
                </ul>
              )}
              {step.footerNote && (
                <p className="pt-2 text-slate-600">{step.footerNote}</p>
              )}
            </div>
          )}

          {/* Step Type: MCQ */}
          {step.type === "mcq" && (
            <div className="space-y-4">
              <p className="text-base font-medium text-slate-800">
                {step.prompt}
              </p>
              <div className="space-y-3">
                {step.options?.map((option, idx) => {
                  const isPicked = selectedMcq === idx;
                  const isRight = idx === step.correctOptionIndex;
                  let style =
                    "border-slate-200 bg-white hover:border-emerald-300";
                  if (checked && isPicked && isRight) {
                    style =
                      "border-emerald-500 bg-emerald-50/70 text-emerald-950";
                  } else if (checked && isPicked && !isRight) {
                    style = "border-rose-400 bg-rose-50/70 text-rose-950";
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleSelectMcq(idx)}
                      className={`w-full text-left rounded-2xl border px-4 py-4 flex items-center gap-3.5 text-sm font-medium transition cursor-pointer ${style}`}
                    >
                      <span
                        className={`flex h-5 w-5 items-center justify-center rounded-full border shrink-0 ${
                          isPicked
                            ? isRight
                              ? "border-emerald-600 bg-emerald-600"
                              : "border-rose-500 bg-rose-500"
                            : "border-slate-300"
                        }`}
                      >
                        {isPicked && (
                          <span className="h-2 w-2 rounded-full bg-white" />
                        )}
                      </span>
                      <span>{option}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step Type: FILL BLANK */}
          {step.type === "fill_blank" && (
            <div className="space-y-5">
              <p className="text-base text-slate-800 leading-relaxed">
                {step.sentenceBefore}{" "}
                <span className="inline-block min-w-20 border-b-2 border-slate-900 px-2 text-center font-bold text-emerald-700">
                  {selectedBlank || "_____"}
                </span>{" "}
                {step.sentenceAfter}
              </p>

              <div className="flex flex-col sm:flex-row gap-3">
                <select
                  value={selectedBlank}
                  onChange={(e) => {
                    setSelectedBlank(e.target.value);
                    setChecked(false);
                    setIsCorrect(null);
                  }}
                  className="flex-1 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-800 outline-none focus:border-emerald-500 cursor-pointer"
                >
                  <option value="">Choose the correct word</option>
                  {step.blankChoices?.map((choice) => (
                    <option key={choice} value={choice}>
                      {choice}
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  onClick={handleCheckBlank}
                  disabled={!selectedBlank}
                  className="rounded-2xl bg-indigo-50 hover:bg-indigo-100 disabled:opacity-50 text-indigo-700 font-bold text-sm px-5 py-3 transition cursor-pointer"
                >
                  Check Answer
                </button>
              </div>
            </div>
          )}
        </div>

        {/* AI Hint Banner (Use Heart) */}
        {hintText && (
          <div className="rounded-2xl bg-amber-50 border border-amber-200 px-4 py-3 text-xs text-amber-900 flex items-start gap-2.5">
            <Lightbulb className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold">{pet.name}&apos;s Hint: </span>
              {hintText}
            </div>
          </div>
        )}

        {/* Answer Feedback Banner */}
        {checked && isCorrect !== null && (
          <div
            className={`rounded-2xl border px-4 py-3.5 text-xs flex items-start gap-2.5 ${
              isCorrect
                ? "bg-emerald-50/80 border-emerald-200 text-emerald-900"
                : "bg-rose-50/80 border-rose-200 text-rose-900"
            }`}
          >
            {isCorrect ? (
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
            ) : (
              <XCircle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
            )}
            <div>
              <div className="font-bold">
                {isCorrect ? "Correct answer" : "Not quite — try again!"}
              </div>
              <div className="mt-0.5 opacity-90">
                {isCorrect
                  ? step.explanation
                  : "Pick another answer or use a Heart for a Gemini AI hint."}
              </div>
            </div>
          </div>
        )}

        {/* Bottom Action Bar */}
        <div className="flex items-center gap-4 pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={handleUseHeart}
            disabled={loadingHint}
            className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white hover:bg-slate-50 px-5 py-3.5 text-xs font-bold text-slate-700 transition cursor-pointer shrink-0"
          >
            <Lightbulb className="h-4 w-4 text-amber-500" />
            {loadingHint ? "Thinking..." : "Use Heart"}
          </button>

          <button
            type="button"
            onClick={handleContinue}
            disabled={!canContinue}
            className="flex-1 flex items-center justify-center gap-2 rounded-2xl bg-[#1fd655] hover:bg-[#19be4a] disabled:opacity-40 text-white font-bold py-3.5 transition shadow-md shadow-emerald-500/20 cursor-pointer"
          >
            Continue <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
