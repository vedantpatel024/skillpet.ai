"use client";

import React, { useMemo } from "react";
import { Gem, Heart, Trophy } from "lucide-react";
import { useSkillPet } from "@/lib/store/SkillPetContext";
import { INITIAL_LEADERBOARD } from "@/lib/data/courses";
import { LeaderboardEntry } from "@/types/skillpet";
import { PetAvatar } from "@/components/PetAvatar";

export default function AchievementsPage() {
  const { profile } = useSkillPet();

  const leaderboard = useMemo(() => {
    const entries: LeaderboardEntry[] = [...INITIAL_LEADERBOARD];
    if (profile.showOnLeaderboard) {
      entries.push({
        id: profile.id,
        name: `You (${profile.name})`,
        subtitle: "Your current position",
        petId: profile.petId,
        gems: profile.gems,
        hearts: profile.hearts,
        isCurrentUser: true,
      });
    }
    return entries.sort((a, b) => b.gems - a.gems);
  }, [profile]);

  const userRank =
    leaderboard.findIndex((e) => e.isCurrentUser) + 1 || leaderboard.length;

  return (
    <div className="space-y-6">
      {/* 4 Summary Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card-surface rounded-3xl p-5">
          <div className="text-3xl font-extrabold text-slate-900">
            {profile.streakDays} days
          </div>
          <div className="mt-1 text-xs font-medium text-slate-500">
            Keep it up! You&apos;re on fire!
          </div>
        </div>

        <div className="card-surface rounded-3xl p-5">
          <div className="text-3xl font-extrabold text-emerald-600">
            {profile.gems} gems
          </div>
          <div className="mt-1 text-xs font-medium text-slate-500">
            Keep learning, earn more!
          </div>
        </div>

        <div className="card-surface rounded-3xl p-5">
          <div className="text-3xl font-extrabold text-emerald-600">
            {profile.hearts} hearts
          </div>
          <div className="mt-1 text-xs font-medium text-slate-500">
            Use hearts to keep going!
          </div>
        </div>

        <div className="card-surface rounded-3xl p-5">
          <div className="text-3xl font-extrabold text-slate-900">
            #{userRank}
          </div>
          <div className="mt-1 text-xs font-medium text-slate-500">
            Among {leaderboard.length} learners
          </div>
        </div>
      </div>

      {/* Top 10 Leaderboard */}
      <div className="card-surface rounded-3xl p-6 sm:p-8 space-y-5">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-100 text-amber-600">
              <Trophy className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold text-slate-900">
                Top 10 Leaderboard
              </h1>
              <p className="text-xs text-slate-500">
                Ranked by gems earned across all learners
              </p>
            </div>
          </div>
          <span className="text-xs font-medium text-slate-400">
            Updated today
          </span>
        </div>

        <div className="rounded-2xl border border-slate-200/80 overflow-hidden">
          <div className="grid grid-cols-12 bg-slate-50/80 px-5 py-3 text-xs font-bold text-slate-500 border-b border-slate-200/70">
            <div className="col-span-2 sm:col-span-1">Rank</div>
            <div className="col-span-6 sm:col-span-7">User</div>
            <div className="col-span-2 text-right">Gems</div>
            <div className="col-span-2 text-right">Hearts</div>
          </div>

          <div className="divide-y divide-slate-100">
            {leaderboard.map((entry, idx) => {
              const rank = idx + 1;
              return (
                <div
                  key={entry.id}
                  className={`grid grid-cols-12 items-center px-5 py-4 transition ${
                    entry.isCurrentUser
                      ? "bg-emerald-50/70 border-l-4 border-l-emerald-500"
                      : "bg-white"
                  }`}
                >
                  <div className="col-span-2 sm:col-span-1">
                    <span
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-full text-xs font-extrabold ${
                        rank === 1
                          ? "bg-amber-300/70 text-amber-950"
                          : "bg-slate-200 text-slate-700"
                      }`}
                    >
                      {rank}
                    </span>
                  </div>

                  <div className="col-span-6 sm:col-span-7 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 shrink-0 overflow-hidden">
                      <PetAvatar petId={entry.petId} size={34} />
                    </div>
                    <div className="min-w-0">
                      <div
                        className={`text-sm font-extrabold truncate ${
                          entry.isCurrentUser
                            ? "text-emerald-700"
                            : "text-slate-900"
                        }`}
                      >
                        {entry.name}
                      </div>
                      <div className="text-xs text-slate-500 truncate">
                        {entry.subtitle}
                      </div>
                    </div>
                  </div>

                  <div className="col-span-2 flex items-center justify-end gap-1.5 text-sm font-extrabold text-slate-800">
                    <Gem className="h-3.5 w-3.5 text-sky-500 fill-sky-400" />
                    {entry.gems}
                  </div>

                  <div className="col-span-2 flex items-center justify-end gap-1.5 text-sm font-extrabold text-slate-800">
                    <Heart className="h-3.5 w-3.5 text-emerald-500 fill-emerald-500" />
                    {entry.hearts}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <p className="text-center text-xs font-semibold text-emerald-700">
          Climb the ranks and earn amazing rewards! 🚀
        </p>
      </div>
    </div>
  );
}
