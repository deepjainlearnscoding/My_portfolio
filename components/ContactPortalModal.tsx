"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Check,
  Copy,
  FileText,
  Mail,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { PORTFOLIO_DATA } from "@/game/data/portfolio";

interface ContactPortalModalProps {
  onClose: () => void;
}

export function ContactPortalModal({ onClose }: ContactPortalModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_DATA.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${PORTFOLIO_DATA.contact.email}?subject=${encodeURIComponent(
    `Hello Deep — from ${name || "Deep's World Visitor"}`
  )}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;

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
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-sm bg-[#E9E0C8] text-[#1B1917] pixel-panel p-5 sm:p-7"
      >
        <div className="flex items-start justify-between gap-4 border-b-2 border-[#B58B5B]/50 pb-4 mb-5">
          <div>
            <p className="font-pixel-label text-[11px] text-[#344B35] flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#4BA39D]" />
              WORLD 06 · CONTACT PORTAL
            </p>
            <h2 className="font-pixel-display text-base sm:text-xl text-[#1B1917] mt-1">
              LET&apos;S CONNECT
            </h2>
            <p className="text-sm sm:text-base font-medium text-[#344B35] mt-1">
              &ldquo;{PORTFOLIO_DATA.contact.portalQuote}&rdquo;
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact portal"
            className="pixel-btn bg-[#D8C49A] hover:bg-[#B58B5B]/50 p-2 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid md:grid-cols-5 gap-5">
          {/* Direct Links Column */}
          <div className="md:col-span-2 space-y-3">
            <div className="bg-[#D8C49A]/60 border-2 border-[#B58B5B] p-3.5">
              <p className="font-pixel-label text-[10px] text-[#344B35]">
                EMAIL {PORTFOLIO_DATA.contact.emailIsPlaceholder ? "(PLACEHOLDER)" : ""}
              </p>
              <p className="font-mono text-xs text-[#1B1917] break-all mt-1">
                {PORTFOLIO_DATA.contact.email}
              </p>
              <div className="flex gap-2 mt-2.5">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="pixel-btn bg-[#E9E0C8] px-2.5 py-1.5 font-pixel-label text-[10px] flex items-center gap-1 cursor-pointer"
                >
                  {copied ? <Check className="w-3 h-3 text-[#344B35]" /> : <Copy className="w-3 h-3" />}
                  {copied ? "COPIED" : "COPY"}
                </button>
                <a
                  href={`mailto:${PORTFOLIO_DATA.contact.email}`}
                  className="pixel-btn bg-[#344B35] text-[#E9E0C8] px-2.5 py-1.5 font-pixel-label text-[10px] flex items-center gap-1"
                >
                  <Mail className="w-3 h-3" />
                  EMAIL
                </a>
              </div>
            </div>

            <a
              href={PORTFOLIO_DATA.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="pixel-btn w-full bg-[#E9E0C8] hover:bg-[#D8C49A] px-3.5 py-2.5 flex items-center justify-between text-xs font-pixel-label"
            >
              <span className="flex items-center gap-2">
                <GithubIcon className="w-4 h-4 text-[#344B35]" />
                GITHUB
              </span>
              <span className="text-[10px] text-[#788C50]">
                {PORTFOLIO_DATA.contact.githubIsPlaceholder ? "PLACEHOLDER" : "OPEN"}
              </span>
            </a>

            <a
              href={PORTFOLIO_DATA.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="pixel-btn w-full bg-[#E9E0C8] hover:bg-[#D8C49A] px-3.5 py-2.5 flex items-center justify-between text-xs font-pixel-label"
            >
              <span className="flex items-center gap-2">
                <LinkedinIcon className="w-4 h-4 text-[#344B35]" />
                LINKEDIN
              </span>
              <span className="text-[10px] text-[#788C50]">
                {PORTFOLIO_DATA.contact.linkedinIsPlaceholder ? "PLACEHOLDER" : "OPEN"}
              </span>
            </a>

            <Link
              href={PORTFOLIO_DATA.contact.resumePath}
              className="pixel-btn w-full bg-[#788C50] hover:bg-[#687b44] text-[#E9E0C8] px-3.5 py-2.5 flex items-center justify-between text-xs font-pixel-label"
            >
              <span className="flex items-center gap-2">
                <FileText className="w-4 h-4" />
                VIEW / DOWNLOAD RESUME
              </span>
            </Link>
          </div>

          {/* Interactive Message Form */}
          <div className="md:col-span-3 bg-white/65 border-2 border-[#B58B5B] p-4">
            {submitted ? (
              <div className="h-full flex flex-col justify-center space-y-3 py-4">
                <p className="font-pixel-label text-xs text-[#344B35]">
                  PORTAL TRANSMISSION READY
                </p>
                <p className="text-sm text-[#1B1917] leading-relaxed">
                  Thanks, <strong>{name}</strong>! Your message is drafted and ready. Since this
                  portfolio runs as a static frontend without a live mail server, you can send it
                  directly via your mail client below or reset the form.
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  <a
                    href={mailtoHref}
                    className="pixel-btn bg-[#344B35] text-[#E9E0C8] px-4 py-2 font-pixel-label text-xs inline-flex items-center gap-2"
                  >
                    <Send className="w-3.5 h-3.5" />
                    OPEN IN EMAIL CLIENT
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setMessage("");
                    }}
                    className="pixel-btn bg-[#D8C49A] px-4 py-2 font-pixel-label text-xs cursor-pointer"
                  >
                    WRITE ANOTHER
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-pixel-label text-[11px] text-[#344B35] mb-1"
                  >
                    YOUR NAME
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Player or recruiter name"
                    className="w-full bg-[#E9E0C8] border-2 border-[#1B1917] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#788C50]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-pixel-label text-[11px] text-[#344B35] mb-1"
                  >
                    YOUR EMAIL
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full bg-[#E9E0C8] border-2 border-[#1B1917] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#788C50]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-pixel-label text-[11px] text-[#344B35] mb-1"
                  >
                    MESSAGE
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell Deep about your project, internship, or idea..."
                    className="w-full bg-[#E9E0C8] border-2 border-[#1B1917] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#788C50]"
                  />
                </div>

                <button
                  type="submit"
                  className="pixel-btn w-full bg-[#344B35] hover:bg-[#415e42] text-[#E9E0C8] py-2.5 font-pixel-label text-xs flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  SEND THROUGH PORTAL
                </button>
              </form>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
