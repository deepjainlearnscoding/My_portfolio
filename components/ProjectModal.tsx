"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Image as ImageIcon, Layers, Pickaxe, X } from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import { PORTFOLIO_DATA } from "@/game/data/portfolio";

interface ProjectModalProps {
  initialProjectId: string;
  onClose: () => void;
}

export function ProjectModal({ initialProjectId, onClose }: ProjectModalProps) {
  const [selectedId, setSelectedId] = useState(initialProjectId);
  const project =
    PORTFOLIO_DATA.projects.find((p) => p.id === selectedId) ?? PORTFOLIO_DATA.projects[0];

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
        className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-sm bg-[#E9E0C8] text-[#1B1917] pixel-panel p-5 sm:p-7"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b-2 border-[#B58B5B]/55 pb-4 mb-5">
          <div>
            <div className="flex items-center gap-2">
              <Pickaxe className="w-4 h-4 text-[#B58B5B]" />
              <span className="font-pixel-label text-[11px] text-[#344B35]">
                WORLD 03 · PROJECT MINES · {project.code}
              </span>
              <span className="font-pixel-label text-[10px] px-2 py-0.5 bg-[#344B35] text-[#E9E0C8]">
                {project.status}
              </span>
            </div>
            <h2 className="font-pixel-display text-lg sm:text-2xl text-[#1B1917] mt-2">
              {project.title}
            </h2>
            <p className="text-sm sm:text-base text-[#2D2822] mt-1">{project.tagline}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project detail"
            className="pixel-btn bg-[#D8C49A] hover:bg-[#B58B5B]/60 p-2 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Project Switcher */}
        <div className="flex flex-wrap gap-2 mb-6">
          {PORTFOLIO_DATA.projects.map((p) => {
            const active = p.id === project.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setSelectedId(p.id)}
                className={`pixel-btn px-3.5 py-2 font-pixel-label text-xs cursor-pointer ${
                  active
                    ? "bg-[#344B35] text-[#E9E0C8]"
                    : "bg-[#D8C49A] hover:bg-[#B58B5B]/40 text-[#1B1917]"
                }`}
              >
                {p.code}: {p.title}
              </button>
            );
          })}
        </div>

        {/* Overview */}
        <div className="bg-[#D8C49A]/50 border-2 border-[#B58B5B] p-4 mb-5">
          <h3 className="font-pixel-label text-xs text-[#344B35] mb-1.5">PROJECT OVERVIEW</h3>
          <p className="text-sm sm:text-base leading-relaxed text-[#1B1917]">{project.overview}</p>
        </div>

        {/* Structured Details */}
        <div className="grid md:grid-cols-2 gap-4 mb-6">
          {project.sections.map((sec) => (
            <div
              key={sec.heading}
              className="bg-white/60 border-2 border-[#B58B5B]/70 p-4 space-y-2"
            >
              <h4 className="font-pixel-label text-xs text-[#344B35]">{sec.heading}</h4>
              {sec.body && <p className="text-sm text-[#25221E] leading-relaxed">{sec.body}</p>}
              {sec.bullets && (
                <ul className="space-y-1.5 text-sm text-[#25221E] list-disc pl-4">
                  {sec.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        {/* Technologies */}
        <div className="mb-6">
          <h3 className="font-pixel-label text-xs text-[#344B35] mb-2.5 flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5" />
            TECHNOLOGIES USED
          </h3>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="font-mono text-xs bg-[#344B35] text-[#E9E0C8] px-3 py-1 border border-[#1B1917]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Screenshots (Honest Placeholder Frames) */}
        <div className="mb-6">
          <h3 className="font-pixel-label text-xs text-[#344B35] mb-2.5 flex items-center gap-1.5">
            <ImageIcon className="w-3.5 h-3.5" />
            SCREENSHOTS & PREVIEWS
          </h3>
          <div className="grid sm:grid-cols-2 gap-3">
            {project.screenshots.map((shot) => (
              <div
                key={shot.title}
                className="border-2 border-dashed border-[#B58B5B] bg-[#D8C49A]/35 p-4 flex flex-col justify-between min-h-[120px]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-pixel-label text-xs text-[#1B1917]">{shot.title}</span>
                  {shot.isPlaceholder && (
                    <span className="font-pixel-label text-[10px] px-1.5 py-0.5 bg-[#B58B5B] text-[#1B1917]">
                      PLACEHOLDER
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#3F3A32] mt-3">{shot.caption}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Links & Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t-2 border-[#B58B5B]/45">
          <div className="flex flex-wrap items-center gap-2.5">
            {project.links.github && (
              <a
                href={project.links.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="pixel-btn bg-[#D8C49A] hover:bg-[#B58B5B]/50 text-[#1B1917] px-3.5 py-2 font-pixel-label text-xs flex items-center gap-2"
              >
                <GithubIcon className="w-4 h-4" />
                {project.links.github.label}
              </a>
            )}
            {project.links.live && (
              <a
                href={project.links.live.url}
                target="_blank"
                rel="noopener noreferrer"
                className="pixel-btn bg-[#788C50] hover:bg-[#677a43] text-[#E9E0C8] px-3.5 py-2 font-pixel-label text-xs flex items-center gap-2"
              >
                <ExternalLink className="w-4 h-4" />
                {project.links.live.label}
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="pixel-btn bg-[#344B35] hover:bg-[#415e42] text-[#E9E0C8] px-5 py-2.5 font-pixel-label text-xs cursor-pointer ml-auto"
          >
            RETURN TO MINES
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
