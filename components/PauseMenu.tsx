"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Compass,
  FolderGit2,
  LayoutGrid,
  Play,
  Settings,
  SunMoon,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";

interface PauseMenuProps {
  muted: boolean;
  dayNightEnabled: boolean;
  reducedMotion: boolean;
  onToggleMute: () => void;
  onToggleDayNight: () => void;
  onToggleReducedMotion: () => void;
  onResume: () => void;
  onOpenMap: () => void;
  onOpenAllProjects: () => void;
  onExitToPortfolio: () => void;
}

export function PauseMenu({
  muted,
  dayNightEnabled,
  reducedMotion,
  onToggleMute,
  onToggleDayNight,
  onToggleReducedMotion,
  onResume,
  onOpenMap,
  onOpenAllProjects,
  onExitToPortfolio,
}: PauseMenuProps) {
  const [showSettings, setShowSettings] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1B1917]/75"
      onClick={onResume}
    >
      <motion.div
        initial={{ y: 12, scale: 0.98 }}
        animate={{ y: 0, scale: 1 }}
        exit={{ y: 8, scale: 0.98 }}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        className="w-full max-w-md rounded-sm bg-[#E9E0C8] text-[#1B1917] pixel-panel p-6"
      >
        <div className="flex items-center justify-between border-b-2 border-[#B58B5B]/50 pb-3.5 mb-5">
          <div>
            <p className="font-pixel-label text-[10px] text-[#344B35]">GAME PAUSED</p>
            <h2 className="font-pixel-display text-base text-[#1B1917] mt-1">
              ADVENTURE MENU
            </h2>
          </div>
          <button
            type="button"
            onClick={onResume}
            aria-label="Resume game"
            className="pixel-btn bg-[#D8C49A] p-2 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {!showSettings ? (
          <div className="space-y-2.5">
            <button
              type="button"
              onClick={onResume}
              className="pixel-btn w-full bg-[#344B35] hover:bg-[#415e42] text-[#E9E0C8] py-3 px-4 font-pixel-label text-xs flex items-center gap-3 cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" />
              RESUME ADVENTURE
            </button>

            <button
              type="button"
              onClick={onOpenMap}
              className="pixel-btn w-full bg-[#788C50] hover:bg-[#697d45] text-[#E9E0C8] py-3 px-4 font-pixel-label text-xs flex items-center gap-3 cursor-pointer"
            >
              <Compass className="w-4 h-4" />
              WORLD MAP (FAST TRAVEL)
            </button>

            <button
              type="button"
              onClick={onOpenAllProjects}
              className="pixel-btn w-full bg-[#D8C49A] hover:bg-[#c8b387] text-[#1B1917] py-3 px-4 font-pixel-label text-xs flex items-center gap-3 cursor-pointer"
            >
              <FolderGit2 className="w-4 h-4 text-[#344B35]" />
              ALL PROJECTS
            </button>

            <button
              type="button"
              onClick={() => setShowSettings(true)}
              className="pixel-btn w-full bg-[#D8C49A] hover:bg-[#c8b387] text-[#1B1917] py-3 px-4 font-pixel-label text-xs flex items-center gap-3 cursor-pointer"
            >
              <Settings className="w-4 h-4 text-[#344B35]" />
              SETTINGS
            </button>

            <button
              type="button"
              onClick={onExitToPortfolio}
              className="pixel-btn w-full bg-[#B58B5B]/45 hover:bg-[#B58B5B]/70 text-[#1B1917] py-3 px-4 font-pixel-label text-xs flex items-center gap-3 cursor-pointer"
            >
              <LayoutGrid className="w-4 h-4 text-[#344B35]" />
              EXIT TO PORTFOLIO VIEW
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            <button
              type="button"
              onClick={onToggleMute}
              className="pixel-btn w-full bg-[#D8C49A] px-4 py-3 flex items-center justify-between font-pixel-label text-xs cursor-pointer"
            >
              <span className="flex items-center gap-2">
                {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                RETRO AUDIO & SFX
              </span>
              <span className="bg-[#344B35] text-[#E9E0C8] px-2 py-0.5 text-[10px]">
                {muted ? "MUTED" : "ON"}
              </span>
            </button>

            <button
              type="button"
              onClick={onToggleDayNight}
              className="pixel-btn w-full bg-[#D8C49A] px-4 py-3 flex items-center justify-between font-pixel-label text-xs cursor-pointer"
            >
              <span className="flex items-center gap-2">
                <SunMoon className="w-4 h-4" />
                DAY / NIGHT CYCLE
              </span>
              <span className="bg-[#344B35] text-[#E9E0C8] px-2 py-0.5 text-[10px]">
                {dayNightEnabled ? "ON" : "OFF"}
              </span>
            </button>

            <button
              type="button"
              onClick={onToggleReducedMotion}
              className="pixel-btn w-full bg-[#D8C49A] px-4 py-3 flex items-center justify-between font-pixel-label text-xs cursor-pointer"
            >
              <span>REDUCED MOTION</span>
              <span className="bg-[#344B35] text-[#E9E0C8] px-2 py-0.5 text-[10px]">
                {reducedMotion ? "ON" : "OFF"}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setShowSettings(false)}
              className="pixel-btn w-full bg-[#344B35] text-[#E9E0C8] py-2.5 font-pixel-label text-xs cursor-pointer mt-2"
            >
              BACK TO MENU
            </button>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
