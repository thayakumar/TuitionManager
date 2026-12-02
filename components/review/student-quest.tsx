"use client";

import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  Crown,
  MapPin,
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
  TreasureChest3D,
} from "./quest-art";
import { questSfx, useQuestAudio } from "@/lib/review/sfx";
import type {
  ActiveSessionPayload,
  StudentMapPayload,
} from "@/lib/review/service";
import type { ThemeId } from "@/lib/review/types";

const CHAPTER_LANDMARKS: Record<
  ThemeId,
  {
    zoneName: string;
    heroIsland: string;
    secondaryIsland: string;
  }
> = {
  meadow: {
    zoneName: "Kepulauan Air Terjun Zamrud",
    heroIsland: "/quest-map/island-waterfall.webp",
    secondaryIsland: "/quest-map/island-hut.webp",
  },
  lagoon: {
    zoneName: "Teluk Gunung Berapi & Karang",
    heroIsland: "/quest-map/island-volcano.webp",
    secondaryIsland: "/quest-map/island-twinbay.webp",
  },
  frost: {
    zoneName: "Perairan Teluk Batu Tengkorak",
    heroIsland: "/quest-map/island-skullcove.webp",
    secondaryIsland: "/quest-map/island-lighthouse.webp",
  },
  candy: {
    zoneName: "Pelabuhan Rumah Api Suria",
    heroIsland: "/quest-map/island-lighthouse.webp",
    secondaryIsland: "/quest-map/island-hut.webp",
  },
  desert: {
    zoneName: "Pantai Pondok Tropika",
    heroIsland: "/quest-map/island-hut.webp",
    secondaryIsland: "/quest-map/island-twinbay.webp",
  },
  volcano: {
    zoneName: "Kepulauan Lagun Kembar",
    heroIsland: "/quest-map/island-twinbay.webp",
    secondaryIsland: "/quest-map/island-volcano.webp",
  },
};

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
    const landmark = CHAPTER_LANDMARKS[activeChapter.theme];
    const currentOpenIdx = activeChapter.checkpoints.findIndex(
      (c) => c.unlocked && !c.passed,
    );

    // Susunan S-curve 3-lajur pada skrin lebar seperti laluan pulau dalam image_2.png
    const desktopPlacement = (idx: number) => {
      const row = Math.floor(idx / 3);
      const colInRow = idx % 3;
      const reversed = row % 2 === 1;
      const col = reversed ? 3 - colInRow : colInRow + 1;
      const colClass =
        col === 1
          ? "lg:col-start-1"
          : col === 2
            ? "lg:col-start-2"
            : "lg:col-start-3";
      const waveOffset =
        colInRow === 1 ? "lg:translate-y-4" : reversed ? "lg:translate-y-1" : "lg:-translate-y-2";
      return `${colClass} ${waveOffset}`;
    };

    const mobileZigZag = [
      "mr-auto ml-2 sm:ml-6",
      "mx-auto",
      "ml-auto mr-2 sm:mr-6",
      "mx-auto",
    ];

    return (
      <section
        aria-label={`Peta kepulauan Bab ${activeChapter.number}`}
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
            Stesen {activeChapter.number} • {landmark.zoneName}
          </p>

          <div className="mt-3 inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 rounded-2xl border border-cyan-100/55 bg-sky-950/60 px-4 py-2 text-[11px] font-bold text-cyan-50 backdrop-blur-xs sm:rounded-full sm:py-1.5">
            <span className="inline-flex items-center gap-1.5">
              <span className="size-3 rounded-full border border-purple-200 bg-[#9f3cff]" />
              Ungu: Lulus (≥{curriculum.passPercent}%)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-3 rounded-full border border-pink-200 bg-[#f53565]" />
              Merah Jambu: Sedia Dimainkan
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-3 rounded-full border border-slate-300 bg-[#737880]" />
              Kelabu: Terkunci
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

        {/* Pentas Lautan Kepulauan dengan Pulau Hiasan 3D & Pulau Pasir Batu Loncatan */}
        <div className="relative z-10 min-h-[540px] py-4 sm:py-6">
          {/* Pulau Mercu Tanda 3D yang Mengelilingi Teluk (seperti image_2.png) */}
          <img
            src={landmark.heroIsland}
            alt=""
            aria-hidden="true"
            draggable={false}
            className="quest-island-bob pointer-events-none absolute -top-4 -left-6 hidden w-56 select-none opacity-95 drop-shadow-[0_18px_22px_rgba(6,52,94,0.38)] xl:block"
          />
          <img
            src="/quest-map/island-skullcove.webp"
            alt=""
            aria-hidden="true"
            draggable={false}
            className="pointer-events-none absolute top-1/3 -right-6 hidden w-48 select-none opacity-95 drop-shadow-[0_16px_20px_rgba(6,52,94,0.35)] xl:block"
          />
          <img
            src="/quest-map/prop-sailboat.webp"
            alt=""
            aria-hidden="true"
            draggable={false}
            className="quest-boat-bob pointer-events-none absolute bottom-6 left-4 hidden w-28 select-none drop-shadow-[0_12px_16px_rgba(6,52,94,0.34)] lg:block"
          />
          <img
            src={landmark.secondaryIsland}
            alt=""
            aria-hidden="true"
            draggable={false}
            className="pointer-events-none absolute right-2 -bottom-4 hidden w-48 select-none opacity-95 drop-shadow-[0_16px_20px_rgba(6,52,94,0.35)] xl:block"
          />

          {/* Senarai Pulau Pasir & Butang Silinder 3D (1..N) */}
          <ol className="relative z-10 mx-auto flex max-w-4xl flex-col gap-6 lg:grid lg:grid-flow-row-dense lg:grid-cols-3 lg:gap-x-8 lg:gap-y-10 xl:max-w-3xl">
            {activeChapter.checkpoints.map((cp, idx) => {
              const isCurrent = idx === currentOpenIdx;
              const isLoading = loadingCp === cp.checkpointId;
              const puckVariant: "purple" | "coral" | "locked" = !cp.unlocked
                ? "locked"
                : cp.passed
                  ? "purple"
                  : "coral";
              const sandbarSrc = cp.boss
                ? "/quest-map/island-twinbay.webp"
                : idx % 2 === 0
                  ? "/quest-map/sandbar-pure.webp"
                  : "/quest-map/sandbar-grass.webp";

              return (
                <li
                  key={cp.checkpointId}
                  className={`w-60 sm:w-64 lg:mx-auto lg:w-full lg:max-w-[235px] ${
                    mobileZigZag[idx % mobileZigZag.length]
                  } ${desktopPlacement(idx)}`}
                >
                  <button
                    type="button"
                    disabled={!cp.unlocked || isLoading}
                    onClick={() => startCheckpoint(cp.checkpointId)}
                    className={`quest-step-node group relative flex w-full cursor-pointer flex-col items-center text-center focus-visible:outline-2 focus-visible:outline-amber-300 disabled:cursor-not-allowed ${
                      !cp.unlocked ? "opacity-90" : ""
                    }`}
                  >
                    {/* Penanda Terapung pada Checkpoint Semasa */}
                    {isCurrent && (
                      <span className="quest-pin-marker relative z-30 -mb-2 inline-flex items-center gap-1 rounded-full border-2 border-amber-950 bg-amber-300 px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-amber-950 shadow-md">
                        <MapPin size={12} aria-hidden="true" />
                        Anda Di Sini
                      </span>
                    )}

                    {/* Pulau Pasir 3D + Butang Silinder 3D (1, 2, 3...) di Atas Pasir */}
                    <span className="relative flex h-30 w-48 items-center justify-center sm:h-32 sm:w-52">
                      <img
                        src={sandbarSrc}
                        alt=""
                        aria-hidden="true"
                        draggable={false}
                        className={`pointer-events-none absolute inset-x-0 bottom-0 mx-auto select-none object-contain drop-shadow-[0_10px_14px_rgba(6,52,94,0.3)] ${
                          cp.boss ? "h-28 w-48" : "h-24 w-44 sm:h-25 sm:w-48"
                        } ${!cp.unlocked ? "grayscale-[0.35] brightness-95" : ""}`}
                      />

                      <span className="relative z-10 -translate-y-2 flex items-center gap-1.5">
                        <LevelPuck3D
                          number={idx + 1}
                          variant={puckVariant}
                          isCurrent={isCurrent}
                          loading={isLoading}
                        />
                        {cp.boss && (
                          <span className="-ml-2 translate-y-1">
                            <TreasureChest3D
                              state={
                                !cp.unlocked
                                  ? "locked"
                                  : cp.passed
                                    ? "opened"
                                    : "ready"
                              }
                              size={46}
                            />
                          </span>
                        )}
                      </span>
                    </span>

                    {/* Bintang 3D di Bawah Pulau Pasir */}
                    {cp.unlocked && (
                      <span className="relative z-20 -mt-2 mb-1">
                        <StarTrio3D stars={cp.stars} size={17} />
                      </span>
                    )}

                    {/* Papan Nama Kompak Terapung untuk Sub-Bab */}
                    <span
                      className={`relative z-20 w-full rounded-2xl border-2 px-3 py-2 shadow-md transition-transform duration-150 group-hover:scale-[1.02] ${
                        !cp.unlocked
                          ? "border-slate-300/80 bg-slate-900/65 text-slate-100 backdrop-blur-xs"
                          : cp.boss
                            ? "border-amber-300 bg-gradient-to-b from-[#fffef5] to-[#fde68a] text-amber-950"
                            : "border-cyan-100/90 bg-white/94 text-slate-900"
                      }`}
                    >
                      <span className="flex items-center justify-center gap-1.5 text-[11px] font-extrabold">
                        <span
                          className={`rounded-md px-1.5 py-0.5 font-mono ${
                            !cp.unlocked
                              ? "bg-slate-700 text-slate-200"
                              : cp.passed
                                ? "bg-[#9f3cff] text-white"
                                : "bg-[#f53565] text-white"
                          }`}
                        >
                          {cp.boss ? (
                            <span className="inline-flex items-center gap-0.5">
                              <Crown size={11} aria-hidden="true" />
                              {cp.code}
                            </span>
                          ) : (
                            cp.code
                          )}
                        </span>
                        <span
                          className={`truncate text-[10px] font-bold ${
                            !cp.unlocked ? "text-cyan-100/80" : "text-sky-800"
                          }`}
                        >
                          {cp.gameName}
                        </span>
                      </span>

                      <span className="mt-1 line-clamp-2 block text-xs font-extrabold leading-snug">
                        {cp.title}
                      </span>

                      <span
                        className={`mt-1 block text-[11px] font-bold tabular-nums ${
                          !cp.unlocked
                            ? "text-cyan-100/80"
                            : cp.passed
                              ? "text-purple-800"
                              : "text-rose-700"
                        }`}
                      >
                        {!cp.unlocked
                          ? `Capai ≥${curriculum.passPercent}% dahulu`
                          : cp.bestScore !== null
                            ? `Terbaik ${cp.bestScore}%`
                            : cp.inProgressAttemptId
                              ? "Sambung Cabaran!"
                              : "Mula! (5–8 min)"}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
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
                ? "Bunyi disenyapkan — tekan untuk hidupkan"
                : "Bunyi aktif — tekan untuk senyapkan"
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
        <div className="relative z-20 mx-auto flex max-w-2xl flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-cyan-100/80 bg-sky-950/68 px-4 py-3 text-white shadow-lg backdrop-blur-xs sm:px-5">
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
                {curriculum.nextCheckpoint.code} —{" "}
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
        {/* Garisan Laluan Pelayaran Berliku Merentasi Laut */}
        <svg
          aria-hidden="true"
          viewBox="0 0 800 560"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-10 hidden h-[calc(100%-5rem)] w-[calc(100%-5rem)] md:block"
        >
          <path
            d="M 210 130 C 390 65, 450 205, 595 165 C 675 275, 135 295, 210 415 C 365 495, 465 375, 595 430"
            fill="none"
            stroke="rgba(255, 255, 255, 0.72)"
            strokeWidth="5.5"
            strokeDasharray="12 14"
            strokeLinecap="round"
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
                  className={`quest-island-card quest-step-node group flex w-full cursor-pointer flex-col items-center text-center focus-visible:outline-2 focus-visible:outline-amber-300 ${
                    !ch.unlocked ? "opacity-90" : ""
                  }`}
                >
                  {/* Pulau 3D Sebenar + Butang Nombor Stesen 3D */}
                  <div className="relative flex flex-col items-center">
                    <IsometricIsland
                      theme={ch.theme}
                      stationNumber={ch.number}
                      locked={!ch.unlocked}
                    />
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
