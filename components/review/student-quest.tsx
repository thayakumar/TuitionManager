"use client";

import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  Play,
  Volume2,
  VolumeX,
} from "lucide-react";
import { GamePlayer } from "./game-player";
import {
  Gem3D,
  IsometricIsland,
  LevelPuck3D,
  StarTrio3D,
} from "./quest-art";
import { LevelPath } from "./level-path";
import { QUEST_THEMES } from "./quest-themes";
import { questSfx, useQuestAudio } from "@/lib/review/sfx";
import type {
  ActiveSessionPayload,
  StudentMapPayload,
} from "@/lib/review/service";

/** Stations sit in two columns, left then right, so the sailing line zigzags down. */
function stationTrail(count: number): string {
  const at = (i: number) => ({ x: i % 2 ? 75 : 25, y: Math.floor(i / 2) * 100 + (i % 2 ? 34 : 26) });
  let d = `M ${at(0).x} ${at(0).y}`;
  for (let i = 1; i < count; i++) {
    const a = at(i - 1);
    const b = at(i);
    d +=
      i % 2
        ? ` C ${a.x + 18} ${a.y - 22}, ${b.x - 18} ${b.y - 22}, ${b.x} ${b.y}`
        : ` C ${a.x} ${a.y + 62}, ${b.x} ${b.y - 62}, ${b.x} ${b.y}`;
  }
  return d;
}

export function StudentQuest({
  studentId,
  initialMap,
}: {
  studentId: number;
  initialMap: StudentMapPayload;
}) {
  const [map, setMap] = useState<StudentMapPayload>(initialMap);
  const [activeChapterId, setActiveChapterId] = useState<string | null>(null);
  const [session, setSession] = useState<ActiveSessionPayload | null>(null);
  const [loadingCp, setLoadingCp] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { muted, toggleMute } = useQuestAudio();

  async function refreshMap() {
    try {
      const res = await fetch(`/api/review/${studentId}?viewer=student`, {
        cache: "no-store",
      });
      if (res.ok) {
        setMap((await res.json()) as StudentMapPayload);
      }
    } catch {
      // Kekalkan peta sedia ada jika sambungan terputus seketika
    }
  }

  async function startCheckpoint(checkpointId: string, forceRestart = false) {
    questSfx.levelStart();
    setLoadingCp(checkpointId);
    setError(null);
    try {
      const res = await fetch(`/api/review/${studentId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "start",
          checkpointId,
          forceRestart,
        }),
      });
      const data = (await res.json()) as ActiveSessionPayload & {
        error?: string;
      };
      if (!res.ok) {
        throw new Error(data.error || "Tidak dapat memulakan checkpoint ini.");
      }
      setActiveChapterId(data.chapter.id);
      setSession(data);
    } catch (e) {
      setError(
        e instanceof Error ? e.message : "Gagal melancarkan checkpoint.",
      );
    } finally {
      setLoadingCp(null);
    }
  }

  async function handleExitPlayer() {
    questSfx.tap();
    setSession(null);
    await refreshMap();
  }

  // 1. Arena Permainan Aktif
  if (session) {
    return (
      <GamePlayer
        studentId={studentId}
        session={session}
        muted={muted}
        onToggleMute={toggleMute}
        onExitToTrail={handleExitPlayer}
        onStartCheckpoint={startCheckpoint}
      />
    );
  }

  // 2. Tingkatan Belum Ditetapkan atau Akan Datang
  if (map.status === "unset_form") {
    return (
      <div className="quest-ocean-stage p-6 sm:p-10">
        <div className="quest-ocean-caustics" aria-hidden="true" />
        <section className="quest-parchment-board relative z-10 mx-auto max-w-xl p-7 text-center sm:p-9">
          <Compass size={42} className="mx-auto text-[#b8440c]" aria-hidden="true" />
          <h1 className="quest-title-gold mt-3 text-3xl sm:text-4xl">
            Peta Kembara Menanti!
          </h1>
          <p className="mt-3 text-sm font-medium leading-relaxed text-slate-800">
            Minta cikgu menetapkan tahap Tingkatan anda (Tingkatan 1 – Tingkatan 5) supaya kepulauan kembara dapat dibuka.
          </p>
        </section>
      </div>
    );
  }

  if (map.status === "coming_soon" || !map.curriculum) {
    return (
      <div className="quest-ocean-stage p-6 sm:p-10">
        <div className="quest-ocean-caustics" aria-hidden="true" />
        <section className="quest-parchment-board relative z-10 mx-auto max-w-xl p-7 text-center sm:p-9">
          <Compass size={42} className="mx-auto text-[#b8440c]" aria-hidden="true" />
          <h1 className="quest-title-gold mt-3 text-3xl sm:text-4xl">
            Tingkatan {map.student.form} Sedang Dibina
          </h1>
          <p className="mt-3 text-sm font-medium leading-relaxed text-slate-800">
            Akaun anda ditetapkan pada <strong>Tingkatan {map.student.form}</strong>. Cikgu sedang menyiapkan stesen pulau kembara untuk Tingkatan {map.student.form}!
          </p>
        </section>
      </div>
    );
  }

  const { curriculum } = map;
  const xpGems =
    curriculum.totalStars * 50 + curriculum.passedCheckpoints * 100;
  const playerLevel = curriculum.passedCheckpoints + 1;
  const overallPct = curriculum.totalCheckpoints
    ? Math.round(
        (curriculum.passedCheckpoints / curriculum.totalCheckpoints) * 100,
      )
    : 0;

  const activeChapter = activeChapterId
    ? curriculum.chapters.find((c) => c.id === activeChapterId) ?? null
    : null;

  // =========================================================================
  // 3. PETA BATU LONCATAN KEPULAUAN TROPIKA 3D (setia pada image_2.png & image_3.png)
  // =========================================================================
  if (activeChapter) {
    const theme = QUEST_THEMES[activeChapter.theme];

    return (
      <section
        aria-label={`Laluan Bab ${activeChapter.number}`}
        data-theme={activeChapter.theme}
        className="quest-ocean-stage space-y-5 p-4 sm:p-7"
      >
        <div className="quest-ocean-caustics" aria-hidden="true" />

        {/* Bar Navigasi Atas di Atas Lautan */}
        <header className="relative z-20 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              questSfx.tap();
              setActiveChapterId(null);
            }}
            className="quest-3d-btn quest-3d-btn-gold inline-flex cursor-pointer items-center gap-1.5 px-4 py-2 text-xs font-extrabold sm:text-sm"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Peta Pulau
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <span className="quest-hud-pill inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-extrabold">
              <CheckCircle2 size={14} className="text-lime-300" aria-hidden="true" />
              {activeChapter.passedCount} / {activeChapter.totalCount} Selesai
            </span>
            <span className="quest-hud-pill inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-extrabold">
              <StarTrio3D
                stars={
                  activeChapter.passedCount === activeChapter.totalCount
                    ? 3
                    : activeChapter.passedCount > 0
                      ? 2
                      : 0
                }
                size={14}
              />
              <span className="tabular-nums">
                {activeChapter.stars} / {activeChapter.maxStars}
              </span>
            </span>
            <button
              type="button"
              onClick={toggleMute}
              aria-label={
                muted ? "Hidupkan bunyi permainan" : "Senyapkan bunyi permainan"
              }
              className="quest-hud-pill inline-flex size-9 cursor-pointer items-center justify-center hover:brightness-110"
            >
              {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
            </button>
          </div>
        </header>

        {/* Tajuk 3D Emas & Hijau Tropika + Petunjuk Warna Butang 3D */}
        <div className="relative z-20 text-center">
          <h1 className="quest-title-gold text-3xl sm:text-4xl lg:text-5xl">
            Bab {activeChapter.number}: {activeChapter.title}
          </h1>
          <p className="quest-title-jungle mt-1.5 text-sm sm:text-lg">
            Stesen {activeChapter.number} • {theme.zoneName}
          </p>

          <div className="mt-3 inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 rounded-2xl border border-cyan-100/55 bg-sky-950/60 px-4 py-2 text-[11px] font-bold text-cyan-50 backdrop-blur-xs sm:rounded-full sm:py-1.5">
            <span className="inline-flex items-center gap-1.5">
              <span className="size-3 rounded-full border border-purple-200 bg-[#9f3cff]" />
              Lulus {curriculum.passPercent}%
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-3 rounded-full border border-pink-200 bg-[#f53565]" />
              Boleh dimainkan
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-3 rounded-full border border-slate-300 bg-[#737880]" />
              Terkunci
            </span>
          </div>
        </div>

        {error && (
          <p
            role="alert"
            className="relative z-20 mx-auto max-w-xl rounded-xl border-2 border-red-300 bg-red-50/95 p-3 text-center text-sm font-bold text-red-900 shadow-md"
          >
            {error}
          </p>
        )}

        {/* Laluan berliku dari atas ke bawah, dengan pulau tema di kiri dan kanan */}
        <div className="relative z-10 pt-6 pb-4">
          {activeChapter.checkpoints.map((cp, i) =>
            i % 5 === 1 ? (
              <img
                key={cp.checkpointId}
                src={i % 10 === 1 ? theme.island : theme.secondaryIsland}
                alt=""
                aria-hidden="true"
                draggable={false}
                className={`pointer-events-none absolute hidden w-40 select-none drop-shadow-[0_16px_20px_rgba(0,0,0,0.3)] xl:block ${
                  i % 10 === 1 ? "-right-4" : "-left-4"
                }`}
                style={{ top: `${(i / activeChapter.checkpoints.length) * 100}%` }}
              />
            ) : null,
          )}
          <LevelPath
            checkpoints={activeChapter.checkpoints}
            theme={theme}
            passPercent={curriculum.passPercent}
            loadingId={loadingCp}
            onStart={startCheckpoint}
          />
        </div>
      </section>
    );
  }

  // =========================================================================
  // 4. PETA KEPULAUAN UTAMA 3D (diinspirasikan terus daripada image.png & image_2.png)
  // =========================================================================
  return (
    <div className="quest-ocean-stage space-y-6 p-4 sm:p-7">
      <div className="quest-ocean-caustics" aria-hidden="true" />

      {/* Bar HUD Atas Lautan (Tahap Murid + Bar Kemajuan di Kiri, Bintang + Permata + Bunyi di Kanan) */}
      <header className="relative z-20 flex flex-wrap items-center justify-between gap-3">
        <div className="quest-hud-pill flex items-center gap-2.5 px-3 py-1.5">
          <span className="quest-font-block inline-flex size-9 items-center justify-center rounded-full border-2 border-amber-200 bg-gradient-to-b from-amber-300 via-amber-400 to-orange-600 text-xs text-amber-950 shadow-xs">
            Lv.{playerLevel}
          </span>
          <div className="min-w-36 pr-2">
            <div className="flex items-center justify-between text-[11px] font-extrabold tracking-wide text-cyan-50">
              <span>{map.student.name.split(" ")[0]}</span>
              <span className="tabular-nums">{overallPct}%</span>
            </div>
            <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-sky-950/90 p-0.5">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#8ce639] to-[#46b814] transition-[width] duration-300"
                style={{ width: `${Math.max(6, overallPct)}%` }}
              />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            className="quest-hud-pill inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-extrabold"
            title="Jumlah bintang terkumpul"
          >
            <StarTrio3D stars={3} size={15} />
            <span className="ml-1 font-mono text-sm tabular-nums">
              {curriculum.totalStars} / {curriculum.maxStars}
            </span>
          </div>

          <div
            className="quest-hud-pill inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-extrabold"
            title="Permata XP yang dikumpul"
          >
            <Gem3D size={18} />
            <span className="font-mono text-sm tabular-nums">{xpGems}</span>
          </div>

          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? "Hidupkan kesan bunyi" : "Senyapkan kesan bunyi"}
            title={
              muted
                ? "Bunyi disenyapkan. Tekan untuk hidupkan."
                : "Bunyi aktif. Tekan untuk senyapkan."
            }
            className="quest-hud-pill inline-flex size-9 cursor-pointer items-center justify-center hover:brightness-110"
          >
            {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </button>
        </div>
      </header>

      {/* Tajuk Utama Blok Batu Emas & Daun Zamrud 3D (seperti QUEST MAP & PROPS dalam image.png) */}
      <div className="relative z-20 pt-1 text-center">
        <h1 className="quest-title-gold text-4xl sm:text-5xl lg:text-6xl">
          Kembara {curriculum.subject}
        </h1>
        <p className="quest-title-jungle mt-1.5 text-lg sm:text-2xl">
          Tingkatan {curriculum.form} • Peta Kepulauan Ilmu
        </p>
      </div>

      {error && (
        <p
          role="alert"
          className="relative z-20 mx-auto max-w-xl rounded-xl border-2 border-red-300 bg-red-50/95 p-3 text-center text-sm font-bold text-red-900 shadow-md"
        >
          {error}
        </p>
      )}

      {/* Dermaga Pelayaran Pantas dengan Kapal Layar 3D */}
      {curriculum.nextCheckpoint && (
        <div className="relative z-20 mx-auto flex max-w-2xl flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-cyan-100/80 sm:flex-nowrap bg-sky-950/68 px-4 py-3 text-white shadow-lg backdrop-blur-xs sm:px-5">
          <div className="flex min-w-0 items-center gap-3">
            <img
              src="/quest-map/prop-sailboat.webp"
              alt=""
              aria-hidden="true"
              draggable={false}
              className="quest-boat-bob size-14 shrink-0 select-none object-contain drop-shadow-md"
            />
            <div className="min-w-0 text-xs sm:text-sm">
              <div className="font-extrabold uppercase tracking-wider text-amber-300">
                Pelayaran Seterusnya
              </div>
              <strong className="block truncate text-sm text-white sm:text-base">
                {curriculum.nextCheckpoint.code}{" "}
                {curriculum.nextCheckpoint.title}
              </strong>
            </div>
          </div>

          <button
            type="button"
            disabled={loadingCp === curriculum.nextCheckpoint.checkpointId}
            onClick={() =>
              startCheckpoint(curriculum.nextCheckpoint!.checkpointId)
            }
            className="quest-3d-btn quest-3d-btn-primary inline-flex shrink-0 cursor-pointer items-center gap-1.5 px-4 py-2.5 text-xs font-extrabold sm:text-sm"
          >
            <Play size={15} aria-hidden="true" />
            Terus Bermain!
          </button>
        </div>
      )}

      {/* Peta Kepulauan Stesen Bab 3D Terapung di Lautan */}
      <section
        aria-label="Stesen pulau pengembaraan"
        className="relative z-10 py-2 sm:px-3"
      >
        {/* Garisan pelayaran yang menyambung setiap stesen */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-24 left-1/2 border-l-[5px] border-dashed border-white/70 md:hidden"
        />
        <svg
          aria-hidden="true"
          viewBox={`0 0 100 ${Math.ceil(curriculum.chapters.length / 2) * 100}`}
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 hidden h-full w-full md:block"
        >
          <path
            d={stationTrail(curriculum.chapters.length)}
            fill="none"
            stroke="rgba(255, 255, 255, 0.78)"
            strokeWidth="5.5"
            strokeDasharray="12 14"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        <div className="relative z-10 grid gap-8 md:grid-cols-2 md:gap-x-10 md:gap-y-10">
          {curriculum.chapters.map((ch, idx) => {
            const pct = ch.totalCount
              ? Math.round((ch.passedCount / ch.totalCount) * 100)
              : 0;
            const stationStars: 0 | 1 | 2 | 3 =
              pct === 100 ? 3 : pct >= 55 ? 2 : pct > 0 ? 1 : 0;
            const puckVariant: "purple" | "coral" | "locked" = !ch.unlocked
              ? "locked"
              : ch.completed
                ? "purple"
                : "coral";

            return (
              <div key={ch.id} className={idx % 2 === 1 ? "md:mt-12" : ""}>
                <button
                  type="button"
                  onClick={() => {
                    questSfx.stationOpen();
                    setActiveChapterId(ch.id);
                  }}
                  className="quest-island-card quest-step-node group flex w-full cursor-pointer flex-col items-center text-center focus-visible:outline-2 focus-visible:outline-amber-300"
                >
                  {/* Pulau 3D Sebenar + Butang Nombor Stesen 3D */}
                  <div className="relative flex flex-col items-center">
                    <IsometricIsland src={QUEST_THEMES[ch.theme].island} locked={!ch.unlocked} />
                    <div className="-mt-7 z-20 flex items-center gap-2">
                      <LevelPuck3D
                        number={ch.number}
                        variant={puckVariant}
                        size="sm"
                      />
                      <div className="rounded-full border-2 border-white/85 bg-sky-950/80 px-2.5 py-1 shadow-md">
                        <StarTrio3D stars={stationStars} size={18} />
                      </div>
                    </div>
                  </div>

                  {/* Papan Tanda Stesen Pulau 3D */}
                  <div className="quest-island-plaque mt-2.5 w-full max-w-md px-5 py-4">
                    <div className="flex items-center justify-between gap-2 text-xs font-extrabold">
                      <span
                        className={`rounded-full px-2.5 py-0.5 uppercase tracking-wider ${
                          ch.completed
                            ? "bg-[#9f3cff] text-white"
                            : ch.unlocked
                              ? "bg-[#f53565] text-white"
                              : "bg-slate-300 text-slate-700"
                        }`}
                      >
                        Stesen {ch.number}
                      </span>
                      <span className="font-mono tabular-nums text-amber-900">
                        {ch.passedCount}/{ch.totalCount} tahap
                      </span>
                    </div>

                    <h2 className="font-display mt-2 text-lg font-extrabold text-slate-900 sm:text-xl">
                      Bab {ch.number}: {ch.title}
                    </h2>
                    <p className="mt-0.5 text-xs font-bold text-amber-800">
                      {QUEST_THEMES[ch.theme].zoneName}
                    </p>
                    <p className="mt-1 line-clamp-2 text-xs font-medium text-slate-600">
                      {ch.blurb}
                    </p>

                    <div className="mt-3 flex items-center justify-between gap-3 border-t border-amber-300/60 pt-2.5">
                      <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-amber-200/80 p-0.5">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#8ce639] to-[#46b814] transition-[width] duration-300"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#d41647] transition-transform group-hover:translate-x-0.5">
                        {ch.unlocked ? "Terokai Pulau" : "Lihat Laluan"}
                        <ArrowRight size={14} aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </button>
              </div>
            );
          })}
        </div>

        {curriculum.passedCheckpoints === curriculum.totalCheckpoints &&
          curriculum.totalCheckpoints > 0 && (
            <div className="relative z-20 mx-auto mt-8 flex max-w-2xl items-center gap-3 rounded-2xl border-2 border-lime-300 bg-lime-50/95 p-4 text-lime-950 shadow-lg">
              <Award
                size={32}
                className="shrink-0 text-lime-700"
                aria-hidden="true"
              />
              <div>
                <div className="font-extrabold">
                  Semua Stesen Kepulauan Tingkatan {curriculum.form} Berjaya Ditawan!
                </div>
                <p className="text-xs font-medium">
                  Syabas! Anda boleh belayar semula ke mana-mana pulau pada bila-bila masa untuk mengumpul 3 bintang penuh.
                </p>
              </div>
            </div>
          )}
      </section>
    </div>
  );
}
