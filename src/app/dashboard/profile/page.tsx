"use client";

import React, { useState } from "react";
import { Check, CheckCircle2, Mail } from "lucide-react";
import { useSkillPet } from "@/lib/store/SkillPetContext";
import { PETS, getPetById } from "@/lib/data/pets";
import { PetAvatar } from "@/components/PetAvatar";
import { PetId } from "@/types/skillpet";

export default function ProfilePage() {
  const { profile, updateSettings } = useSkillPet();
  const [selectedPet, setSelectedPet] = useState<PetId>(profile.petId);
  const [emailReminders, setEmailReminders] = useState(profile.emailReminders);
  const [showOnLeaderboard, setShowOnLeaderboard] = useState(
    profile.showOnLeaderboard
  );
  const [savedToast, setSavedToast] = useState(false);

  const initials = profile.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const activePet = getPetById(selectedPet);

  const handleSave = async () => {
    await updateSettings({
      petId: selectedPet,
      emailReminders,
      showOnLeaderboard,
    });
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2500);
  };

  return (
    <div className="space-y-6">
      {/* Header Card */}
      <div className="card-surface rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-[11px] font-bold tracking-widest text-slate-400 uppercase">
            Profile
          </div>
          <h1 className="mt-1 text-3xl font-extrabold text-slate-900">
            Account, companion, and app settings
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Review your synced profile details, switch your selected character,
            and manage the settings that shape how SkillPet works for you.
          </p>
        </div>

        <button
          type="button"
          onClick={handleSave}
          className="rounded-2xl bg-[#1fd655] hover:bg-[#19be4a] text-white font-bold px-6 py-3 text-sm shadow-sm transition shrink-0 cursor-pointer"
        >
          {savedToast ? "Saved!" : "Save Changes"}
        </button>
      </div>

      {/* Profile Details + Current Companion */}
      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 card-surface rounded-3xl p-6 space-y-5">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">
              Profile details
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Synced from your authenticated account and Supabase profile record.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 font-extrabold text-lg">
              {initials || "SP"}
            </div>
            <div>
              <div className="text-lg font-extrabold text-slate-900">
                {profile.name}
              </div>
              <div className="mt-1 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1 text-xs text-slate-600">
                  <Mail className="h-3.5 w-3.5" />
                  {profile.email}
                </span>
                {profile.emailVerified && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 text-emerald-700 px-2.5 py-1 text-xs font-bold">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Email verified
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-3 pt-2">
            <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4">
              <div className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                Account ID
              </div>
              <div className="mt-1 text-xs font-bold text-slate-800 break-all">
                {profile.id}
              </div>
            </div>
            <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4">
              <div className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                Last Sign-In Sync
              </div>
              <div className="mt-1 text-xs font-bold text-slate-800">
                {profile.lastSignInSync}
              </div>
            </div>
            <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4">
              <div className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                Leaderboard Status
              </div>
              <div className="mt-1 text-xs font-bold text-slate-800">
                {showOnLeaderboard ? "Visible" : "Hidden"}
              </div>
            </div>
            <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4">
              <div className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                Reminder Emails
              </div>
              <div className="mt-1 text-xs font-bold text-slate-800">
                {emailReminders ? "Enabled" : "Disabled"}
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 card-surface rounded-3xl p-6 flex flex-col justify-between">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">
              Current companion
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Your selected character appears across the dashboard and learning
              views.
            </p>
          </div>

          <div className="mt-4 relative rounded-2xl bg-gradient-to-br from-emerald-50 via-teal-50/60 to-white border border-emerald-100 p-6 flex flex-col items-center justify-center">
            <span className="absolute top-3 right-3 rounded-full bg-white px-2.5 py-1 text-[10px] font-bold tracking-wider text-emerald-700 border border-emerald-200">
              ACTIVE
            </span>
            <PetAvatar petId={selectedPet} size={136} animate />
            <div className="mt-2 font-extrabold text-slate-900">
              {activePet.name}
            </div>
            <div className="text-xs text-slate-500">
              Level {profile.petLevel} • {activePet.species}
            </div>
          </div>
        </div>
      </div>

      {/* App Toggles */}
      <div className="card-surface rounded-3xl p-6 space-y-4">
        <div className="flex items-center justify-between gap-4 rounded-2xl border border-slate-100 p-4">
          <div>
            <div className="font-bold text-sm text-slate-900">
              Email reminders
            </div>
            <div className="text-xs text-slate-500">
              Keep weekly email reminders on so SkillPet can nudge you back into
              a course.
            </div>
          </div>
          <button
            type="button"
            onClick={() => setEmailReminders((v) => !v)}
            className={`w-12 h-7 rounded-full transition p-1 cursor-pointer ${
              emailReminders ? "bg-slate-900" : "bg-slate-300"
            }`}
          >
            <div
              className={`h-5 w-5 rounded-full bg-white transition-transform ${
                emailReminders ? "translate-x-5" : "translate-x-0"
              }`}
            />
          </button>
        </div>

        <div className="flex items-center justify-between gap-4 rounded-2xl border border-slate-100 p-4">
          <div>
            <div className="font-bold text-sm text-slate-900">
              Show on leaderboard
            </div>
            <div className="text-xs text-slate-500">
              Let your progress appear in the Achievements leaderboard. Turning
              this off hides you from other learners.
            </div>
          </div>
          <button
            type="button"
            onClick={() => setShowOnLeaderboard((v) => !v)}
            className={`w-12 h-7 rounded-full transition p-1 cursor-pointer ${
              showOnLeaderboard ? "bg-slate-900" : "bg-slate-300"
            }`}
          >
            <div
              className={`h-5 w-5 rounded-full bg-white transition-transform ${
                showOnLeaderboard ? "translate-x-5" : "translate-x-0"
              }`}
            />
          </button>
        </div>
      </div>

      {/* Change Character */}
      <div className="card-surface rounded-3xl p-6 space-y-5">
        <div>
          <h2 className="text-lg font-extrabold text-slate-900">
            Change character
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Choose a different companion without leaving the dashboard.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {PETS.map((pet) => {
            const isSelected = selectedPet === pet.id;
            return (
              <button
                key={pet.id}
                type="button"
                onClick={() => setSelectedPet(pet.id)}
                className={`relative rounded-3xl bg-white p-5 flex flex-col items-center justify-center transition cursor-pointer ${
                  isSelected
                    ? "ring-2 ring-emerald-500 border border-emerald-400 shadow-md"
                    : "border border-slate-200 hover:border-emerald-300"
                }`}
              >
                {isSelected && (
                  <span className="absolute top-3 right-3 flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 text-white">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                )}
                <PetAvatar petId={pet.id} size={84} />
                <span className="mt-3 text-sm font-bold text-slate-900">
                  {pet.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
