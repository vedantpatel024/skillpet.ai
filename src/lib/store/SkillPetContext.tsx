"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { CourseProgressMap, PetId, UserProfile } from "@/types/skillpet";
import { createSupabaseBrowserClient, isSupabaseConfigured } from "@/lib/supabase/client";

const STORAGE_KEY = "skillpet_app_state_v1";

interface PersistedState {
  isAuthenticated: boolean;
  hasOnboarded: boolean;
  profile: UserProfile;
  courseProgress: CourseProgressMap;
}

const DEFAULT_PROFILE: UserProfile = {
  id: "1d3dd52d-ff1f-4685-b1fc-3958adc927f4",
  name: "Money Beast",
  email: "petlover@example.com",
  emailVerified: true,
  petId: "rexi",
  petLevel: 1,
  xp: 0,
  gems: 0,
  hearts: 3,
  streakDays: 0,
  weeklyActivity: [false, false, false, false, false, false, false],
  emailReminders: true,
  showOnLeaderboard: true,
  planTier: "free",
  lastSignInSync: new Date().toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }),
};

const DEFAULT_STATE: PersistedState = {
  isAuthenticated: false,
  hasOnboarded: false,
  profile: DEFAULT_PROFILE,
  courseProgress: {},
};

interface SkillPetContextValue extends PersistedState {
  isHydrated: boolean;
  supabaseEnabled: boolean;
  signIn: (email: string, name?: string) => Promise<void>;
  signOut: () => Promise<void>;
  selectPet: (petId: PetId) => Promise<void>;
  completeOnboarding: (petId: PetId) => Promise<void>;
  enrollCourse: (slug: string) => Promise<void>;
  completeChapter: (
    slug: string,
    chapterId: string,
    gemsEarned: number,
    xpEarned: number
  ) => Promise<void>;
  spendHeart: () => boolean;
  updateSettings: (updates: Partial<UserProfile>) => Promise<void>;
  setPlanTier: (tier: "free" | "monthly" | "yearly") => Promise<void>;
}

const SkillPetContext = createContext<SkillPetContextValue | null>(null);

export function SkillPetProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(DEFAULT_STATE);
  const [isHydrated, setIsHydrated] = useState(false);
  const supabaseEnabled = isSupabaseConfigured();

  // Hydrate from localStorage + optional Supabase session
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as PersistedState;
        setState(parsed);
      }
    } catch {
      // ignore storage errors
    } finally {
      setIsHydrated(true);
    }

    const supabase = createSupabaseBrowserClient();
    if (supabase) {
      supabase.auth.getUser().then(({ data }) => {
        if (data.user) {
          setState((prev) => ({
            ...prev,
            isAuthenticated: true,
            profile: {
              ...prev.profile,
              id: data.user!.id,
              email: data.user!.email || prev.profile.email,
              name:
                (data.user!.user_metadata?.full_name as string) ||
                data.user!.email?.split("@")[0] ||
                prev.profile.name,
            },
          }));
        }
      });
    }
  }, []);

  // Persist to localStorage
  useEffect(() => {
    if (!isHydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore
    }
  }, [state, isHydrated]);

  const syncProfileToSupabase = async (updatedProfile: UserProfile) => {
    const supabase = createSupabaseBrowserClient();
    if (!supabase) return;
    try {
      await supabase
        .from("profiles")
        .update({
          full_name: updatedProfile.name,
          pet_id: updatedProfile.petId,
          pet_level: updatedProfile.petLevel,
          xp: updatedProfile.xp,
          gems: updatedProfile.gems,
          hearts: updatedProfile.hearts,
          streak_days: updatedProfile.streakDays,
          weekly_activity: updatedProfile.weeklyActivity,
          email_reminders: updatedProfile.emailReminders,
          show_on_leaderboard: updatedProfile.showOnLeaderboard,
          plan_tier: updatedProfile.planTier,
        })
        .eq("id", updatedProfile.id);
    } catch (e) {
      console.warn("Supabase profile sync skipped:", e);
    }
  };

  const signIn = async (email: string, name?: string) => {
    const derivedName =
      name?.trim() ||
      email
        .split("@")[0]
        .replace(/[._-]+/g, " ")
        .replace(/\b\w/g, (c) => c.toUpperCase()) ||
      "Learner";

    setState((prev) => ({
      ...prev,
      isAuthenticated: true,
      profile: {
        ...prev.profile,
        email: email.trim() || prev.profile.email,
        name: derivedName,
        lastSignInSync: new Date().toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
          hour: "numeric",
          minute: "2-digit",
        }),
      },
    }));
  };

  const signOut = async () => {
    const supabase = createSupabaseBrowserClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    setState((prev) => ({
      ...prev,
      isAuthenticated: false,
    }));
  };

  const selectPet = async (petId: PetId) => {
    setState((prev) => {
      const updated = { ...prev.profile, petId };
      syncProfileToSupabase(updated);
      return { ...prev, profile: updated };
    });
  };

  const completeOnboarding = async (petId: PetId) => {
    setState((prev) => {
      const updated = { ...prev.profile, petId };
      syncProfileToSupabase(updated);
      return {
        ...prev,
        isAuthenticated: true,
        hasOnboarded: true,
        profile: updated,
      };
    });
  };

  const enrollCourse = async (slug: string) => {
    setState((prev) => {
      const existing = prev.courseProgress[slug];
      if (existing?.enrolled) return prev;
      return {
        ...prev,
        courseProgress: {
          ...prev.courseProgress,
          [slug]: {
            enrolled: true,
            completedChapterIds: existing?.completedChapterIds ?? [],
          },
        },
      };
    });
  };

  const completeChapter = async (
    slug: string,
    chapterId: string,
    gemsEarned: number,
    xpEarned: number
  ) => {
    setState((prev) => {
      const existing = prev.courseProgress[slug] ?? {
        enrolled: true,
        completedChapterIds: [],
      };
      const alreadyDone = existing.completedChapterIds.includes(chapterId);
      const completedChapterIds = alreadyDone
        ? existing.completedChapterIds
        : [...existing.completedChapterIds, chapterId];

      const todayIdx = new Date().getDay();
      const nextWeekly = [...prev.profile.weeklyActivity];
      const wasActiveToday = nextWeekly[todayIdx];
      nextWeekly[todayIdx] = true;

      const nextGems = alreadyDone
        ? prev.profile.gems
        : prev.profile.gems + gemsEarned;
      const nextXp = alreadyDone ? prev.profile.xp : prev.profile.xp + xpEarned;
      const nextLevel = Math.max(1, Math.floor(nextXp / 300) + 1);
      const nextStreak = wasActiveToday
        ? Math.max(1, prev.profile.streakDays)
        : prev.profile.streakDays + 1;

      const updatedProfile: UserProfile = {
        ...prev.profile,
        gems: nextGems,
        xp: nextXp,
        petLevel: nextLevel,
        streakDays: nextStreak,
        weeklyActivity: nextWeekly,
      };

      syncProfileToSupabase(updatedProfile);

      return {
        ...prev,
        profile: updatedProfile,
        courseProgress: {
          ...prev.courseProgress,
          [slug]: {
            enrolled: true,
            completedChapterIds,
          },
        },
      };
    });
  };

  const spendHeart = (): boolean => {
    if (state.profile.hearts <= 0) return false;
    setState((prev) => {
      const updated = {
        ...prev.profile,
        hearts: Math.max(0, prev.profile.hearts - 1),
      };
      syncProfileToSupabase(updated);
      return { ...prev, profile: updated };
    });
    return true;
  };

  const updateSettings = async (updates: Partial<UserProfile>) => {
    setState((prev) => {
      const updated = { ...prev.profile, ...updates };
      syncProfileToSupabase(updated);
      return { ...prev, profile: updated };
    });
  };

  const setPlanTier = async (tier: "free" | "monthly" | "yearly") => {
    await updateSettings({ planTier: tier });
  };

  return (
    <SkillPetContext.Provider
      value={{
        ...state,
        isHydrated,
        supabaseEnabled,
        signIn,
        signOut,
        selectPet,
        completeOnboarding,
        enrollCourse,
        completeChapter,
        spendHeart,
        updateSettings,
        setPlanTier,
      }}
    >
      {children}
    </SkillPetContext.Provider>
  );
}

export function useSkillPet() {
  const ctx = useContext(SkillPetContext);
  if (!ctx) {
    throw new Error("useSkillPet must be used inside SkillPetProvider");
  }
  return ctx;
}
