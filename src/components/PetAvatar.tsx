"use client";

import React from "react";
import { PetId } from "@/types/skillpet";

interface PetAvatarProps {
  petId: PetId;
  size?: number;
  className?: string;
  animate?: boolean;
}

export function PetAvatar({
  petId,
  size = 96,
  className = "",
  animate = false,
}: PetAvatarProps) {
  const animClass = animate ? "animate-float-slow" : "";

  return (
    <div
      className={`inline-flex items-center justify-center select-none ${animClass} ${className}`}
      style={{ width: size, height: size }}
      aria-label={`${petId} companion`}
    >
      {petId === "pip" && (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
          <defs>
            <radialGradient id="pipBody" cx="40%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#334155" />
              <stop offset="100%" stopColor="#0f172a" />
            </radialGradient>
          </defs>
          {/* Feet */}
          <ellipse cx="46" cy="106" rx="10" ry="5" fill="#f59e0b" />
          <ellipse cx="74" cy="106" rx="10" ry="5" fill="#f59e0b" />
          {/* Arms */}
          <ellipse cx="26" cy="70" rx="11" ry="7" transform="rotate(-25 26 70)" fill="#1e293b" />
          <ellipse cx="94" cy="64" rx="11" ry="7" transform="rotate(-35 94 64)" fill="#1e293b" />
          {/* Body */}
          <ellipse cx="60" cy="75" rx="28" ry="30" fill="url(#pipBody)" />
          <ellipse cx="60" cy="79" rx="18" ry="21" fill="#f8fafc" opacity="0.92" />
          {/* Head */}
          <circle cx="60" cy="46" r="24" fill="url(#pipBody)" />
          {/* Yellow Beanie */}
          <path d="M37 36 C37 16, 83 16, 83 36 Z" fill="#fbbf24" />
          <rect x="34" y="33" width="52" height="10" rx="5" fill="#f59e0b" />
          <circle cx="60" cy="18" r="5" fill="#fbbf24" />
          {/* Eyes & Beak */}
          <circle cx="51" cy="48" r="3.5" fill="#ffffff" />
          <circle cx="52" cy="48" r="2" fill="#0f172a" />
          <path d="M66 47 Q70 43 74 47" stroke="#ffffff" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <polygon points="56,53 64,53 60,59" fill="#fb923c" />
        </svg>
      )}

      {petId === "kumo" && (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
          <defs>
            <radialGradient id="kumoBody" cx="40%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#94a3b8" />
              <stop offset="100%" stopColor="#475569" />
            </radialGradient>
          </defs>
          {/* Ears */}
          <circle cx="38" cy="30" r="10" fill="#475569" />
          <circle cx="38" cy="30" r="5" fill="#cbd5e1" />
          <circle cx="82" cy="30" r="10" fill="#475569" />
          <circle cx="82" cy="30" r="5" fill="#cbd5e1" />
          {/* Feet */}
          <ellipse cx="45" cy="103" rx="10" ry="7" fill="#334155" />
          <ellipse cx="75" cy="103" rx="10" ry="7" fill="#334155" />
          {/* Arms */}
          <ellipse cx="28" cy="64" rx="11" ry="7" transform="rotate(-35 28 64)" fill="#64748b" />
          <ellipse cx="88" cy="76" rx="10" ry="7" transform="rotate(25 88 76)" fill="#64748b" />
          {/* Body */}
          <ellipse cx="60" cy="78" rx="26" ry="26" fill="url(#kumoBody)" />
          {/* Orange Bandana */}
          <path d="M40 60 Q60 72 80 60 L60 76 Z" fill="#f59e0b" />
          {/* Head */}
          <circle cx="60" cy="46" r="24" fill="url(#kumoBody)" />
          <ellipse cx="60" cy="52" rx="11" ry="8" fill="#cbd5e1" />
          <ellipse cx="60" cy="49" rx="4" ry="3" fill="#1e293b" />
          <circle cx="50" cy="42" r="3" fill="#0f172a" />
          <circle cx="70" cy="42" r="3" fill="#0f172a" />
          <circle cx="51" cy="41" r="1" fill="#ffffff" />
          <circle cx="71" cy="41" r="1" fill="#ffffff" />
        </svg>
      )}

      {petId === "rexi" && (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
          <defs>
            <radialGradient id="rexiBody" cx="40%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#86efac" />
              <stop offset="100%" stopColor="#22c55e" />
            </radialGradient>
          </defs>
          {/* Tail */}
          <path d="M35 88 Q16 88 22 72 Q28 76 38 78 Z" fill="#16a34a" />
          {/* Spikes */}
          <polygon points="44,24 49,16 54,23" fill="#eab308" />
          <polygon points="56,20 61,12 66,20" fill="#eab308" />
          {/* Feet */}
          <ellipse cx="46" cy="104" rx="10" ry="6" fill="#16a34a" />
          <ellipse cx="74" cy="104" rx="10" ry="6" fill="#16a34a" />
          {/* Body */}
          <ellipse cx="60" cy="78" rx="25" ry="26" fill="url(#rexiBody)" />
          <ellipse cx="60" cy="80" rx="16" ry="18" fill="#fef08a" />
          {/* Arms */}
          <ellipse cx="32" cy="72" rx="9" ry="6" transform="rotate(-25 32 72)" fill="#4ade80" />
          <ellipse cx="88" cy="72" rx="9" ry="6" transform="rotate(25 88 72)" fill="#4ade80" />
          {/* Head */}
          <circle cx="60" cy="46" r="25" fill="url(#rexiBody)" />
          <ellipse cx="60" cy="54" rx="16" ry="11" fill="#bbf7d0" />
          {/* Happy eyes & smile */}
          <circle cx="49" cy="41" r="3.5" fill="#0f172a" />
          <circle cx="71" cy="41" r="3.5" fill="#0f172a" />
          <circle cx="50" cy="40" r="1.2" fill="#ffffff" />
          <circle cx="72" cy="40" r="1.2" fill="#ffffff" />
          <path d="M51 54 Q60 63 69 54" stroke="#15803d" strokeWidth="2.5" fill="#ef4444" strokeLinecap="round" />
        </svg>
      )}

      {petId === "uni" && (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
          <defs>
            <radialGradient id="uniBody" cx="40%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#f3e8ff" />
            </radialGradient>
          </defs>
          {/* Horn */}
          <polygon points="55,26 65,26 60,8" fill="#fbbf24" />
          {/* Ears */}
          <polygon points="39,36 46,24 50,35" fill="#f9a8d4" />
          <polygon points="81,36 74,24 70,35" fill="#f9a8d4" />
          {/* Feet */}
          <ellipse cx="47" cy="103" rx="8" ry="6" fill="#f472b6" />
          <ellipse cx="73" cy="103" rx="8" ry="6" fill="#f472b6" />
          {/* Body */}
          <ellipse cx="60" cy="78" rx="23" ry="25" fill="url(#uniBody)" stroke="#e9d5ff" strokeWidth="1.5" />
          <ellipse cx="60" cy="80" rx="13" ry="15" fill="#fce7f3" />
          {/* Head */}
          <circle cx="60" cy="47" r="23" fill="url(#uniBody)" stroke="#e9d5ff" strokeWidth="1.5" />
          {/* Mane tuft */}
          <circle cx="52" cy="27" r="6" fill="#f472b6" />
          <circle cx="66" cy="27" r="5" fill="#c084fc" />
          {/* Eyes */}
          <circle cx="50" cy="47" r="3" fill="#0f172a" />
          <path d="M66 47 Q70 43 74 47" stroke="#0f172a" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <ellipse cx="60" cy="55" rx="10" ry="6" fill="#fbcfe8" />
        </svg>
      )}

      {petId === "hedge" && (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
          {/* Fluffy Mane */}
          <circle cx="60" cy="46" r="31" fill="#b45309" />
          <circle cx="38" cy="30" r="8" fill="#d97706" />
          <circle cx="82" cy="30" r="8" fill="#d97706" />
          {/* Body */}
          <ellipse cx="60" cy="80" rx="22" ry="24" fill="#fbbf24" />
          <ellipse cx="60" cy="82" rx="13" ry="15" fill="#fef3c7" />
          {/* Feet */}
          <ellipse cx="47" cy="104" rx="9" ry="5" fill="#d97706" />
          <ellipse cx="73" cy="104" rx="9" ry="5" fill="#d97706" />
          {/* Face */}
          <circle cx="60" cy="48" r="22" fill="#fcd34d" />
          <circle cx="51" cy="45" r="3" fill="#0f172a" />
          <path d="M65 45 Q69 41 73 45" stroke="#0f172a" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <polygon points="56,51 64,51 60,56" fill="#92400e" />
          <path d="M55 58 Q60 62 65 58" stroke="#92400e" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      )}

      {petId === "byte" && (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
          <defs>
            <linearGradient id="byteMetal" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#334155" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
          </defs>
          {/* Antenna */}
          <line x1="60" y1="22" x2="60" y2="11" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
          <circle cx="60" cy="10" r="4" fill="#22c55e" />
          {/* Legs */}
          <rect x="44" y="92" width="11" height="14" rx="5" fill="#1e293b" />
          <rect x="65" y="92" width="11" height="14" rx="5" fill="#1e293b" />
          {/* Arms */}
          <rect x="21" y="64" width="16" height="9" rx="4.5" transform="rotate(-20 21 64)" fill="#1e293b" />
          <rect x="83" y="68" width="16" height="9" rx="4.5" transform="rotate(20 83 68)" fill="#1e293b" />
          {/* Torso */}
          <rect x="38" y="62" width="44" height="34" rx="14" fill="url(#byteMetal)" />
          <circle cx="60" cy="79" r="7" fill="#22c55e" opacity="0.25" />
          <path d="M56 79 L60 74 L64 79 L60 84 Z" fill="#4ade80" />
          {/* Head */}
          <rect x="33" y="22" width="54" height="38" rx="16" fill="url(#byteMetal)" />
          {/* Visor */}
          <rect x="40" y="30" width="40" height="22" rx="9" fill="#020617" />
          {/* Glowing Yellow Eyes & Smile */}
          <circle cx="51" cy="39" r="4" fill="#facc15" />
          <circle cx="69" cy="39" r="4" fill="#facc15" />
          <path d="M54 46 Q60 50 66 46" stroke="#facc15" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        </svg>
      )}

      {petId === "milo" && (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
          {/* Ears */}
          <circle cx="34" cy="46" r="10" fill="#92400e" />
          <circle cx="34" cy="46" r="6" fill="#fde68a" />
          <circle cx="86" cy="46" r="10" fill="#92400e" />
          <circle cx="86" cy="46" r="6" fill="#fde68a" />
          {/* Body */}
          <ellipse cx="60" cy="80" rx="22" ry="24" fill="#92400e" />
          <ellipse cx="60" cy="82" rx="13" ry="16" fill="#fde68a" />
          {/* Arms */}
          <ellipse cx="89" cy="60" rx="11" ry="7" transform="rotate(-40 89 60)" fill="#92400e" />
          <ellipse cx="32" cy="76" rx="9" ry="6" transform="rotate(20 32 76)" fill="#92400e" />
          {/* Feet */}
          <ellipse cx="47" cy="104" rx="8" ry="5" fill="#78350f" />
          <ellipse cx="73" cy="104" rx="8" ry="5" fill="#78350f" />
          {/* Head */}
          <circle cx="60" cy="46" r="23" fill="#92400e" />
          <ellipse cx="60" cy="52" rx="18" ry="13" fill="#fde68a" />
          <circle cx="51" cy="44" r="3" fill="#0f172a" />
          <circle cx="69" cy="44" r="3" fill="#0f172a" />
          <path d="M53 54 Q60 60 67 54" stroke="#78350f" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </svg>
      )}

      {petId === "nimbus" && (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
          <defs>
            <radialGradient id="nimbusBody" cx="40%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#7dd3fc" />
              <stop offset="100%" stopColor="#0ea5e9" />
            </radialGradient>
          </defs>
          {/* Fluffy white cloud hat */}
          <circle cx="48" cy="36" r="14" fill="#ffffff" />
          <circle cx="64" cy="32" r="16" fill="#ffffff" />
          <circle cx="78" cy="39" r="12" fill="#ffffff" />
          {/* Yellow Star */}
          <polygon
            points="78,12 81,20 90,20 83,25 85,34 78,29 71,34 73,25 66,20 75,20"
            fill="#facc15"
          />
          {/* Cloud Body */}
          <ellipse cx="60" cy="70" rx="30" ry="26" fill="url(#nimbusBody)" />
          <circle cx="35" cy="72" r="14" fill="#38bdf8" />
          <circle cx="85" cy="72" r="14" fill="#38bdf8" />
          {/* Little feet */}
          <ellipse cx="49" cy="96" rx="7" ry="5" fill="#0284c7" />
          <ellipse cx="71" cy="96" rx="7" ry="5" fill="#0284c7" />
          {/* Face */}
          <circle cx="50" cy="66" r="3.5" fill="#0f172a" />
          <circle cx="70" cy="66" r="3.5" fill="#0f172a" />
          <circle cx="43" cy="72" r="4" fill="#f472b6" opacity="0.5" />
          <circle cx="77" cy="72" r="4" fill="#f472b6" opacity="0.5" />
          <path d="M55 73 Q60 78 65 73" stroke="#0f172a" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </svg>
      )}
    </div>
  );
}
