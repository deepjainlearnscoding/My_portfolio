"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { PORTFOLIO_DATA, type SkillItem } from "@/game/data/portfolio";

interface InventoryPanelProps {
  initialStationId: string;
  onClose: () => void;
}

const STATUS_BADGE: Record<SkillItem["status"], string> = {
  Core: "bg-[#344B35] text-[#E9E0C8]",
  "Active Focus": "bg-[#788C50] text-[#E9E0C8]",
  Applied: "bg-[#B58B5B] text-[#1B1917]",
  Exploring: "bg-[#D8C49A] text-[#1B1917] border border-[#1B1917]/40",
};

export function InventoryPanel({ initialStationId, onClose }: InventoryPanelProps) {
  const [activeId, setActiveId] = useState(initialStationId);
  const station =
    PORTFOLIO_DATA.skillStations.find((s) => s.id === activeId) ??
    PORTFOLIO_DATA.skillStations[0];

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
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-sm bg-[#D8C49A] text-[#1B1917] pixel-panel p-5 sm:p-6"
      >
        <div className="flex items-start justify-between gap-4 border-b-2 border-[#1B1917]/25 pb-4 mb-4">
          <div>
            <p className="font-pixel-label text-[11px] text-[#344B35]">
              WORLD 02 · CRAFTING FOREST INVENTORY
            </p>
            <h2 className="font-pixel-display text-base sm:text-lg text-[#1B1917] mt-1">
              {station.stationNumber} — {station.title}
            </h2>
            <p className="text-sm text-[#2D2822] mt-1">{station.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close inventory"
            className="pixel-btn bg-[#E9E0C8] hover:bg-[#B58B5B]/50 p-2 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Station Selector Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-5">
          {PORTFOLIO_DATA.skillStations.map((st) => {
            const active = st.id === station.id;
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => setActiveId(st.id)}
                className={`pixel-btn px-3 py-2 text-left cursor-pointer ${
                  active
                    ? "bg-[#344B35] text-[#E9E0C8]"
                    : "bg-[#E9E0C8] hover:bg-[#E9E0C8]/80 text-[#1B1917]"
                }`}
              >
                <span className="font-pixel-label text-[10px] block opacity-80">
                  {st.stationNumber}
                </span>
                <span className="font-pixel-label text-xs block truncate mt-0.5">
                  {st.objectLabel}
                </span>
              </button>
            );
          })}
        </div>

        {/* Inventory Slots */}
        <div className="bg-[#B58B5B]/40 border-2 border-[#1B1917] p-3 sm:p-4">
          <div className="grid sm:grid-cols-2 gap-3">
            {station.items.map((item) => (
              <div
                key={item.name}
                className="bg-[#E9E0C8] border-2 border-[#1B1917] p-3.5 flex flex-col justify-between gap-2 shadow-[inset_0_-2px_0_rgba(27,25,23,0.15)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-pixel-label text-sm font-bold text-[#1B1917]">
                    {item.name}
                  </span>
                  <span
                    className={`font-pixel-label text-[10px] px-2 py-0.5 ${STATUS_BADGE[item.status]}`}
                  >
                    {item.status}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#2D2822] leading-snug">{item.note}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[#2D2822]">
          <p className="font-medium">
            Status tags reflect honest practical usage and current study focus—no arbitrary skill bars.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="pixel-btn bg-[#344B35] hover:bg-[#415e42] text-[#E9E0C8] px-4 py-2 font-pixel-label text-xs cursor-pointer"
          >
            BACK TO FOREST
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
