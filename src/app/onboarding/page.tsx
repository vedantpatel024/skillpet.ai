"use client";

import React, { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { PETS } from "@/lib/data/pets";
import { PetId } from "@/types/skillpet";
import { PetAvatar } from "@/components/PetAvatar";
import { useSkillPet } from "@/lib/store/SkillPetContext";

function OnboardingContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialPet = (searchParams.get("pet") as PetId) || "rexi";

  const [selectedPet, setSelectedPet] = useState<PetId>(initialPet);
  const { completeOnboarding } = useSkillPet();

  const handleContinue = async () => {
    await completeOnboarding(selectedPet);
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen bg-skillpet-dashboard flex flex-col px-6 py-8">
      {/* Top Bar */}
      <div className="mx-auto max-w-5xl w-full flex items-center justify-between">
        <button
          type="button"
          onClick={() => router.back()}
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-slate-900 shadow-sm cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>

        {/* Step Indicator */}
        <div className="flex flex-col items-center gap-1.5">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-8 rounded-full bg-emerald-500" />
            <span className="h-1.5 w-8 rounded-full bg-slate-200" />
            <span className="h-1.5 w-8 rounded-full bg-slate-200" />
          </div>
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-8 rounded-full bg-emerald-500" />
            <span className="h-1.5 w-8 rounded-full bg-slate-200" />
          </div>
        </div>

        <div className="w-10" />
      </div>

      {/* Center Content */}
      <div className="mx-auto max-w-4xl w-full flex-1 flex flex-col items-center justify-center py-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 text-center">
          Choose your study buddy
        </h1>
        <p className="mt-2 text-slate-500 text-center flex items-center gap-1.5">
          Your buddy will cheer you on and grow with you!
          <Sparkles className="h-4 w-4 text-purple-500" />
        </p>

        {/* 4x2 Pet Grid */}
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-5 w-full">
          {PETS.map((pet) => {
            const isSelected = selectedPet === pet.id;
            return (
              <button
                key={pet.id}
                type="button"
                onClick={() => setSelectedPet(pet.id)}
                className={`rounded-3xl bg-white p-6 flex flex-col items-center justify-center transition cursor-pointer ${
                  isSelected
                    ? "ring-2 ring-emerald-500 border border-emerald-400 shadow-lg shadow-emerald-500/10 -translate-y-0.5"
                    : "border border-slate-200/80 hover:border-emerald-300 shadow-sm"
                }`}
              >
                <PetAvatar petId={pet.id} size={96} animate={isSelected} />
                <span className="mt-4 text-base font-bold text-slate-900">
                  {pet.name}
                </span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleContinue}
          className="mt-10 inline-flex items-center justify-center gap-2 rounded-full bg-[#1fd655] hover:bg-[#19be4a] text-white font-bold px-14 py-4 shadow-lg shadow-emerald-500/20 transition cursor-pointer"
        >
          Continue <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

export default function OnboardingPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-skillpet-dashboard" />}>
      <OnboardingContent />
    </Suspense>
  );
}
