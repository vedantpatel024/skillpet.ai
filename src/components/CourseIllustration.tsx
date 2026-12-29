"use client";

import React from "react";

interface CourseIllustrationProps {
  type: "prompt" | "ai" | "ml" | "data";
  className?: string;
}

export function CourseIllustration({
  type,
  className = "",
}: CourseIllustrationProps) {
  if (type === "prompt") {
    return (
      <div
        className={`relative w-full h-44 rounded-2xl bg-gradient-to-br from-indigo-50 via-white to-emerald-50 border border-emerald-100/80 flex items-center justify-center overflow-hidden ${className}`}
      >
        <svg viewBox="0 0 260 150" className="w-56 h-36">
          {/* Prompt Box */}
          <rect x="48" y="48" width="164" height="54" rx="14" fill="#ffffff" stroke="#4f46e5" strokeWidth="3" />
          <text x="64" y="72" fill="#312e81" fontSize="15" fontWeight="700" fontFamily="sans-serif">
            Prompt
          </text>
          <rect x="64" y="80" width="90" height="8" rx="4" fill="#e0e7ff" />
          <rect x="176" y="72" width="24" height="20" rx="6" fill="#4f46e5" />
          <path d="M185 78 L191 82 L185 86" stroke="#ffffff" strokeWidth="2" fill="none" strokeLinecap="round" />
          {/* Cute Robot */}
          <rect x="34" y="18" width="44" height="32" rx="12" fill="#6366f1" />
          <rect x="42" y="25" width="28" height="16" rx="6" fill="#1e1b4b" />
          <circle cx="50" cy="33" r="2.5" fill="#a5f3fc" />
          <circle cx="62" cy="33" r="2.5" fill="#a5f3fc" />
          {/* Lightbulb */}
          <circle cx="145" cy="24" r="13" fill="#818cf8" />
          <rect x="140" y="36" width="10" height="6" rx="2" fill="#4f46e5" />
          {/* Code tag */}
          <rect x="38" y="108" width="42" height="24" rx="8" fill="#6366f1" />
          <text x="48" y="124" fill="#ffffff" fontSize="12" fontWeight="700">
            &lt;/&gt;
          </text>
          {/* Magnifier */}
          <circle cx="195" cy="112" r="15" fill="#e0e7ff" stroke="#4f46e5" strokeWidth="3" />
          <line x1="206" y1="123" x2="218" y2="135" stroke="#4f46e5" strokeWidth="4" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  if (type === "ai") {
    return (
      <div
        className={`relative w-full h-44 rounded-2xl bg-gradient-to-br from-emerald-50 via-white to-green-50 border border-emerald-100 flex items-center justify-center overflow-hidden ${className}`}
      >
        <svg viewBox="0 0 260 150" className="w-56 h-36">
          <rect x="112" y="34" width="84" height="58" rx="10" fill="#22c55e" />
          <rect x="120" y="42" width="68" height="42" rx="6" fill="#ffffff" />
          <text x="139" y="69" fill="#16a34a" fontSize="22" fontWeight="800" fontFamily="sans-serif">
            AI
          </text>
          {/* Cute Green Bot */}
          <rect x="52" y="54" width="48" height="44" rx="14" fill="#4ade80" />
          <rect x="60" y="62" width="32" height="18" rx="7" fill="#064e3b" />
          <circle cx="70" cy="71" r="2.5" fill="#86efac" />
          <circle cx="82" cy="71" r="2.5" fill="#86efac" />
          {/* Gear */}
          <circle cx="198" cy="108" r="14" fill="#16a34a" />
          <circle cx="198" cy="108" r="6" fill="#ffffff" />
          <rect x="54" y="108" width="54" height="18" rx="6" fill="#bbf7d0" />
        </svg>
      </div>
    );
  }

  if (type === "ml") {
    return (
      <div
        className={`relative w-full h-44 rounded-2xl bg-gradient-to-br from-amber-50 via-white to-sky-50 border border-amber-100 flex items-center justify-center overflow-hidden ${className}`}
      >
        <svg viewBox="0 0 260 150" className="w-56 h-36">
          <rect x="78" y="32" width="110" height="72" rx="12" fill="#0f172a" />
          <rect x="86" y="40" width="94" height="56" rx="8" fill="#ffffff" />
          <text x="95" y="64" fill="#0f172a" fontSize="12" fontWeight="700">
            Machine
          </text>
          <text x="95" y="80" fill="#f59e0b" fontSize="12" fontWeight="700">
            Learning
          </text>
          <circle cx="54" cy="56" r="18" fill="#fbbf24" />
          <circle cx="54" cy="56" r="7" fill="#ffffff" />
          <rect x="168" y="86" width="38" height="32" rx="8" fill="#38bdf8" />
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-44 rounded-2xl bg-gradient-to-br from-orange-50 via-white to-amber-50 border border-orange-100 flex items-center justify-center overflow-hidden ${className}`}
    >
      <svg viewBox="0 0 260 150" className="w-56 h-36">
        <rect x="72" y="28" width="120" height="80" rx="12" fill="#ea580c" />
        <rect x="80" y="36" width="104" height="64" rx="8" fill="#ffffff" />
        <rect x="94" y="72" width="14" height="20" rx="3" fill="#fb923c" />
        <rect x="114" y="58" width="14" height="34" rx="3" fill="#ea580c" />
        <rect x="134" y="48" width="14" height="44" rx="3" fill="#facc15" />
        <rect x="154" y="64" width="14" height="28" rx="3" fill="#22c55e" />
        <circle cx="52" cy="84" r="16" fill="#fdba74" />
      </svg>
    </div>
  );
}
