"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Award,
  Building2,
  ExternalLink,
  FileText,
  Gamepad2,
  GraduationCap,
  Mail,
  Pickaxe,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { PORTFOLIO_DATA } from "@/game/data/portfolio";
import { WORLD_ZONES, type WorldId } from "@/game/data/worlds";

interface PortfolioFallbackViewProps {
  unlockedIds: string[];
  onEnterGame: (worldId?: WorldId) => void;
}

export function PortfolioFallbackView({
  unlockedIds,
  onEnterGame,
}: PortfolioFallbackViewProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-40 overflow-y-auto bg-[#E9E0C8] text-[#1B1917]"
    >
      {/* Top Sticky Bar */}
      <header className="sticky top-0 z-10 bg-[#344B35] text-[#E9E0C8] border-b-4 border-[#1B1917] px-4 sm:px-8 py-3.5">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Image
              src="/assets/characters/deep-portrait.png"
              alt="Deep pixel portrait"
              width={36}
              height={36}
              unoptimized
              className="w-9 h-9 pixelated border-2 border-[#E9E0C8]"
            />
            <div>
              <h1 className="font-pixel-display text-xs sm:text-sm">DEEP&apos;S WORLD</h1>
              <p className="font-pixel-label text-[10px] text-[#D8C49A]">
                STANDARD PORTFOLIO VIEW
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link
              href={PORTFOLIO_DATA.contact.resumePath}
              className="pixel-btn bg-[#D8C49A] text-[#1B1917] px-3 py-1.5 font-pixel-label text-[11px] flex items-center gap-1.5"
            >
              <FileText className="w-3.5 h-3.5" />
              RESUME
            </Link>
            <button
              type="button"
              onClick={() => onEnterGame("spawn-village")}
              className="pixel-btn bg-[#788C50] hover:bg-[#697d45] text-[#E9E0C8] px-3.5 py-1.5 font-pixel-label text-[11px] flex items-center gap-1.5 cursor-pointer"
            >
              <Gamepad2 className="w-4 h-4" />
              PLAY GAME WORLD
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-8 py-8 space-y-12">
        {/* Hero / About */}
        <section className="bg-[#D8C49A]/50 border-3 border-[#1B1917] p-6 sm:p-8 shadow-[6px_6px_0_#1B1917]">
          <p className="font-pixel-label text-xs text-[#344B35]">
            {PORTFOLIO_DATA.brand.edition}
          </p>
          <h2 className="font-pixel-display text-xl sm:text-2xl text-[#1B1917] mt-2">
            HI, I&apos;M {PORTFOLIO_DATA.about.name.toUpperCase()}
          </h2>
          <p className="text-base sm:text-lg font-semibold text-[#344B35] mt-2">
            &ldquo;{PORTFOLIO_DATA.brand.taglinePrimary}&rdquo;
          </p>
          <div className="mt-4 space-y-3 text-sm sm:text-base text-[#25221E] leading-relaxed max-w-3xl">
            {PORTFOLIO_DATA.about.introParagraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
          <div className="mt-5 inline-flex items-center gap-2 bg-[#344B35] text-[#E9E0C8] px-3.5 py-2 text-xs sm:text-sm">
            <GraduationCap className="w-4 h-4 text-[#D8C49A]" />
            <span>{PORTFOLIO_DATA.about.education}</span>
          </div>

          <div className="mt-6 pt-5 border-t-2 border-[#B58B5B]/45 flex flex-wrap gap-2">
            {WORLD_ZONES.map((w) => (
              <button
                key={w.id}
                type="button"
                onClick={() => onEnterGame(w.id)}
                className="pixel-btn bg-[#E9E0C8] hover:bg-[#D8C49A] px-3 py-1.5 font-pixel-label text-[11px] cursor-pointer"
              >
                EXPLORE {w.name}
              </button>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section>
          <div className="flex items-center justify-between gap-2 mb-4">
            <h2 className="font-pixel-display text-base sm:text-lg text-[#1B1917]">
              SKILLS & TECHNOLOGIES
            </h2>
            <button
              type="button"
              onClick={() => onEnterGame("crafting-forest")}
              className="font-pixel-label text-xs text-[#344B35] underline cursor-pointer"
            >
              Visit Crafting Forest →
            </button>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {PORTFOLIO_DATA.skillStations.map((st) => (
              <div
                key={st.id}
                className="bg-[#D8C49A]/45 border-2 border-[#1B1917] p-4 space-y-3"
              >
                <div>
                  <span className="font-pixel-label text-[10px] text-[#788C50]">
                    {st.stationNumber}
                  </span>
                  <h3 className="font-pixel-label text-sm font-bold text-[#1B1917]">
                    {st.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {st.items.map((item) => (
                    <span
                      key={item.name}
                      title={`${item.status}: ${item.note}`}
                      className="bg-[#E9E0C8] border border-[#1B1917] px-2.5 py-1 text-xs font-medium"
                    >
                      {item.name}{" "}
                      <span className="text-[10px] text-[#344B35]">({item.status})</span>
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section>
          <div className="flex items-center justify-between gap-2 mb-4">
            <h2 className="font-pixel-display text-base sm:text-lg text-[#1B1917] flex items-center gap-2">
              <Pickaxe className="w-5 h-5 text-[#B58B5B]" />
              FEATURED PROJECTS
            </h2>
            <button
              type="button"
              onClick={() => onEnterGame("project-mines")}
              className="font-pixel-label text-xs text-[#344B35] underline cursor-pointer"
            >
              Visit Project Mines →
            </button>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {PORTFOLIO_DATA.projects.map((p) => (
              <article
                key={p.id}
                className="bg-white/65 border-2 border-[#1B1917] p-5 flex flex-col justify-between gap-4 shadow-[4px_4px_0_#1B1917]"
              >
                <div>
                  <span className="font-pixel-label text-[10px] text-[#788C50]">
                    {p.code} · {p.status}
                  </span>
                  <h3 className="font-pixel-display text-sm text-[#1B1917] mt-1">{p.title}</h3>
                  <p className="text-sm text-[#25221E] mt-2 leading-relaxed">{p.overview}</p>
                </div>
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-1.5">
                    {p.technologies.map((t) => (
                      <span
                        key={t}
                        className="font-mono text-[11px] bg-[#344B35] text-[#E9E0C8] px-2 py-0.5"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {p.links.github && (
                      <a
                        href={p.links.github.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-pixel-label underline text-[#344B35]"
                      >
                        <GithubIcon className="w-3.5 h-3.5" />
                        {p.links.github.isPlaceholder ? "GitHub (Placeholder)" : "GitHub"}
                      </a>
                    )}
                    {p.links.live && (
                      <a
                        href={p.links.live.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-pixel-label underline text-[#344B35]"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        {p.links.live.isPlaceholder ? "Live Demo (Placeholder)" : "Live Demo"}
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Professional Experience — EvoDoc & The Guild Hall */}
        <section>
          <div className="flex items-center justify-between gap-2 mb-4">
            <h2 className="font-pixel-display text-base sm:text-lg text-[#1B1917] flex items-center gap-2">
              <Building2 className="w-5 h-5 text-[#B58B5B]" />
              PROFESSIONAL EXPERIENCE
            </h2>
            <button
              type="button"
              onClick={() => onEnterGame("guild-hall")}
              className="font-pixel-label text-xs text-[#344B35] underline cursor-pointer"
            >
              Visit The Guild Hall →
            </button>
          </div>

          <div className="bg-white/75 border-2 border-[#1B1917] p-5 sm:p-6 shadow-[4px_4px_0_#1B1917] space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b-2 border-[#B58B5B]/40 pb-4">
              <div>
                <p className="font-pixel-label text-[11px] text-[#788C50]">
                  COMPANY: {PORTFOLIO_DATA.guildHall.featuredExperience.company.toUpperCase()}
                </p>
                <h3 className="font-pixel-display text-sm sm:text-base text-[#1B1917] mt-1">
                  {PORTFOLIO_DATA.guildHall.featuredExperience.role}
                </h3>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-pixel-label text-[10px] bg-[#D8C49A] border border-[#1B1917] px-2.5 py-1">
                  {PORTFOLIO_DATA.guildHall.featuredExperience.dates}
                </span>
                <a
                  href={PORTFOLIO_DATA.guildHall.featuredExperience.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-pixel-label text-[10px] underline text-[#344B35]"
                >
                  <ExternalLink className="w-3 h-3" />
                  {PORTFOLIO_DATA.guildHall.featuredExperience.websiteIsPlaceholder
                    ? "Website (Placeholder)"
                    : "evodoc.in"}
                </a>
              </div>
            </div>

            <div className="space-y-2 text-sm text-[#25221E] leading-relaxed">
              <p>
                <strong>Responsibilities:</strong>{" "}
                {PORTFOLIO_DATA.guildHall.featuredExperience.responsibilitiesSummary}
              </p>
              <p>{PORTFOLIO_DATA.guildHall.featuredExperience.context}</p>
            </div>

            <div className="grid sm:grid-cols-3 gap-3">
              {PORTFOLIO_DATA.guildHall.ecosystem.map((node) => (
                <div
                  key={node.id}
                  className="bg-[#E9E0C8]/75 border border-[#1B1917] p-3"
                >
                  <p className="font-pixel-label text-xs font-bold text-[#344B35]">{node.name}</p>
                  <p className="font-pixel-label text-[10px] text-[#788C50]">{node.audience}</p>
                  <p className="text-xs text-[#25221E] mt-1">{node.description}</p>
                </div>
              ))}
            </div>

            <div>
              <p className="font-pixel-label text-[11px] text-[#344B35] mb-2">
                BEYOND CODE — LEADERSHIP & OUTREACH
              </p>
              <div className="flex flex-wrap gap-2">
                {PORTFOLIO_DATA.guildHall.leadershipSkills.map((skill) => (
                  <span
                    key={skill.name}
                    className="bg-[#D8C49A]/65 border border-[#1B1917] px-2.5 py-1 text-xs font-medium"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Achievements */}
        <section>
          <h2 className="font-pixel-display text-base sm:text-lg text-[#1B1917] mb-4 flex items-center gap-2">
            <Award className="w-5 h-5 text-[#D99B26]" />
            ACHIEVEMENTS & JOURNEY
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {PORTFOLIO_DATA.achievements.map((a) => {
              const done = a.status === "completed" || unlockedIds.includes(a.id);
              return (
                <div
                  key={a.id}
                  className="bg-[#D8C49A]/45 border-2 border-[#1B1917] p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-pixel-label text-xs font-bold">{a.title}</span>
                    <span className="font-pixel-label text-[10px] px-1.5 py-0.5 bg-[#344B35] text-[#E9E0C8]">
                      {done ? "COMPLETED" : a.status === "in_progress" ? "IN PROGRESS" : "LOCKED"}
                    </span>
                  </div>
                  <p className="text-xs text-[#25221E] mt-1.5">{a.description}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Contact Footer */}
        <section className="bg-[#344B35] text-[#E9E0C8] border-3 border-[#1B1917] p-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-pixel-display text-base">CONTACT PORTAL</h2>
            <p className="text-sm text-[#D8C49A] mt-1">{PORTFOLIO_DATA.contact.portalQuote}</p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <a
              href={`mailto:${PORTFOLIO_DATA.contact.email}`}
              className="pixel-btn bg-[#E9E0C8] text-[#1B1917] px-3.5 py-2 font-pixel-label text-xs inline-flex items-center gap-1.5"
            >
              <Mail className="w-3.5 h-3.5" />
              EMAIL
            </a>
            <a
              href={PORTFOLIO_DATA.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="pixel-btn bg-[#E9E0C8] text-[#1B1917] px-3.5 py-2 font-pixel-label text-xs inline-flex items-center gap-1.5"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              GITHUB
            </a>
            <a
              href={PORTFOLIO_DATA.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="pixel-btn bg-[#E9E0C8] text-[#1B1917] px-3.5 py-2 font-pixel-label text-xs inline-flex items-center gap-1.5"
            >
              <LinkedinIcon className="w-3.5 h-3.5" />
              LINKEDIN
            </a>
          </div>
        </section>
      </main>
    </motion.div>
  );
}
