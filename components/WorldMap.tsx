"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Compass, MapPin, X } from "lucide-react";
import { WORLD_ZONES, type WorldId } from "@/game/data/worlds";

interface WorldMapProps {
  currentWorldId: WorldId;
  visitedWorlds: WorldId[];
  onFastTravel: (worldId: WorldId) => void;
  onClose: () => void;
}

export function WorldMap({
  currentWorldId,
  visitedWorlds,
  onFastTravel,
  onClose,
}: WorldMapProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1B1917]/75"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: 14, scale: 0.98 }}
        animate={{ y: 0, scale: 1 }}
        exit={{ y: 10, scale: 0.98 }}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        className="w-full max-w-4xl max-h-[88vh] overflow-y-auto rounded-sm bg-[#E9E0C8] text-[#1B1917] pixel-panel p-5 sm:p-7"
      >
        <div className="flex items-start justify-between gap-4 border-b-2 border-[#B58B5B]/50 pb-4 mb-5">
          <div>
            <p className="font-pixel-label text-[11px] text-[#344B35] flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5" />
              FAST-TRAVEL NAVIGATION
            </p>
            <h2 className="font-pixel-display text-base sm:text-xl text-[#1B1917] mt-1">
              WORLD MAP — DEEP&apos;S WORLD
            </h2>
            <p className="text-sm text-[#2D2822] mt-1">
              Select any region below to warp directly there, or continue walking east on foot.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close world map"
            className="pixel-btn bg-[#D8C49A] hover:bg-[#B58B5B]/50 p-2 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {WORLD_ZONES.map((zone) => {
            const isCurrent = zone.id === currentWorldId;
            const isVisited = visitedWorlds.includes(zone.id);

            return (
              <button
                key={zone.id}
                type="button"
                onClick={() => onFastTravel(zone.id)}
                className={`pixel-btn text-left p-4 flex flex-col justify-between gap-3 cursor-pointer ${
                  isCurrent
                    ? "bg-[#344B35] text-[#E9E0C8]"
                    : "bg-[#D8C49A]/65 hover:bg-[#D8C49A] text-[#1B1917]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-pixel-label text-[10px] ${
                        isCurrent ? "text-[#D8C49A]" : "text-[#344B35]"
                      }`}
                    >
                      {zone.code}
                    </span>
                    {isCurrent ? (
                      <span className="inline-flex items-center gap-1 font-pixel-label text-[10px] bg-[#788C50] text-[#E9E0C8] px-2 py-0.5">
                        <MapPin className="w-3 h-3" />
                        HERE
                      </span>
                    ) : isVisited ? (
                      <span className="inline-flex items-center gap-1 font-pixel-label text-[10px] text-[#344B35]">
                        <CheckCircle2 className="w-3 h-3" />
                        VISITED
                      </span>
                    ) : null}
                  </div>

                  <h3 className="font-pixel-label text-sm font-bold mt-1.5">{zone.name}</h3>
                  <p
                    className={`text-xs mt-1 ${
                      isCurrent ? "text-[#E9E0C8]/90" : "text-[#2D2822]"
                    }`}
                  >
                    {zone.subtitle}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-current/15">
                  <span className="font-pixel-label text-[10px] opacity-85">
                    {zone.purpose}
                  </span>
                  <span className="font-pixel-label text-[10px] underline">WARP →</span>
                </div>
              </button>
            );
          })}
        </div>
      </motion.div>
    </motion.div>
  );
}
