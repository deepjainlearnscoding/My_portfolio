"use client";

import Link from "next/link";
import { ArrowLeft, GraduationCap, Mail, Printer } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { PORTFOLIO_DATA } from "@/game/data/portfolio";

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-[#E9E0C8] text-[#1B1917] py-8 px-4 sm:px-8">
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
          <Link
            href="/"
            className="pixel-btn bg-[#344B35] text-[#E9E0C8] px-4 py-2 font-pixel-label text-xs inline-flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            BACK TO DEEP&apos;S WORLD
          </Link>

          <button
            type="button"
            onClick={() => window.print()}
            className="pixel-btn bg-[#D8C49A] hover:bg-[#B58B5B]/50 text-[#1B1917] px-4 py-2 font-pixel-label text-xs inline-flex items-center gap-2 cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            PRINT / SAVE PDF
          </button>
        </div>

        <main className="bg-white border-3 border-[#1B1917] p-6 sm:p-10 shadow-[6px_6px_0_#1B1917] print:shadow-none print:border">
          <header className="border-b-2 border-[#344B35] pb-5 mb-6">
            <h1 className="font-pixel-display text-2xl text-[#1B1917]">
              {PORTFOLIO_DATA.about.name.toUpperCase()}
            </h1>
            <p className="text-base font-semibold text-[#344B35] mt-1">
              {PORTFOLIO_DATA.about.role}
            </p>
            <div className="flex flex-wrap gap-4 text-xs sm:text-sm text-[#2D2822] mt-3">
              <a
                href={`mailto:${PORTFOLIO_DATA.contact.email}`}
                className="inline-flex items-center gap-1.5 underline"
              >
                <Mail className="w-4 h-4 text-[#344B35]" />
                {PORTFOLIO_DATA.contact.email}
              </a>
              <a
                href={PORTFOLIO_DATA.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 underline"
              >
                <GithubIcon className="w-4 h-4 text-[#344B35]" />
                GitHub
              </a>
              <a
                href={PORTFOLIO_DATA.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 underline"
              >
                <LinkedinIcon className="w-4 h-4 text-[#344B35]" />
                LinkedIn
              </a>
            </div>
          </header>

          <section className="mb-6">
            <h2 className="font-pixel-label text-xs text-[#344B35] uppercase mb-2">
              PROFILE
            </h2>
            <div className="space-y-2 text-sm text-[#25221E] leading-relaxed">
              {PORTFOLIO_DATA.about.introParagraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </section>

          <section className="mb-6">
            <h2 className="font-pixel-label text-xs text-[#344B35] uppercase mb-2">
              EDUCATION
            </h2>
            <div className="flex items-start gap-2.5 text-sm">
              <GraduationCap className="w-4 h-4 text-[#344B35] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">{PORTFOLIO_DATA.about.education}</p>
                <p className="text-[#4A4338] text-xs mt-0.5">
                  Focus areas: AI/ML, Deep Learning, Web Development & Software Engineering.
                </p>
              </div>
            </div>
          </section>

          <section className="mb-6">
            <h2 className="font-pixel-label text-xs text-[#344B35] uppercase mb-3">
              PROFESSIONAL EXPERIENCE
            </h2>
            <div className="border-l-4 border-[#B58B5B] pl-3.5 space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-bold text-sm text-[#1B1917]">
                  {PORTFOLIO_DATA.guildHall.featuredExperience.company} —{" "}
                  {PORTFOLIO_DATA.guildHall.featuredExperience.role}
                </h3>
                <span className="text-xs text-[#4A4338]">
                  {PORTFOLIO_DATA.guildHall.featuredExperience.dates}
                </span>
              </div>
              <p className="text-xs text-[#2D2822] leading-relaxed">
                {PORTFOLIO_DATA.guildHall.featuredExperience.context}
              </p>
              <p className="text-xs text-[#344B35]">
                <strong>Focus:</strong>{" "}
                {PORTFOLIO_DATA.guildHall.featuredExperience.responsibilitiesSummary}
              </p>
            </div>
          </section>

          <section className="mb-6">
            <h2 className="font-pixel-label text-xs text-[#344B35] uppercase mb-3">
              SKILLS & TECHNOLOGIES
            </h2>
            <div className="grid sm:grid-cols-2 gap-3 text-sm">
              {PORTFOLIO_DATA.skillStations.map((st) => (
                <div key={st.id} className="bg-[#E9E0C8]/50 border border-[#B58B5B] p-3">
                  <p className="font-pixel-label text-[11px] text-[#344B35]">{st.title}</p>
                  <p className="text-xs text-[#1B1917] mt-1">
                    {st.items.map((item) => item.name).join(" • ")}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="font-pixel-label text-xs text-[#344B35] uppercase mb-3">
              FEATURED PROJECTS
            </h2>
            <div className="space-y-4">
              {PORTFOLIO_DATA.projects
                .filter((p) => p.status !== "Upcoming")
                .map((p) => (
                  <div key={p.id} className="border-l-4 border-[#344B35] pl-3.5">
                    <h3 className="font-bold text-sm text-[#1B1917]">{p.title}</h3>
                    <p className="text-xs text-[#2D2822] mt-1 leading-relaxed">{p.overview}</p>
                    <p className="font-mono text-[11px] text-[#344B35] mt-1.5">
                      Stack: {p.technologies.join(", ")}
                    </p>
                  </div>
                ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
