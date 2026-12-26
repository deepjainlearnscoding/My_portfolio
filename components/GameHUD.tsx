"use client";

import Link from "next/link";
import {
  FileText,
  Gem,
  Map as MapIcon,
  Pause,
  LayoutGrid,
  Volume2,
  VolumeX,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { PORTFOLIO_DATA } from "@/game/data/portfolio";
import type { GameStateSnapshot, InteractionTarget } from "@/game/events";

interface GameHUDProps {
  snapshot: GameStateSnapshot;
  muted: boolean;
  onToggleMute: () => void;
  onOpenPause: () => void;
  onOpenMap: () => void;
  onOpenPortfolioView: () => void;
  onTriggerPrompt: (target: InteractionTarget) => void;
}

export function GameHUD({
  snapshot,
  muted,
  onToggleMute,
  onOpenPause,
  onOpenMap,
  onOpenPortfolioView,
  onTriggerPrompt,
}: GameHUDProps) {
  const { currentWorld, progressPercent, collectedIds, activePrompt, latestCheckpoint } = snapshot;

  return (
    <div className="pointer-events-none fixed inset-0 z-20 flex flex-col justify-between p-3 sm:p-4">
      {/* Top Bar */}
      <div className="flex flex-wrap items-start justify-between gap-2">
        {/* Top-left: Logo + World indicator */}
        <div className="pointer-events-auto flex flex-wrap items-center gap-2">
          <div className="bg-[#344B35]/95 border-2 border-[#1B1917] px-3 py-2 shadow-[0_3px_0_#1B1917]">
            <span className="font-pixel-display text-[11px] sm:text-xs text-[#E9E0C8] tracking-wide">
              DEEP&apos;S WORLD
            </span>
          </div>

          <button
            type="button"
            onClick={onOpenMap}
            className="pixel-btn bg-[#E9E0C8]/95 hover:bg-[#D8C49A] text-[#1B1917] px-3 py-1.5 flex items-center gap-2 cursor-pointer"
            title="Open World Map to fast-travel"
          >
            <MapIcon className="w-3.5 h-3.5 text-[#344B35]" />
            <span className="font-pixel-label text-[11px] text-[#344B35]">
              {currentWorld.code}: {currentWorld.name}
            </span>
          </button>
        </div>

        {/* Top-right: Quick links & controls */}
        <div className="pointer-events-auto flex flex-wrap items-center gap-1.5 sm:gap-2">
          <Link
            href={PORTFOLIO_DATA.contact.resumePath}
            className="pixel-btn bg-[#E9E0C8]/95 hover:bg-[#D8C49A] text-[#1B1917] px-2.5 py-1.5 font-pixel-label text-[11px] flex items-center gap-1.5"
          >
            <FileText className="w-3.5 h-3.5 text-[#344B35]" />
            <span className="hidden sm:inline">RESUME</span>
          </Link>

          <a
            href={PORTFOLIO_DATA.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="pixel-btn bg-[#E9E0C8]/95 hover:bg-[#D8C49A] text-[#1B1917] px-2.5 py-1.5 font-pixel-label text-[11px] flex items-center gap-1.5"
            aria-label="GitHub profile"
          >
            <GithubIcon className="w-3.5 h-3.5 text-[#344B35]" />
            <span className="hidden md:inline">GITHUB</span>
          </a>

          <a
            href={PORTFOLIO_DATA.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="pixel-btn bg-[#E9E0C8]/95 hover:bg-[#D8C49A] text-[#1B1917] px-2.5 py-1.5 font-pixel-label text-[11px] flex items-center gap-1.5"
            aria-label="LinkedIn profile"
          >
            <LinkedinIcon className="w-3.5 h-3.5 text-[#344B35]" />
            <span className="hidden md:inline">LINKEDIN</span>
          </a>

          <button
            type="button"
            onClick={onOpenPortfolioView}
            className="pixel-btn bg-[#D8C49A] hover:bg-[#B58B5B]/60 text-[#1B1917] px-2.5 py-1.5 font-pixel-label text-[11px] flex items-center gap-1.5 cursor-pointer"
            title="Switch to clean non-game portfolio mode"
          >
            <LayoutGrid className="w-3.5 h-3.5 text-[#344B35]" />
            <span className="hidden lg:inline">PORTFOLIO VIEW</span>
          </button>

          <button
            type="button"
            onClick={onToggleMute}
            aria-label={muted ? "Unmute sound" : "Mute sound"}
            className="pixel-btn bg-[#E9E0C8]/95 hover:bg-[#D8C49A] text-[#1B1917] px-2.5 py-1.5 flex items-center gap-1 font-pixel-label text-[11px] cursor-pointer"
          >
            {muted ? (
              <VolumeX className="w-3.5 h-3.5 text-[#B84A39]" />
            ) : (
              <Volume2 className="w-3.5 h-3.5 text-[#344B35]" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenPause}
            aria-label="Open pause menu"
            className="pixel-btn bg-[#344B35] hover:bg-[#415e42] text-[#E9E0C8] px-3 py-1.5 font-pixel-label text-[11px] flex items-center gap-1.5 cursor-pointer"
          >
            <Pause className="w-3.5 h-3.5" />
            <span>PAUSE</span>
          </button>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="flex flex-col gap-2">
        {/* Active interaction prompt pill */}
        {activePrompt && (
          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => onTriggerPrompt(activePrompt)}
              className="pointer-events-auto pixel-btn bg-[#E9E0C8] hover:bg-[#D8C49A] text-[#1B1917] px-4 py-2 font-pixel-label text-xs flex items-center gap-2 cursor-pointer"
            >
              <span className="inline-block w-2 h-2 bg-[#788C50]" />
              {activePrompt.promptText}
            </button>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2">
          {/* Desktop movement instructions */}
          <div className="hidden lg:flex items-center gap-3 bg-[#1B1917]/85 border-2 border-[#788C50] px-3 py-1.5 text-[11px] text-[#E9E0C8] font-pixel-label">
            <span>[A/D] MOVE</span>
            <span className="text-[#788C50]">•</span>
            <span>[SPACE] JUMP</span>
            <span className="text-[#788C50]">•</span>
            <span>[E] INTERACT</span>
            <span className="text-[#788C50]">•</span>
            <span>[ESC] MENU</span>
          </div>

          {/* World Progress + Gems + Checkpoint */}
          <div className="pointer-events-auto ml-auto flex items-center gap-3 bg-[#1B1917]/88 border-2 border-[#B58B5B] px-3 py-1.5 text-[11px] text-[#E9E0C8] font-pixel-label">
            <div className="flex items-center gap-2">
              <span className="text-[#D8C49A] hidden sm:inline">{currentWorld.purpose}</span>
              <div className="w-20 sm:w-28 h-2.5 bg-[#344B35] border border-[#E9E0C8]/40 overflow-hidden">
                <div
                  className="h-full bg-[#788C50] transition-all duration-150"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <span>{progressPercent}%</span>
            </div>

            <div className="flex items-center gap-1 text-[#F5CE6C]" title="Hidden Code Gems">
              <Gem className="w-3.5 h-3.5" />
              <span>
                {collectedIds.length}/{PORTFOLIO_DATA.collectibles.length}
              </span>
            </div>

            {latestCheckpoint && (
              <span className="hidden md:inline text-[#96AC68]" title="Active session checkpoint">
                CP: {latestCheckpoint.worldName}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
