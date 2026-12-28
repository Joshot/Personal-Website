"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Download,
  ExternalLink,
  FileText,
  Layers,
  Eye,
  Briefcase,
  GraduationCap,
  Code2,
} from "lucide-react";
import { profile } from "@/data/profile";
import { skillCategories } from "@/data/skills";

function DocumentDialog({ initialDoc = "cv", onClose }) {
  const [activeDoc, setActiveDoc] = useState(initialDoc);
  // Default to lightweight Quick View on mobile screens so it loads instantly with zero lag.
  const [cvMode, setCvMode] = useState(() =>
    typeof window !== "undefined" && window.innerWidth < 768 ? "reader" : "pdf"
  );

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  const doc = profile.documents[activeDoc] || profile.documents.cv;

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={doc.label}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 18 }}
      transition={{ duration: 0.18, ease: "easeOut" }}
      onClick={(e) => e.stopPropagation()}
      className="w-full h-[100dvh] sm:h-[88vh] sm:max-w-5xl bg-[#fbfaf6] sm:rounded-3xl sm:border sm:border-[#e0dcd0] sm:shadow-[0_32px_90px_-24px_rgba(20,28,47,0.28)] flex flex-col overflow-hidden"
    >
      {/* Row 1: Pinned non-wrapping header so the X close button is ALWAYS top-right and visible */}
      <div className="px-4 sm:px-6 pt-[max(0.75rem,env(safe-area-inset-top))] pb-3 bg-white border-b border-[#e6e2d6] flex items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
              activeDoc === "cv"
                ? "bg-[#eff3ff] text-[#2f5df5]"
                : "bg-[#fff1f2] text-[#f04e5e]"
            }`}
          >
            {activeDoc === "cv" ? <FileText size={17} /> : <Layers size={17} />}
          </div>
          <div className="min-w-0">
            <h2 className="text-sm sm:text-base font-extrabold text-[#141c2f] truncate leading-tight">
              {doc.label}
            </h2>
            <p className="text-[11px] text-[#647187] truncate font-mono">
              {doc.sizeLabel}
            </p>
          </div>
        </div>

        {/* Desktop inline switcher + actions */}
        <div className="hidden md:flex items-center gap-2 shrink-0">
          <div className="flex items-center gap-1 bg-[#f2efe6] p-1 rounded-full border border-[#e5e1d5]">
            <button
              type="button"
              onClick={() => setActiveDoc("cv")}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                activeDoc === "cv"
                  ? "bg-white text-[#141c2f] shadow-sm"
                  : "text-[#526076] hover:text-[#141c2f]"
              }`}
            >
              CV
            </button>
            <button
              type="button"
              onClick={() => setActiveDoc("portfolio")}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                activeDoc === "portfolio"
                  ? "bg-white text-[#141c2f] shadow-sm"
                  : "text-[#526076] hover:text-[#141c2f]"
              }`}
            >
              Portfolio Deck
            </button>
          </div>

          {activeDoc === "cv" && (
            <div className="flex items-center gap-1 bg-[#f2efe6] p-1 rounded-full border border-[#e5e1d5]">
              <button
                type="button"
                onClick={() => setCvMode("pdf")}
                className={`px-3 py-1.5 rounded-full text-[11px] font-bold transition-colors cursor-pointer ${
                  cvMode === "pdf"
                    ? "bg-[#141c2f] text-white"
                    : "text-[#526076] hover:text-[#141c2f]"
                }`}
              >
                PDF
              </button>
              <button
                type="button"
                onClick={() => setCvMode("reader")}
                className={`px-3 py-1.5 rounded-full text-[11px] font-bold transition-colors cursor-pointer ${
                  cvMode === "reader"
                    ? "bg-[#141c2f] text-white"
                    : "text-[#526076] hover:text-[#141c2f]"
                }`}
              >
                Quick View
              </button>
            </div>
          )}

          <a
            href={doc.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold text-[#526076] hover:text-[#141c2f] bg-[#f2efe6] hover:bg-[#e8e4d8] transition-colors"
          >
            <ExternalLink size={13} /> Open
          </a>

          <a
            href={doc.url}
            download={doc.fileName}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold bg-[#2f5df5] hover:bg-[#2249cc] text-white transition-colors"
          >
            <Download size={13} /> Download PDF
          </a>
        </div>

        {/* Always-visible pinned close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close document preview"
          className="w-10 h-10 rounded-full bg-[#f2efe6] hover:bg-[#e4e0d3] border border-[#dfdbd0] flex items-center justify-center text-[#141c2f] transition-colors shrink-0 cursor-pointer active:scale-95"
        >
          <X size={20} strokeWidth={2.2} />
        </button>
      </div>

      {/* Row 2 (Mobile & small tablet controls): clean full-width segmented bars */}
      <div className="md:hidden px-4 py-2.5 bg-[#f6f4ee] border-b border-[#e6e2d6] space-y-2 shrink-0">
        <div className="grid grid-cols-2 gap-1.5 bg-[#ebe7dc] p-1 rounded-full">
          <button
            type="button"
            onClick={() => setActiveDoc("cv")}
            className={`py-2 px-3 rounded-full text-xs font-bold transition-colors flex items-center justify-center gap-1.5 ${
              activeDoc === "cv"
                ? "bg-white text-[#141c2f] shadow-sm"
                : "text-[#526076]"
            }`}
          >
            <FileText size={13} className="text-[#2f5df5]" />
            CV / Resume
          </button>
          <button
            type="button"
            onClick={() => setActiveDoc("portfolio")}
            className={`py-2 px-3 rounded-full text-xs font-bold transition-colors flex items-center justify-center gap-1.5 ${
              activeDoc === "portfolio"
                ? "bg-white text-[#141c2f] shadow-sm"
                : "text-[#526076]"
            }`}
          >
            <Layers size={13} className="text-[#f04e5e]" />
            Portfolio Deck
          </button>
        </div>

        {activeDoc === "cv" && (
          <div className="grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={() => setCvMode("reader")}
              className={`py-1.5 px-3 rounded-full text-xs font-bold transition-colors flex items-center justify-center gap-1.5 border ${
                cvMode === "reader"
                  ? "bg-[#141c2f] text-white border-[#141c2f]"
                  : "bg-white text-[#526076] border-[#dfdbd0]"
              }`}
            >
              <FileText size={12} /> Quick View
            </button>
            <button
              type="button"
              onClick={() => setCvMode("pdf")}
              className={`py-1.5 px-3 rounded-full text-xs font-bold transition-colors flex items-center justify-center gap-1.5 border ${
                cvMode === "pdf"
                  ? "bg-[#141c2f] text-white border-[#141c2f]"
                  : "bg-white text-[#526076] border-[#dfdbd0]"
              }`}
            >
              <Eye size={12} /> PDF File
            </button>
          </div>
        )}
      </div>

      {/* Body */}
      <div className="flex-1 min-h-0 overflow-hidden bg-[#efece3] relative">
        {activeDoc === "cv" && cvMode === "reader" ? (
          <div className="h-full overflow-y-auto overscroll-contain p-4 sm:p-8">
            <div className="max-w-3xl mx-auto bg-white rounded-2xl border border-[#e5e1d5] shadow-sm p-5 sm:p-10 space-y-6">
              <div className="border-b border-[#ece8dc] pb-5">
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#141c2f] tracking-tight">
                  {profile.name}
                </h3>
                <p className="text-sm font-semibold text-[#2f5df5] mt-1">
                  {profile.role}
                </p>
                <p className="text-xs text-[#526076] mt-2 flex flex-wrap gap-x-2 gap-y-1 font-mono break-all">
                  <span>{profile.email}</span>
                  <span>-</span>
                  <span>{profile.phone}</span>
                  <span>-</span>
                  <span>{profile.location}</span>
                </p>
                <p className="text-sm text-[#425066] leading-relaxed mt-4">
                  {profile.bio}
                </p>
              </div>

              <div>
                <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#7a869a] mb-4">
                  <Briefcase size={14} className="text-[#2f5df5]" />
                  Experience
                </h4>
                <div className="space-y-4">
                  {profile.experience.map((job) => (
                    <div
                      key={job.company}
                      className="pb-4 border-b border-[#f0ece1] last:border-0 last:pb-0"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-0.5 sm:gap-2">
                        <p className="font-bold text-sm text-[#141c2f]">
                          {job.role} -{" "}
                          <span className="text-[#2f5df5]">{job.company}</span>
                        </p>
                        <span className="text-[11px] font-mono text-[#6b788e] shrink-0">
                          {job.period}
                        </span>
                      </div>
                      <ul className="mt-2 space-y-1 text-xs sm:text-sm text-[#425066] list-disc list-inside leading-relaxed">
                        {job.highlights.map((h, i) => (
                          <li key={i}>{h}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#7a869a] mb-3">
                  <GraduationCap size={14} className="text-[#0d9488]" />
                  Education
                </h4>
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-0.5 sm:gap-2">
                  <p className="font-bold text-sm text-[#141c2f]">
                    {profile.education.school}
                  </p>
                  <span className="text-[11px] font-mono text-[#6b788e]">
                    {profile.education.period}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#425066] mt-0.5">
                  {profile.education.degree} - GPA {profile.education.gpa}
                </p>
              </div>

              <div>
                <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#7a869a] mb-3">
                  <Code2 size={14} className="text-[#f04e5e]" />
                  Technical Skills
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {skillCategories.map((cat) => (
                    <div
                      key={cat.id}
                      className="p-3 rounded-xl bg-[#f8f6f0] border border-[#ece8dc]"
                    >
                      <p className="text-xs font-bold text-[#141c2f] mb-1">
                        {cat.label}
                      </p>
                      <p className="text-xs text-[#526076] leading-relaxed">
                        {cat.items.join(", ")}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="w-full h-full flex flex-col">
            {activeDoc === "portfolio" && (
              <div className="md:hidden px-4 py-2.5 bg-white border-b border-[#e6e2d6] text-[11px] text-[#526076] flex items-center justify-between gap-2 shrink-0">
                <span>11-page PDF deck. Use Open if preview stays small.</span>
                <a
                  href={doc.url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#2f5df5] font-bold shrink-0"
                >
                  Open PDF
                </a>
              </div>
            )}
            <iframe
              key={doc.url}
              src={`${doc.url}#view=FitH&toolbar=1`}
              title={doc.label}
              className="w-full flex-1 border-0 bg-[#e8e5dc]"
            />
          </div>
        )}
      </div>

      {/* Mobile sticky thumb-friendly bottom bar */}
      <div className="md:hidden px-4 pt-3 pb-[max(0.85rem,env(safe-area-inset-bottom))] bg-white border-t border-[#e6e2d6] flex items-center gap-2 shrink-0">
        <a
          href={doc.url}
          target="_blank"
          rel="noreferrer"
          className="h-11 px-4 rounded-full bg-[#f2efe6] text-[#141c2f] border border-[#dfdbd0] text-xs font-bold inline-flex items-center justify-center gap-1.5 shrink-0"
        >
          <ExternalLink size={14} /> Open
        </a>
        <a
          href={doc.url}
          download={doc.fileName}
          className="flex-1 h-11 px-4 rounded-full bg-[#2f5df5] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5"
        >
          <Download size={14} /> Download PDF
        </a>
      </div>

      {/* Desktop footer */}
      <div className="hidden md:flex px-6 py-2.5 bg-white border-t border-[#e6e2d6] items-center justify-between gap-2 text-[11px] text-[#647187] shrink-0">
        <span>
          <strong className="text-[#141c2f]">{doc.fileName}</strong> -{" "}
          {doc.sizeLabel}
        </span>
        <a
          href={doc.url}
          target="_blank"
          rel="noreferrer"
          className="text-[#2f5df5] font-bold hover:underline inline-flex items-center gap-1"
        >
          Open full PDF <ExternalLink size={11} />
        </a>
      </div>
    </motion.div>
  );
}

export default function DocumentPreviewModal({
  isOpen,
  initialDoc = "cv",
  onClose,
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onClick={onClose}
          className="fixed inset-0 z-[110] bg-[#141c2f]/45 sm:backdrop-blur-[2px] flex items-center justify-center p-0 sm:p-5"
        >
          <DocumentDialog
            key={initialDoc}
            initialDoc={initialDoc}
            onClose={onClose}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
