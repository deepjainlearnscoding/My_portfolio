"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { GraduationCap, Sparkles, X } from "lucide-react";
import { PORTFOLIO_DATA } from "@/game/data/portfolio";

interface DialogueBoxProps {
  mode: "about" | "sign-welcome" | "sign-east" | "sign-guild" | "npc-guild" | "duck";
  onClose: () => void;
  onOpenGuildHall?: () => void;
}

export function DialogueBox({ mode, onClose, onOpenGuildHall }: DialogueBoxProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1B1917]/65"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: 14, scale: 0.98 }}
        animate={{ y: 0, scale: 1 }}
        exit={{ y: 10, scale: 0.98 }}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        className="w-full max-w-2xl max-h-[84vh] overflow-y-auto rounded-sm bg-[#E9E0C8] text-[#1B1917] pixel-panel p-4 sm:p-6"
      >
        <div className="flex items-start justify-between gap-4 border-b-2 border-[#B58B5B]/50 pb-4 mb-5">
          <div className="flex items-center gap-3.5">
            <Image
              src={
                mode === "duck"
                  ? "/assets/objects/duck.png"
                  : mode === "npc-guild"
                  ? "/assets/characters/guild-npc-portrait.png"
                  : "/assets/characters/deep-portrait.png"
              }
              alt={
                mode === "duck"
                  ? "Golden rubber duck"
                  : mode === "npc-guild"
                  ? "Guild colleague portrait"
                  : "Deep portrait"
              }
              width={52}
              height={52}
              unoptimized
              className="w-13 h-13 pixelated border-2 border-[#1B1917] bg-[#344B35] p-1"
            />
            <div>
              <span className="font-pixel-label text-[11px] uppercase text-[#788C50]">
                {mode === "about"
                  ? "WORLD 01 · DEEP'S COTTAGE"
                  : mode === "duck"
                  ? "SECRET EASTER EGG"
                  : mode === "npc-guild"
                  ? "WORLD 05 · GUILD COLLEAGUE"
                  : mode === "sign-guild"
                  ? "WORLD 05 · ENTRANCE SIGN"
                  : "SPAWN VILLAGE SIGNPOST"}
              </span>
              <h2 className="font-pixel-display text-base sm:text-lg text-[#1B1917] mt-1">
                {mode === "about"
                  ? `HI, I'M ${PORTFOLIO_DATA.about.name.toUpperCase()}`
                  : mode === "duck"
                  ? "RUBBER DUCK DEBUGGER"
                  : mode === "npc-guild"
                  ? PORTFOLIO_DATA.guildHall.npcName.toUpperCase()
                  : mode === "sign-guild"
                  ? "THE GUILD HALL"
                  : mode === "sign-welcome"
                  ? "WELCOME TO DEEP'S WORLD"
                  : "EASTWARD TO CRAFTING FOREST"}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialogue"
            className="pixel-btn bg-[#D8C49A] hover:bg-[#B58B5B]/60 p-2 text-[#1B1917] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {mode === "about" && (
          <div className="space-y-5 text-sm sm:text-base leading-relaxed text-[#25221E]">
            <div className="flex items-start gap-3 bg-[#D8C49A]/55 border-2 border-[#B58B5B] p-3.5">
              <GraduationCap className="w-5 h-5 text-[#344B35] shrink-0 mt-0.5" />
              <div>
                <p className="font-pixel-label text-xs text-[#344B35]">EDUCATION</p>
                <p className="font-semibold text-[#1B1917] mt-0.5">
                  {PORTFOLIO_DATA.about.education}
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {PORTFOLIO_DATA.about.introParagraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <div>
              <h3 className="font-pixel-label text-xs text-[#344B35] mb-2.5 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#788C50]" />
                CORE INTERESTS
              </h3>
              <ul className="grid sm:grid-cols-2 gap-2">
                {PORTFOLIO_DATA.about.interests.map((interest) => (
                  <li
                    key={interest}
                    className="bg-[#D8C49A]/45 border border-[#B58B5B] px-3 py-2 text-sm font-medium"
                  >
                    {interest}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-pixel-label text-xs text-[#344B35] mb-2.5">
                CURRENT LEARNING JOURNEY
              </h3>
              <div className="space-y-2">
                {PORTFOLIO_DATA.about.learningJourney.map((step) => (
                  <div
                    key={step.phase}
                    className="bg-[#344B35]/8 border-l-4 border-[#344B35] px-3.5 py-2.5"
                  >
                    <p className="font-pixel-label text-[11px] text-[#344B35]">{step.phase}</p>
                    <p className="text-sm text-[#25221E] mt-0.5">{step.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {mode === "sign-welcome" && (
          <div className="space-y-3 text-sm sm:text-base text-[#25221E]">
            <p>
              Welcome to <strong>Spawn Village</strong>! Step inside Deep&apos;s wooden cottage just
              ahead to read about his background, degree, and learning journey.
            </p>
            <p>
              Keep exploring east to visit <strong>Crafting Forest</strong> (Skills),{" "}
              <strong>Project Mines</strong> (Featured Work),{" "}
              <strong>Achievement Mountain</strong> (Milestones),{" "}
              <strong>The Guild Hall</strong> (EvoDoc Experience), and the{" "}
              <strong>Contact Portal</strong>—or open the <strong>World Map</strong> anytime to
              fast-travel.
            </p>
          </div>
        )}

        {mode === "sign-east" && (
          <div className="space-y-3 text-sm sm:text-base text-[#25221E]">
            <p>
              Ahead lies the <strong>Crafting Forest</strong>—home to four interactive stations
              covering Programming, AI/ML, Web Development, and Tools.
            </p>
            <p className="text-xs font-pixel-label text-[#344B35]">
              TIP: Look up on the wooden canopy platforms for hidden code gems!
            </p>
          </div>
        )}

        {mode === "sign-guild" && (
          <div className="space-y-3 text-sm sm:text-base text-[#25221E]">
            <p className="font-pixel-label text-xs text-[#344B35]">
              &ldquo;{PORTFOLIO_DATA.guildHall.signTitle}&rdquo;
            </p>
            <p>{PORTFOLIO_DATA.guildHall.signBody}</p>
          </div>
        )}

        {mode === "npc-guild" && (
          <div className="space-y-4 text-sm sm:text-base text-[#25221E]">
            <p className="bg-[#D8C49A]/55 border-l-4 border-[#B58B5B] p-3.5 leading-relaxed">
              &ldquo;{PORTFOLIO_DATA.guildHall.npcDialogue}&rdquo;
            </p>
            <p className="text-xs sm:text-sm text-[#4A4338]">
              Explore the Guild Hall building or the wooden Mission Board nearby to see Deep&apos;s
              Outreach Lead experience at EvoDoc and the EvoDoc / EvoCare / EvoDev ecosystem.
            </p>
          </div>
        )}

        {mode === "duck" && (
          <div className="space-y-3 text-sm sm:text-base text-[#25221E]">
            <p className="font-semibold text-[#344B35]">*SQUEAK!* 🦆</p>
            <p>
              You found the legendary <strong>Golden Rubber Duck</strong> perched high in Crafting
              Forest! Every complex bug eventually surrenders when explained calmly to a pixel duck.
            </p>
            <p className="font-pixel-label text-xs text-[#788C50]">
              EASTER EGG ACHIEVEMENT UNLOCKED: RUBBER DUCK DEBUGGER
            </p>
          </div>
        )}

        <div className="mt-6 flex flex-wrap justify-end gap-2.5">
          {(mode === "npc-guild" || mode === "sign-guild") && onOpenGuildHall && (
            <button
              type="button"
              onClick={onOpenGuildHall}
              className="pixel-btn bg-[#788C50] hover:bg-[#677a43] text-[#E9E0C8] px-4 py-2.5 font-pixel-label text-xs cursor-pointer"
            >
              OPEN EVODOC GUILD BOARD
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="pixel-btn bg-[#344B35] hover:bg-[#415e42] text-[#E9E0C8] px-5 py-2.5 font-pixel-label text-xs cursor-pointer"
          >
            CONTINUE ADVENTURE
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
