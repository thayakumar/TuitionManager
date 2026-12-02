"use client";

import { LoaderCircle, Lock } from "lucide-react";
import type { ThemeId } from "@/lib/review/types";

/** 3D Glossy bevelled star (earned = sunlit gold with specular facet; empty = carved pearl-stone socket). */
export function Star3D({
  filled,
  size = 22,
  delayMs = 0,
  pop = false,
}: {
  filled: boolean;
  size?: number;
  delayMs?: number;
  pop?: boolean;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      aria-hidden="true"
      className={pop && filled ? "quest-star-pop" : undefined}
      style={pop && filled ? { animationDelay: `${delayMs}ms` } : undefined}
    >
      <path
        d="M18 4.5l4.2 8.5 9.4 1.4-6.8 6.6 1.6 9.3L18 25.9l-8.4 4.4 1.6-9.3-6.8-6.6 9.4-1.4z"
        transform="translate(0, 2.5)"
        fill={filled ? "#b44300" : "#64748b"}
      />
      <path
        d="M18 3.2l4.3 8.7 9.6 1.4-6.9 6.7 1.6 9.5L18 25l-8.6 4.5 1.6-9.5-6.9-6.7 9.6-1.4z"
        fill={filled ? "#ffd426" : "#cbd5e1"}
        stroke={filled ? "#8a2c00" : "#64748b"}
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      {filled && (
        <path
          d="M18 5.8l3.1 6.4 6.8 1-5 4.8-4.9-2.5-5 2.5-5-4.8 6.9-1z"
          fill="#fff59d"
          opacity="0.78"
        />
      )}
    </svg>
  );
}

export function StarTrio3D({
  stars,
  size = 20,
  pop = false,
}: {
  stars: 0 | 1 | 2 | 3;
  size?: number;
  pop?: boolean;
}) {
  return (
    <span
      className="inline-flex items-end gap-0.5"
      aria-label={`${stars} daripada 3 bintang`}
    >
      <span className="translate-y-0.5">
        <Star3D filled={stars >= 1} size={size} delayMs={40} pop={pop} />
      </span>
      <span className="-translate-y-0.5">
        <Star3D
          filled={stars >= 2}
          size={Math.round(size * 1.16)}
          delayMs={140}
          pop={pop}
        />
      </span>
      <span className="translate-y-0.5">
        <Star3D filled={stars >= 3} size={size} delayMs={240} pop={pop} />
      </span>
    </span>
  );
}

/** Faceted 3D Turquoise Diamond Gem for XP / Mastery HUD. */
export function Gem3D({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" aria-hidden="true">
      <polygon
        points="10,5 26,5 33,14 18,33 3,14"
        fill="#22d3ee"
        stroke="#0c4a6e"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <polygon points="10,5 26,5 22,14 14,14" fill="#cffafe" />
      <polygon points="3,14 14,14 18,33" fill="#06b6d4" />
      <polygon points="22,14 33,14 18,33" fill="#0369a1" opacity="0.72" />
      <polygon points="14,14 22,14 18,33" fill="#67e8f9" />
    </svg>
  );
}

/**
 * 2-Tier 3D Cylindrical Level Button on Icy-Cyan Saucer Rim
 * Modeled directly after the 3 puck states in image_2.png & image_3.png:
 * - "purple": completed / passed checkpoint
 * - "coral": unlocked active / boss checkpoint
 * - "locked": locked checkpoint
 */
export function LevelPuck3D({
  number,
  variant,
  isCurrent = false,
  loading = false,
  size = "md",
}: {
  number: number | string;
  variant: "purple" | "coral" | "locked";
  isCurrent?: boolean;
  loading?: boolean;
  size?: "sm" | "md" | "lg";
}) {
  const dims =
    size === "lg"
      ? "h-18 w-20 text-2xl"
      : size === "sm"
        ? "h-11 w-12 text-base"
        : "h-15 w-17 text-xl sm:h-16 sm:w-18 sm:text-2xl";

  const capClass =
    variant === "purple"
      ? "quest-puck-cap-purple"
      : variant === "coral"
        ? "quest-puck-cap-coral"
        : "quest-puck-cap-locked";

  const numClass =
    variant === "purple"
      ? "quest-puck-num-purple"
      : variant === "coral"
        ? "quest-puck-num-coral"
        : "quest-puck-num-locked";

  return (
    <span
      className={`quest-puck-saucer select-none ${dims} ${
        isCurrent ? "quest-puck-current-ring" : ""
      }`}
    >
      <span className={`quest-puck-cap ${capClass}`}>
        {loading ? (
          <LoaderCircle
            size={size === "sm" ? 16 : 22}
            className="animate-spin text-white"
            aria-hidden="true"
          />
        ) : (
          <span className={`quest-puck-num ${numClass}`}>{number}</span>
        )}
      </span>
      {variant === "locked" && (
        <span
          aria-hidden="true"
          className="absolute -right-1 -bottom-1 inline-flex size-5 items-center justify-center rounded-full border border-white/80 bg-slate-700 text-white shadow-xs"
        >
          <Lock size={10} />
        </span>
      )}
    </span>
  );
}

/** 3D Treasure Chest for Section Boss Checkpoints. */
export function TreasureChest3D({
  state,
  size = 56,
}: {
  state: "locked" | "ready" | "opened";
  size?: number;
}) {
  const muted = state === "locked";
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      aria-hidden="true"
      className={state === "ready" ? "quest-float-gentle" : undefined}
    >
      <ellipse cx="32" cy="57" rx="22" ry="4.5" fill="rgba(15,41,66,0.24)" />
      <rect
        x="10"
        y="30"
        width="44"
        height="24"
        rx="4"
        fill={muted ? "#78716c" : "#a13b12"}
        stroke={muted ? "#44403c" : "#5c1d0c"}
        strokeWidth="2.4"
      />
      <rect x="16" y="30" width="6" height="24" fill={muted ? "#a8a29e" : "#ffd426"} />
      <rect x="42" y="30" width="6" height="24" fill={muted ? "#a8a29e" : "#ffd426"} />

      {state === "opened" ? (
        <>
          <path
            d="M10 26 C10 14, 54 14, 54 26 Z"
            transform="translate(0, -6)"
            fill="#7c2d12"
            stroke="#451a03"
            strokeWidth="2.2"
          />
          <circle cx="23" cy="29" r="5" fill="#fde047" stroke="#ca8a04" strokeWidth="1.4" />
          <circle cx="31" cy="27" r="5.5" fill="#facc15" stroke="#ca8a04" strokeWidth="1.4" />
          <circle cx="40" cy="29" r="4.8" fill="#fde047" stroke="#ca8a04" strokeWidth="1.4" />
          <polygon
            points="28,22 35,22 37,27 31.5,33 26,27"
            fill="#22d3ee"
            stroke="#0e7490"
            strokeWidth="1.2"
          />
          <circle cx="16" cy="14" r="2.2" fill="#fef08a" />
          <circle cx="49" cy="15" r="2" fill="#fef08a" />
        </>
      ) : (
        <>
          <path
            d="M9 31 C9 16, 55 16, 55 31 Z"
            fill={muted ? "#8c857f" : "#cc4410"}
            stroke={muted ? "#44403c" : "#5c1d0c"}
            strokeWidth="2.4"
          />
          <path
            d="M16 31 L16 20 L22 19 L22 31 Z M42 31 L42 19 L48 20 L48 31 Z"
            fill={muted ? "#b5afa9" : "#ffd426"}
          />
          <rect
            x="9"
            y="29"
            width="46"
            height="4.5"
            rx="1.5"
            fill={muted ? "#a8a29e" : "#f59e0b"}
            stroke={muted ? "#44403c" : "#78350f"}
            strokeWidth="1.5"
          />
          <rect
            x="27"
            y="27"
            width="10"
            height="11"
            rx="2.5"
            fill={muted ? "#d6d3d1" : "#fde047"}
            stroke={muted ? "#57534e" : "#92400e"}
            strokeWidth="1.8"
          />
          <circle cx="32" cy="32" r="1.8" fill="#451a03" />
        </>
      )}
    </svg>
  );
}

const STATION_ISLAND_ASSETS: Record<number, { src: string; alt: string }> = {
  1: { src: "/quest-map/island-waterfall.webp", alt: "Pulau Air Terjun Tropika" },
  2: { src: "/quest-map/island-volcano.webp", alt: "Pulau Gunung Berapi" },
  3: { src: "/quest-map/island-skullcove.webp", alt: "Pulau Teluk Karang" },
  4: { src: "/quest-map/island-lighthouse.webp", alt: "Pulau Rumah Api" },
  5: { src: "/quest-map/island-hut.webp", alt: "Pulau Pondok Pantai" },
  6: { src: "/quest-map/island-twinbay.webp", alt: "Pulau Lagun Kembar" },
};

const THEME_ISLAND_FALLBACK: Record<ThemeId, string> = {
  meadow: "/quest-map/island-waterfall.webp",
  lagoon: "/quest-map/island-skullcove.webp",
  frost: "/quest-map/island-lighthouse.webp",
  candy: "/quest-map/island-hut.webp",
  desert: "/quest-map/island-twinbay.webp",
  volcano: "/quest-map/island-volcano.webp",
};

/**
 * Real 3D Sculpted Tropical Island Sprite for Chapter Stations
 * (replaces flat SVG polygons with high-craft 3D archipelago renders).
 */
export function IsometricIsland({
  theme,
  stationNumber,
  locked,
}: {
  theme: ThemeId;
  stationNumber?: number;
  locked: boolean;
}) {
  const mapped = stationNumber ? STATION_ISLAND_ASSETS[stationNumber] : undefined;
  const src = mapped?.src ?? THEME_ISLAND_FALLBACK[theme];

  return (
    <div
      className={`relative flex h-44 w-52 shrink-0 select-none items-center justify-center sm:h-52 sm:w-60 ${
        locked ? "grayscale-[0.55] opacity-85" : "quest-island-bob"
      }`}
      aria-hidden="true"
    >
      <img
        src={src}
        alt=""
        draggable={false}
        className="h-full w-full object-contain drop-shadow-[0_14px_18px_rgba(6,52,94,0.34)] transition-transform duration-200 group-hover:scale-[1.04]"
      />
      {locked && (
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="inline-flex size-11 items-center justify-center rounded-full border-2 border-white/90 bg-slate-800/85 text-amber-300 shadow-lg">
            <Lock size={20} />
          </span>
        </span>
      )}
    </div>
  );
}

/** Friendly Sea-Captain Explorer Companion inside the Game Arena. */
export function QuestCompanion({
  mood,
}: {
  mood: "ready" | "happy" | "streak" | "coach";
}) {
  const ring =
    mood === "streak"
      ? "border-amber-300 bg-amber-50/95 text-amber-950"
      : mood === "happy"
        ? "border-lime-400 bg-lime-50/95 text-lime-950"
        : mood === "coach"
          ? "border-pink-300 bg-pink-50/95 text-rose-950"
          : "border-cyan-200/80 bg-white/95 text-slate-900";

  return (
    <div
      className={`inline-flex items-center gap-2.5 rounded-full border-2 px-3.5 py-1.5 shadow-sm ${ring}`}
    >
      <svg width="28" height="28" viewBox="0 0 40 40" aria-hidden="true">
        <circle cx="20" cy="21" r="15" fill="#f53565" stroke="#7d0929" strokeWidth="2" />
        <rect x="9" y="14" width="22" height="13" rx="6" fill="#fffbeb" stroke="#7d0929" strokeWidth="1.6" />
        <line x1="20" y1="6" x2="20" y2="2" stroke="#7d0929" strokeWidth="2.2" />
        <circle cx="20" cy="2.5" r="2.6" fill={mood === "streak" ? "#ffd426" : "#22d3ee"} />
        {mood === "happy" || mood === "streak" ? (
          <>
            <path
              d="M13 20 Q15.5 17 18 20"
              stroke="#3b0764"
              strokeWidth="2.2"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d="M22 20 Q24.5 17 27 20"
              stroke="#3b0764"
              strokeWidth="2.2"
              fill="none"
              strokeLinecap="round"
            />
          </>
        ) : (
          <>
            <circle cx="15.5" cy="20" r="2.2" fill="#3b0764" />
            <circle cx="24.5" cy="20" r="2.2" fill="#3b0764" />
          </>
        )}
      </svg>
      <span className="text-xs font-bold">
        {mood === "streak"
          ? "Kombo menyala! Teruskan rentak cemerlang ini!"
          : mood === "happy"
            ? "Tepat sekali! Pemikiran yang mantap!"
            : mood === "coach"
              ? "Percubaan baik! Semak penerangan di bawah — anda pasti boleh."
              : "Baca dengan teliti dan fikir langkah demi langkah!"}
      </span>
    </div>
  );
}

/** Lightweight pure-CSS celebration confetti burst when a checkpoint is cleared! */
export function VictoryConfetti() {
  const pieces = [
    { left: "12%", bg: "#ffd426", delay: "0ms" },
    { left: "22%", bg: "#8ce639", delay: "70ms" },
    { left: "33%", bg: "#22d3ee", delay: "130ms" },
    { left: "44%", bg: "#f53565", delay: "40ms" },
    { left: "55%", bg: "#9f3cff", delay: "110ms" },
    { left: "66%", bg: "#52af16", delay: "160ms" },
    { left: "77%", bg: "#ff7a9e", delay: "60ms" },
    { left: "88%", bg: "#38bdf8", delay: "95ms" },
  ];
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-44 overflow-hidden"
    >
      {pieces.map((p, i) => (
        <span
          key={i}
          className="quest-confetti-piece absolute top-0 size-2.5 rounded-xs"
          style={{
            left: p.left,
            backgroundColor: p.bg,
            animationDelay: p.delay,
          }}
        />
      ))}
    </div>
  );
}
