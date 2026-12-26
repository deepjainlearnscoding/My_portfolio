"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Award, BookOpen, CheckCircle2, Clock, Lock, X } from "lucide-react";
import { PORTFOLIO_DATA } from "@/game/data/portfolio";

interface AchievementModalProps {
  initialTab: "achievements" | "journey";
  unlockedIds: string[];
  onClose: () => void;
}

export function AchievementModal({
  initialTab,
  unlockedIds,
  onClose,
}: AchievementModalProps) {
  const [tab, setTab] = useState<"achievements" | "journey">(initialTab);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1B1917]/70"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: 14, scale: 0.98 }}
        animate={{ y: 0, scale: 1 }}
        exit={{ y: 10, scale: 0.98 }}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        className="w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-sm bg-[#E9E0C8] text-[#1B1917] pixel-panel p-5 sm:p-7"
      >
        <div className="flex items-start justify-between gap-4 border-b-2 border-[#B58B5B]/50 pb-4 mb-5">
          <div>
            <p className="font-pixel-label text-[11px] text-[#344B35]">
              WORLD 04 · ACHIEVEMENT MOUNTAIN
            </p>
            <h2 className="font-pixel-display text-base sm:text-xl text-[#1B1917] mt-1">
              {tab === "achievements" ? "ACHIEVEMENT LEDGER" : "EDUCATION & JOURNEY"}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close mountain panel"
            className="pixel-btn bg-[#D8C49A] hover:bg-[#B58B5B]/50 p-2 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-5">
          <button
            type="button"
            onClick={() => setTab("achievements")}
            className={`pixel-btn px-4 py-2 font-pixel-label text-xs flex items-center gap-2 cursor-pointer ${
              tab === "achievements"
                ? "bg-[#344B35] text-[#E9E0C8]"
                : "bg-[#D8C49A] text-[#1B1917]"
            }`}
          >
            <Award className="w-4 h-4" />
            ACHIEVEMENTS
          </button>
          <button
            type="button"
            onClick={() => setTab("journey")}
            className={`pixel-btn px-4 py-2 font-pixel-label text-xs flex items-center gap-2 cursor-pointer ${
              tab === "journey"
                ? "bg-[#344B35] text-[#E9E0C8]"
                : "bg-[#D8C49A] text-[#1B1917]"
            }`}
          >
            <BookOpen className="w-4 h-4" />
            EDUCATION & JOURNEY
          </button>
        </div>

        {tab === "achievements" ? (
          <div className="grid sm:grid-cols-2 gap-3">
            {PORTFOLIO_DATA.achievements.map((ach) => {
              const isUnlocked =
                ach.status === "completed" || unlockedIds.includes(ach.id);
              const isInProgress = !isUnlocked && ach.status === "in_progress";

              return (
                <div
                  key={ach.id}
                  className={`border-2 p-4 ${
                    isUnlocked
                      ? "bg-[#788C50]/20 border-[#344B35]"
                      : isInProgress
                      ? "bg-[#D8C49A]/60 border-[#B58B5B]"
                      : "bg-[#1B1917]/10 border-[#1B1917]/30 opacity-80"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="font-pixel-label text-xs font-bold text-[#1B1917]">
                      {ach.title}
                    </span>
                    {isUnlocked ? (
                      <span className="inline-flex items-center gap-1 font-pixel-label text-[10px] bg-[#344B35] text-[#E9E0C8] px-2 py-0.5">
                        <CheckCircle2 className="w-3 h-3" />
                        COMPLETED
                      </span>
                    ) : isInProgress ? (
                      <span className="inline-flex items-center gap-1 font-pixel-label text-[10px] bg-[#B58B5B] text-[#1B1917] px-2 py-0.5">
                        <Clock className="w-3 h-3" />
                        IN PROGRESS
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 font-pixel-label text-[10px] bg-[#1B1917]/75 text-[#E9E0C8] px-2 py-0.5">
                        <Lock className="w-3 h-3" />
                        LOCKED
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-[#25221E] leading-snug">{ach.description}</p>
                  <p className="text-xs text-[#4A4338] mt-2 border-t border-[#1B1917]/15 pt-1.5">
                    {ach.evidence}
                  </p>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="space-y-3">
            {PORTFOLIO_DATA.educationAndJourney.map((item) => (
              <div
                key={item.title}
                className="bg-[#D8C49A]/55 border-2 border-[#B58B5B] p-4"
              >
                <span className="font-pixel-label text-[11px] text-[#344B35]">
                  {item.period}
                </span>
                <h3 className="text-base font-bold text-[#1B1917] mt-1">{item.title}</h3>
                <p className="text-sm text-[#25221E] mt-1 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        )}

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="pixel-btn bg-[#344B35] hover:bg-[#415e42] text-[#E9E0C8] px-5 py-2.5 font-pixel-label text-xs cursor-pointer"
          >
            RETURN TO MOUNTAIN
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
