export type PetId =
  | "pip"
  | "kumo"
  | "rexi"
  | "uni"
  | "hedge"
  | "byte"
  | "milo"
  | "nimbus";

export interface PetCompanion {
  id: PetId;
  name: string;
  species: string;
  baseForm: string;
  evolvedForm: string;
  tagline: string;
  accentColor: string;
  bgTint: string;
}

export type LessonStepType = "topic" | "mcq" | "fill_blank";

export interface LessonStep {
  id: string;
  type: LessonStepType;
  badge?: string;
  title: string;
  prompt?: string;
  bullets?: string[];
  footerNote?: string;
  // For MCQ
  options?: string[];
  correctOptionIndex?: number;
  // For fill_blank
  sentenceBefore?: string;
  sentenceAfter?: string;
  blankChoices?: string[];
  correctChoice?: string;
  // Shared feedback
  explanation: string;
  hint: string;
}

export interface Chapter {
  id: string;
  order: number;
  title: string;
  description: string;
  icon: "pencil" | "chat" | "clipboard" | "sparkles" | "code";
  gemsReward: number;
  xpReward: number;
  steps: LessonStep[];
}

export interface Course {
  slug: string;
  title: string;
  description: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  durationMinutes: number;
  isFree: boolean;
  illustrationType: "prompt" | "ai" | "ml" | "data";
  chapters: Chapter[];
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  emailVerified: boolean;
  petId: PetId;
  petLevel: number;
  xp: number;
  gems: number;
  hearts: number;
  streakDays: number;
  weeklyActivity: boolean[]; // [Sun, Mon, Tue, Wed, Thu, Fri, Sat]
  emailReminders: boolean;
  showOnLeaderboard: boolean;
  planTier: "free" | "monthly" | "yearly";
  lastSignInSync: string;
}

export interface CourseProgressMap {
  [courseSlug: string]: {
    enrolled: boolean;
    completedChapterIds: string[];
  };
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  subtitle: string;
  petId: PetId;
  gems: number;
  hearts: number;
  isCurrentUser?: boolean;
}
