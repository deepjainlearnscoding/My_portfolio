"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  ClipboardList,
  Cpu,
  ExternalLink,
  HeartHandshake,
  Network,
  Stethoscope,
  Users,
  X,
} from "lucide-react";
import { PORTFOLIO_DATA, type GuildMission } from "@/game/data/portfolio";

interface GuildHallModalProps {
  initialTab?: "overview" | "missions" | "leadership";
  onClose: () => void;
}

export function GuildHallModal({
  initialTab = "overview",
  onClose,
}: GuildHallModalProps) {
  const [tab, setTab] = useState<"overview" | "missions" | "leadership">(initialTab);
  const [activeMission, setActiveMission] = useState<GuildMission | null>(
    initialTab === "missions" ? PORTFOLIO_DATA.guildHall.missions[0] : null
  );
  const [selectedSkill, setSelectedSkill] = useState(
    PORTFOLIO_DATA.guildHall.leadershipSkills[0]
  );

  const { featuredExperience, ecosystem, missions, leadershipSkills } =
    PORTFOLIO_DATA.guildHall;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1B1917]/75"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: 16, scale: 0.98 }}
        animate={{ y: 0, scale: 1 }}
        exit={{ y: 10, scale: 0.98 }}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        className="w-full max-w-4xl max-h-[84vh] overflow-y-auto rounded-sm bg-[#E9E0C8] text-[#1B1917] pixel-panel p-4 sm:p-6"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b-2 border-[#B58B5B]/55 pb-4 mb-5">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Building2 className="w-4 h-4 text-[#B58B5B]" />
              <span className="font-pixel-label text-[11px] text-[#344B35]">
                WORLD 05 · THE GUILD HALL
              </span>
              <span className="font-pixel-label text-[10px] px-2 py-0.5 bg-[#344B35] text-[#E9E0C8]">
                {featuredExperience.company.toUpperCase()} · {featuredExperience.role.toUpperCase()}
              </span>
            </div>
            <h2 className="font-pixel-display text-base sm:text-xl text-[#1B1917] mt-2">
              THE GUILD HALL — LEADERSHIP & EXPERIENCE
            </h2>
            <p className="font-pixel-label text-xs text-[#788C50] mt-1">
              &ldquo;WHERE IDEAS MEET PEOPLE.&rdquo;
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Guild Hall"
            className="pixel-btn bg-[#D8C49A] hover:bg-[#B58B5B]/60 p-2 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 mb-5">
          <button
            type="button"
            onClick={() => setTab("overview")}
            className={`pixel-btn px-3.5 py-2 font-pixel-label text-xs flex items-center gap-2 cursor-pointer ${
              tab === "overview"
                ? "bg-[#344B35] text-[#E9E0C8]"
                : "bg-[#D8C49A] hover:bg-[#B58B5B]/45 text-[#1B1917]"
            }`}
          >
            <Network className="w-4 h-4" />
            EVODOC & ECOSYSTEM
          </button>

          <button
            type="button"
            onClick={() => setTab("missions")}
            className={`pixel-btn px-3.5 py-2 font-pixel-label text-xs flex items-center gap-2 cursor-pointer ${
              tab === "missions"
                ? "bg-[#344B35] text-[#E9E0C8]"
                : "bg-[#D8C49A] hover:bg-[#B58B5B]/45 text-[#1B1917]"
            }`}
          >
            <ClipboardList className="w-4 h-4" />
            MISSION BOARD
          </button>

          <button
            type="button"
            onClick={() => setTab("leadership")}
            className={`pixel-btn px-3.5 py-2 font-pixel-label text-xs flex items-center gap-2 cursor-pointer ${
              tab === "leadership"
                ? "bg-[#344B35] text-[#E9E0C8]"
                : "bg-[#D8C49A] hover:bg-[#B58B5B]/45 text-[#1B1917]"
            }`}
          >
            <Users className="w-4 h-4" />
            BEYOND CODE
          </button>
        </div>

        {/* TAB 1: EVODOC & CONNECTED ECOSYSTEM */}
        {tab === "overview" && (
          <div className="space-y-6">
            <div className="bg-[#D8C49A]/55 border-2 border-[#B58B5B] p-4 sm:p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="font-pixel-label text-[11px] text-[#344B35]">
                    FEATURED EXPERIENCE
                  </span>
                  <h3 className="text-lg font-bold text-[#1B1917]">
                    {featuredExperience.company} — {featuredExperience.role}
                  </h3>
                </div>
                <span className="font-pixel-label text-[10px] px-2.5 py-1 bg-[#E9E0C8] border border-[#1B1917]">
                  {featuredExperience.dates}
                </span>
              </div>

              <p className="text-sm sm:text-base text-[#25221E] leading-relaxed">
                {featuredExperience.context}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#1B1917]/15 text-xs">
                <p className="text-[#4A4338]">
                  <strong>Focus:</strong> {featuredExperience.responsibilitiesSummary}
                </p>
                <a
                  href={featuredExperience.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pixel-btn bg-[#E9E0C8] px-3 py-1.5 font-pixel-label text-[10px] inline-flex items-center gap-1.5"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-[#344B35]" />
                  {featuredExperience.websiteIsPlaceholder
                    ? "COMPANY LINK (PLACEHOLDER)"
                    : "VISIT EVODOC.IN"}
                </a>
              </div>
            </div>

            {/* Connected Product Ecosystem Diagram */}
            <div>
              <h3 className="font-pixel-label text-xs text-[#344B35] mb-3">
                THE CONNECTED ECOSYSTEM — DOCTORS, PATIENTS & TECHNOLOGY
              </h3>

              <div className="bg-[#344B35]/10 border-2 border-[#344B35] p-4 sm:p-5">
                <div className="grid md:grid-cols-3 gap-3 items-stretch">
                  {ecosystem.map((node, index) => (
                    <div key={node.id} className="relative flex flex-col">
                      <div className="flex-1 bg-[#E9E0C8] border-2 border-[#1B1917] p-4 flex flex-col justify-between gap-2 shadow-[3px_3px_0_#1B1917]">
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-1.5">
                            <span className="font-pixel-label text-sm font-bold text-[#344B35]">
                              {node.name}
                            </span>
                            {node.id === "evodoc" && (
                              <Stethoscope className="w-4 h-4 text-[#344B35]" />
                            )}
                            {node.id === "evocare" && (
                              <HeartHandshake className="w-4 h-4 text-[#788C50]" />
                            )}
                            {node.id === "evodev" && (
                              <Cpu className="w-4 h-4 text-[#B58B5B]" />
                            )}
                          </div>
                          <p className="font-pixel-label text-[10px] text-[#788C50] uppercase">
                            {node.audience}
                          </p>
                          <p className="text-xs sm:text-sm text-[#25221E] mt-2 leading-relaxed">
                            {node.description}
                          </p>
                        </div>

                        <div className="pt-2 border-t border-[#1B1917]/15 font-pixel-label text-[10px] text-[#344B35]">
                          {node.role}
                        </div>
                      </div>

                      {index < ecosystem.length - 1 && (
                        <div className="hidden md:flex items-center justify-center absolute -right-3 top-1/2 -translate-y-1/2 z-10 w-6 h-6 bg-[#D8C49A] border-2 border-[#1B1917]">
                          <ArrowRight className="w-3.5 h-3.5 text-[#1B1917]" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div className="mt-4 bg-[#E9E0C8]/80 border border-[#B58B5B] px-3.5 py-2.5 text-xs text-[#25221E] flex flex-wrap items-center justify-between gap-2">
                  <span>
                    <strong>Ecosystem Link:</strong> <strong>EvoDev</strong> supplies the core
                    technology connecting <strong>EvoDoc</strong> (for doctors) and{" "}
                    <strong>EvoCare</strong> (for patients).
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setTab("missions");
                      setActiveMission(missions[0]);
                    }}
                    className="font-pixel-label text-[11px] text-[#344B35] underline cursor-pointer"
                  >
                    Open Mission Board →
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: INTERACTIVE WOODEN MISSION BOARD */}
        {tab === "missions" && (
          <div className="space-y-5">
            <div className="bg-[#B58B5B]/45 border-3 border-[#1B1917] p-4 shadow-[inset_0_2px_0_rgba(233,224,200,0.3)]">
              <div className="flex items-center justify-between gap-2 mb-3">
                <p className="font-pixel-label text-xs text-[#1B1917]">
                  GUILD MISSION BOARD — SELECT A PARCHMENT CARD
                </p>
                <span className="font-pixel-label text-[10px] bg-[#344B35] text-[#E9E0C8] px-2 py-0.5">
                  4 MISSIONS
                </span>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {missions.map((mission) => {
                  const isSelected = activeMission?.id === mission.id;
                  return (
                    <button
                      key={mission.id}
                      type="button"
                      onClick={() => setActiveMission(mission)}
                      className={`pixel-btn text-left p-3.5 flex flex-col justify-between gap-2 cursor-pointer ${
                        isSelected
                          ? "bg-[#344B35] text-[#E9E0C8]"
                          : "bg-[#E9E0C8] hover:bg-[#D8C49A] text-[#1B1917]"
                      }`}
                    >
                      <div>
                        <span
                          className={`font-pixel-label text-[10px] block ${
                            isSelected ? "text-[#D8C49A]" : "text-[#788C50]"
                          }`}
                        >
                          {mission.code}
                        </span>
                        <h3 className="font-pixel-label text-xs font-bold mt-1">
                          {mission.title}
                        </h3>
                      </div>
                      <span className="font-pixel-label text-[10px] underline opacity-85">
                        {isSelected ? "VIEWING" : "INSPECT →"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {activeMission ? (
              <motion.div
                key={activeMission.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white/75 border-2 border-[#1B1917] p-5 space-y-4 shadow-[4px_4px_0_#1B1917]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#B58B5B]/45 pb-3">
                  <div>
                    <span className="font-pixel-label text-[11px] text-[#788C50]">
                      {activeMission.code} · EVODOC OUTREACH LEAD
                    </span>
                    <h3 className="font-pixel-display text-sm sm:text-base text-[#1B1917] mt-1">
                      {activeMission.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveMission(null)}
                    className="pixel-btn bg-[#D8C49A] px-2.5 py-1 font-pixel-label text-[10px] cursor-pointer"
                  >
                    CLOSE CARD
                  </button>
                </div>

                <p className="text-sm sm:text-base text-[#1B1917] leading-relaxed">
                  {activeMission.summary}
                </p>

                <ul className="space-y-2 text-sm text-[#25221E] list-disc pl-5">
                  {activeMission.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>

                <p className="text-xs bg-[#D8C49A]/50 border border-[#B58B5B] px-3 py-2 text-[#4A4338]">
                  {activeMission.editableNote}
                </p>
              </motion.div>
            ) : (
              <div className="bg-[#D8C49A]/45 border-2 border-dashed border-[#B58B5B] p-5 text-center text-sm text-[#3F3A32]">
                Click any mission card above to inspect Outreach, Community Building, Team
                Coordination, or the Product Ecosystem.
              </div>
            )}
          </div>
        )}

        {/* TAB 3: BEYOND CODE — LEADERSHIP & OUTREACH SKILL TREE */}
        {tab === "leadership" && (
          <div className="space-y-5">
            <div className="bg-[#D8C49A]/55 border-2 border-[#B58B5B] p-4">
              <h3 className="font-pixel-display text-xs sm:text-sm text-[#344B35]">
                BEYOND CODE — LEADERSHIP & OUTREACH
              </h3>
              <p className="text-sm text-[#25221E] mt-1.5 leading-relaxed">
                Skills practiced while serving as Outreach Lead at EvoDoc—focused on working with
                people, aligning teams, and communicating ideas clearly.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {leadershipSkills.map((skill) => {
                const active = selectedSkill.name === skill.name;
                return (
                  <button
                    key={skill.name}
                    type="button"
                    onClick={() => setSelectedSkill(skill)}
                    className={`pixel-btn p-3.5 text-left flex flex-col justify-between gap-2 cursor-pointer ${
                      active
                        ? "bg-[#344B35] text-[#E9E0C8]"
                        : "bg-[#E9E0C8] hover:bg-[#D8C49A] text-[#1B1917]"
                    }`}
                  >
                    <span
                      className={`font-pixel-label text-[10px] ${
                        active ? "text-[#D8C49A]" : "text-[#788C50]"
                      }`}
                    >
                      {skill.branch.toUpperCase()}
                    </span>
                    <span className="font-pixel-label text-xs font-bold leading-snug">
                      {skill.name}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="bg-white/70 border-2 border-[#1B1917] p-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="font-pixel-label text-[10px] text-[#788C50]">
                  SELECTED CREST · {selectedSkill.branch.toUpperCase()}
                </span>
                <p className="font-bold text-base text-[#1B1917] mt-0.5">{selectedSkill.name}</p>
                <p className="text-sm text-[#25221E] mt-1">{selectedSkill.context}</p>
              </div>
            </div>
          </div>
        )}

        <div className="mt-6 flex justify-end pt-4 border-t-2 border-[#B58B5B]/45">
          <button
            type="button"
            onClick={onClose}
            className="pixel-btn bg-[#344B35] hover:bg-[#415e42] text-[#E9E0C8] px-5 py-2.5 font-pixel-label text-xs cursor-pointer"
          >
            RETURN TO GUILD COURTYARD
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
