"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Compass, Play, SkipForward, Volume2, VolumeX } from "lucide-react";
import { PORTFOLIO_DATA } from "@/game/data/portfolio";

interface IntroOverlayProps {
  muted: boolean;
  resumeCheckpointName?: string | null;
  onToggleMute: () => void;
  onStartAdventure: () => void;
  onResumeCheckpoint?: () => void;
  onSkipIntro: () => void;
  onOpenMap: () => void;
}

export function IntroOverlay({
  muted,
  resumeCheckpointName,
  onToggleMute,
  onStartAdventure,
  onResumeCheckpoint,
  onSkipIntro,
  onOpenMap,
}: IntroOverlayProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-40 flex items-center justify-center p-4 bg-gradient-to-b from-[#1b1917]/35 via-[#1b1917]/25 to-[#1b1917]/70"
    >
      <motion.div
        initial={{ y: 16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-2xl rounded-sm bg-[#E9E0C8]/95 text-[#1B1917] pixel-panel p-6 sm:p-8"
      >
        <div className="flex items-center justify-between gap-3 mb-5 border-b-2 border-[#B58B5B]/45 pb-4">
          <div className="flex items-center gap-3">
            <Image
              src="/assets/characters/deep-portrait.png"
              alt="Deep pixel character portrait"
              width={48}
              height={48}
              unoptimized
              className="w-12 h-12 pixelated border-2 border-[#1B1917] bg-[#344B35]"
            />
            <div>
              <p className="font-pixel-label text-[11px] tracking-wider text-[#344B35]">
                {PORTFOLIO_DATA.brand.edition}
              </p>
              <h1 className="font-pixel-display text-lg sm:text-2xl text-[#1B1917] mt-1">
                {PORTFOLIO_DATA.brand.title}
              </h1>
            </div>
          </div>

          <button
            type="button"
            onClick={onToggleMute}
            aria-label={muted ? "Enable retro audio" : "Mute retro audio"}
            className="pixel-btn bg-[#D8C49A] hover:bg-[#B58B5B]/40 text-[#1B1917] px-3 py-2 flex items-center gap-2 font-pixel-label text-xs cursor-pointer"
          >
            {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            <span className="hidden sm:inline">{muted ? "SFX OFF" : "SFX ON"}</span>
          </button>
        </div>

        <div className="space-y-2.5 mb-6">
          <p className="text-base sm:text-lg font-bold text-[#344B35]">
            &ldquo;{PORTFOLIO_DATA.brand.taglinePrimary}&rdquo;
          </p>
          <p className="text-sm sm:text-base text-[#2E2A25] leading-relaxed">
            &ldquo;{PORTFOLIO_DATA.brand.taglineSecondary}&rdquo;
          </p>
          <p className="text-xs font-pixel-label text-[#788C50] pt-1">
            {PORTFOLIO_DATA.brand.motto}
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-6 bg-[#D8C49A]/60 border-2 border-[#B58B5B] p-3 text-xs">
          <div>
            <span className="font-pixel-label text-[#344B35] block">A / D / ARROWS</span>
            <span className="text-[#2E2A25]">Move left & right</span>
          </div>
          <div>
            <span className="font-pixel-label text-[#344B35] block">SPACE</span>
            <span className="text-[#2E2A25]">Jump platforms</span>
          </div>
          <div>
            <span className="font-pixel-label text-[#344B35] block">E KEY</span>
            <span className="text-[#2E2A25]">Interact nearby</span>
          </div>
          <div>
            <span className="font-pixel-label text-[#344B35] block">ESC</span>
            <span className="text-[#2E2A25]">Pause & World Map</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
          <button
            type="button"
            onClick={onStartAdventure}
            className="pixel-btn flex-1 min-w-[180px] bg-[#344B35] hover:bg-[#3f5b40] text-[#E9E0C8] px-5 py-3.5 font-pixel-label text-sm flex items-center justify-center gap-2.5 cursor-pointer"
          >
            <Play className="w-4 h-4 fill-current" />
            START ADVENTURE
          </button>

          {resumeCheckpointName && onResumeCheckpoint && (
            <button
              type="button"
              onClick={onResumeCheckpoint}
              className="pixel-btn bg-[#B58B5B] hover:bg-[#a17a4d] text-[#1B1917] px-4 py-3.5 font-pixel-label text-xs flex items-center justify-center gap-2 cursor-pointer"
            >
              RESUME: {resumeCheckpointName.toUpperCase()}
            </button>
          )}

          <button
            type="button"
            onClick={onOpenMap}
            className="pixel-btn bg-[#788C50] hover:bg-[#697c44] text-[#E9E0C8] px-4 py-3.5 font-pixel-label text-xs flex items-center justify-center gap-2 cursor-pointer"
          >
            <Compass className="w-4 h-4" />
            WORLD MAP
          </button>

          <button
            type="button"
            onClick={onSkipIntro}
            className="pixel-btn bg-[#D8C49A] hover:bg-[#c8b285] text-[#1B1917] px-4 py-3.5 font-pixel-label text-xs flex items-center justify-center gap-2 cursor-pointer"
          >
            <SkipForward className="w-4 h-4" />
            SKIP INTRO
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
