import type { ReactNode } from "react";
import type { ThemeId } from "@/lib/review/types";

/**
 * One world per chapter theme. Within a form every chapter has its own theme,
 * so a student can tell the chapters apart at a glance. Colours that CSS needs
 * live in app/globals.css under `.quest-ocean-stage[data-theme="…"]`.
 */
export type QuestTheme = {
  zoneName: string;
  /** Shown on the station map and beside the path. */
  island: string;
  secondaryIsland: string;
  /** The stepping stone under every level button. */
  stone: string;
  trail: { edge: string; base: string; walked: string };
  sprites: [ReactNode, ReactNode];
};

const Sprite = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 48 48" width="100%" height="100%" aria-hidden="true">
    {children}
  </svg>
);

const shadow = <ellipse cx="24" cy="43" rx="13" ry="3" fill="rgba(0,0,0,.18)" />;

export const QUEST_THEMES: Record<ThemeId, QuestTheme> = {
  meadow: {
    zoneName: "Lembah Padang Hijau",
    island: "/quest-map/island-waterfall.webp",
    secondaryIsland: "/quest-map/island-hut.webp",
    stone: "/quest-map/stone-meadow.webp",
    trail: { edge: "#7a4a1f", base: "#d9b27c", walked: "#fff3b0" },
    sprites: [
      <Sprite key="flower">
        {shadow}
        <path d="M24 42V24" stroke="#2f7d2c" strokeWidth="3.4" strokeLinecap="round" />
        <path d="M24 36c-6 0-9-3-10-7 6 0 9 2 10 7Z" fill="#57b045" />
        {[0, 72, 144, 216, 288].map((a) => (
          <ellipse key={a} cx="24" cy="10.5" rx="4.8" ry="6.4" fill="#fff" stroke="#f0a6c4" strokeWidth="1.2" transform={`rotate(${a} 24 17)`} />
        ))}
        <circle cx="24" cy="17" r="4.2" fill="#ffd43b" stroke="#c98a00" strokeWidth="1.2" />
      </Sprite>,
      <Sprite key="tree">
        {shadow}
        <rect x="21" y="29" width="6" height="14" rx="2" fill="#8a5426" />
        <circle cx="16" cy="24" r="9" fill="#3f9d3a" />
        <circle cx="32" cy="24" r="9" fill="#2f7d2c" />
        <circle cx="24" cy="16" r="11" fill="#5cb947" />
        <circle cx="20" cy="13" r="4" fill="#a5e07f" opacity=".7" />
      </Sprite>,
    ],
  },
  lagoon: {
    zoneName: "Teluk Batu Karang",
    island: "/quest-map/island-twinbay.webp",
    secondaryIsland: "/quest-map/island-skullcove.webp",
    stone: "/quest-map/sandbar-grass.webp",
    trail: { edge: "#0b6ea8", base: "#e9fbff", walked: "#ffe066" },
    sprites: [
      <Sprite key="starfish">
        <path d="M24 6l5 12 13 1-10 8 4 13-12-7-12 7 4-13L6 19l13-1Z" fill="#ff8a5b" stroke="#c2491d" strokeWidth="2" strokeLinejoin="round" />
        <circle cx="24" cy="23" r="2" fill="#ffd9c7" />
        <circle cx="18" cy="21" r="1.4" fill="#ffd9c7" />
        <circle cx="30" cy="21" r="1.4" fill="#ffd9c7" />
        <circle cx="24" cy="15" r="1.4" fill="#ffd9c7" />
      </Sprite>,
      <Sprite key="fish">
        <path d="M34 24l10-8v16Z" fill="#ffb703" stroke="#b36b00" strokeWidth="1.8" strokeLinejoin="round" />
        <ellipse cx="22" cy="24" rx="16" ry="10.5" fill="#ffd43b" stroke="#b36b00" strokeWidth="1.8" />
        <path d="M22 14c4 6 4 14 0 20" stroke="#fff" strokeWidth="3.4" fill="none" />
        <circle cx="13" cy="22" r="2.2" fill="#0f2942" />
      </Sprite>,
    ],
  },
  frost: {
    zoneName: "Tanah Salji Abadi",
    island: "/quest-map/island-frost.webp",
    secondaryIsland: "/quest-map/island-frost.webp",
    stone: "/quest-map/stone-frost.webp",
    trail: { edge: "#3c7fb1", base: "#f4fbff", walked: "#ffe066" },
    sprites: [
      <Sprite key="pine">
        {shadow}
        <rect x="21.5" y="35" width="5" height="8" fill="#7a5238" />
        <path d="M24 17l13 20H11Z" fill="#2f7f78" />
        <path d="M24 9l10 17H14Z" fill="#3d9a91" />
        <path d="M24 9l5.5 9.4c-3-1-3.5 1.6-5.5 1.600s-2.5-2.6-5.5-1.600ZM13 34l3-4.600c2 2 4 0 6 2 2-2 4 0 6 0 2 1 3-1 4-2l3 4.600c-3 2-5-1-8 1-3-2-5 1-8-1-2 1-4 1-6 0Z" fill="#fff" />
      </Sprite>,
      <Sprite key="snowflake">
        <g stroke="#fff" strokeWidth="3" strokeLinecap="round">
          {[0, 60, 120].map((a) => (
            <g key={a} transform={`rotate(${a} 24 24)`}>
              <path d="M24 6v36M24 13l-5-4M24 13l5-4M24 35l-5 4M24 35l5 4" fill="none" />
            </g>
          ))}
        </g>
      </Sprite>,
    ],
  },
  candy: {
    zoneName: "Kampung Gula-gula",
    island: "/quest-map/island-candy.webp",
    secondaryIsland: "/quest-map/island-candy.webp",
    stone: "/quest-map/stone-candy.webp",
    trail: { edge: "#b13a78", base: "#fff3f9", walked: "#fff07a" },
    sprites: [
      <Sprite key="lollipop">
        {shadow}
        <path d="M24 42V24" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
        <circle cx="24" cy="17" r="13" fill="#ff5c9a" stroke="#b01d5b" strokeWidth="1.8" />
        <path d="M24 17c0-4 6-4 6 1s-8 8-12 3-1-14 7-14" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" />
      </Sprite>,
      <Sprite key="sweet">
        <path d="M14 24L4 15v18ZM34 24l10-9v18Z" fill="#ffd43b" stroke="#c98a00" strokeWidth="1.6" strokeLinejoin="round" />
        <circle cx="24" cy="24" r="11.5" fill="#8b5cf6" stroke="#5b2bbd" strokeWidth="1.8" />
        <path d="M17 17c5 4 5 10 1 15M26 13c5 6 5 15 1 21" stroke="#e9ddff" strokeWidth="3" fill="none" strokeLinecap="round" />
      </Sprite>,
    ],
  },
  desert: {
    zoneName: "Gurun Oasis Emas",
    island: "/quest-map/island-desert.webp",
    secondaryIsland: "/quest-map/island-desert.webp",
    stone: "/quest-map/stone-desert.webp",
    trail: { edge: "#8a4f1c", base: "#fff0cf", walked: "#7ee0ff" },
    sprites: [
      <Sprite key="cactus">
        {shadow}
        <path d="M24 42V11M24 30h-9v-8M24 26h9v-9" fill="none" stroke="#2f6b34" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M24 42V11M24 30h-9v-8M24 26h9v-9" fill="none" stroke="#5aa053" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="24" cy="7" r="3.4" fill="#ff6b8b" />
      </Sprite>,
      <Sprite key="pyramid">
        <path d="M24 9L43 41H5Z" fill="#e2a24d" stroke="#8a4f1c" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M24 9l6 32H5Z" fill="#f7cf87" />
        <path d="M14 26h13M10 33h18.5" stroke="#c98238" strokeWidth="1.6" />
      </Sprite>,
    ],
  },
  volcano: {
    zoneName: "Kawah Lahar Merah",
    island: "/quest-map/island-volcano.webp",
    secondaryIsland: "/quest-map/island-volcano.webp",
    stone: "/quest-map/stone-volcano.webp",
    trail: { edge: "#0f0708", base: "#8d6a63", walked: "#ffb52e" },
    sprites: [
      <Sprite key="flame">
        {shadow}
        <path d="M24 5c3 8 12 12 12 23a12 12 0 0 1-24 0c0-6 4-8 5-13 3 2 4 4 4 7 3-4 4-10 3-17Z" fill="#ff6a13" stroke="#a82a05" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M24 24c2 4 6 5 6 9a6 6 0 0 1-12 0c0-4 4-5 6-9Z" fill="#ffd43b" />
      </Sprite>,
      <Sprite key="rock">
        {shadow}
        <path d="M7 38l5-16 10-9 12 5 7 20-6 4H12Z" fill="#4a3336" stroke="#1c0f11" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M22 13l12 5-9 6Z" fill="#74575a" />
        <path d="M25 24l-6 7 6 4-3 7" fill="none" stroke="#ff7a1a" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </Sprite>,
    ],
  },
};
