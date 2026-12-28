"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Copy, Check, Send, Phone, FileText, Layers } from "lucide-react";
import { profile } from "@/data/profile";
import {
  GithubIcon,
  LinkedinIcon,
  InstagramIcon,
  FacebookIcon,
} from "./SocialIcons";

export default function ContactSection({ onOpenDocuments }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="py-18 sm:py-24 bg-[#f6f4ee]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
          className="bg-white rounded-[2rem] border border-[#e3dfd3] shadow-[0_20px_60px_-32px_rgba(20,28,47,0.16)] p-7 sm:p-12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#2f5df5] mb-2">
                Get in touch
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#141c2f] tracking-tight leading-tight">
                Let&apos;s build something useful together.
              </h2>
              <p className="text-sm text-[#526076] mt-3 max-w-md leading-relaxed">
                Open to collaborating on web products, internal tools, and freelance builds.
              </p>

              <div className="mt-6 flex flex-wrap gap-2.5">
                <a
                  href={`mailto:${profile.email}?subject=Project%20or%20Role%20Inquiry`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#141c2f] hover:bg-[#2f5df5] text-white text-xs sm:text-sm font-bold transition-colors"
                >
                  <Send size={14} /> Send Email
                </a>
                <button
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#f6f4ee] hover:bg-[#ebe7dc] text-[#141c2f] border border-[#dfdacf] text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check size={14} className="text-emerald-600" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy size={14} /> {profile.email}
                    </>
                  )}
                </button>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#526076]">
                <a
                  href={profile.phoneHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#2f5df5] font-medium transition-colors"
                >
                  <Phone size={13} className="text-[#0d9488]" />
                  {profile.phone}
                </a>
                <div className="flex items-center gap-2">
                  <a
                    href={profile.socials.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    className="w-8 h-8 rounded-full bg-[#f6f4ee] hover:bg-[#141c2f] text-[#425066] hover:text-white flex items-center justify-center transition-colors"
                  >
                    <GithubIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={profile.socials.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="w-8 h-8 rounded-full bg-[#f6f4ee] hover:bg-[#0a66c2] text-[#425066] hover:text-white flex items-center justify-center transition-colors"
                  >
                    <LinkedinIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={profile.socials.instagram}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                    className="w-8 h-8 rounded-full bg-[#f6f4ee] hover:bg-[#e1306c] text-[#425066] hover:text-white flex items-center justify-center transition-colors"
                  >
                    <InstagramIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={profile.socials.facebook}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Facebook"
                    className="w-8 h-8 rounded-full bg-[#f6f4ee] hover:bg-[#1877f2] text-[#425066] hover:text-white flex items-center justify-center transition-colors"
                  >
                    <FacebookIcon className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Direct Document Cards */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
              <button
                onClick={() => onOpenDocuments?.("cv")}
                className="group p-5 rounded-2xl bg-[#f9f8f4] hover:bg-[#eff3ff] border border-[#e6e2d6] hover:border-[#2f5df5]/40 text-left flex items-center gap-3.5 transition-all cursor-pointer"
              >
                <div className="w-11 h-11 rounded-xl bg-white border border-[#e3dfd4] text-[#2f5df5] flex items-center justify-center shrink-0">
                  <FileText size={20} />
                </div>
                <div className="min-w-0">
                  <p className="font-bold text-sm text-[#141c2f] group-hover:text-[#2f5df5] transition-colors">
                    CV / Resume
                  </p>
                  <p className="text-xs text-[#647187] truncate">
                    Preview &amp; download - {profile.documents.cv.sizeLabel}
                  </p>
                </div>
              </button>

              <button
                onClick={() => onOpenDocuments?.("portfolio")}
                className="group p-5 rounded-2xl bg-[#f9f8f4] hover:bg-[#fff1f2] border border-[#e6e2d6] hover:border-[#f04e5e]/40 text-left flex items-center gap-3.5 transition-all cursor-pointer"
              >
                <div className="w-11 h-11 rounded-xl bg-white border border-[#e3dfd4] text-[#f04e5e] flex items-center justify-center shrink-0">
                  <Layers size={20} />
                </div>
                <div className="min-w-0">
                  <p className="font-bold text-sm text-[#141c2f] group-hover:text-[#f04e5e] transition-colors">
                    Portfolio Deck
                  </p>
                  <p className="text-xs text-[#647187] truncate">
                    Preview &amp; download - {profile.documents.portfolio.sizeLabel}
                  </p>
                </div>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
