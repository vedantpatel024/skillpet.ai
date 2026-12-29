import type { Metadata } from "next";
import "./globals.css";
import { SkillPetProvider } from "@/lib/store/SkillPetContext";

export const metadata: Metadata = {
  title: "SkillPet AI — Master Tech Skills. Evolve Your AI Companion.",
  description:
    "Adopt a customizable AI pet that journeys with you. Maintain streaks, earn gems, and complete hands-on interactive courses on coding, AI, math, and design.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased text-slate-900">
        <SkillPetProvider>{children}</SkillPetProvider>
      </body>
    </html>
  );
}
