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
  const [cvMode, setCvMode] = useState("pdf"); // 'pdf' | 'reader'

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const doc = profile.documents[activeDoc] || profile.documents.cv;

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={doc.label}
      initial={{ opacity: 0, scale: 0.96, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, y: 12 }}
      transition={{ type: "spring", damping: 28, stiffness: 320 }}
      onClick={(e) => e.stopPropagation()}
      className="w-full max-w-5xl h-[92vh] sm:h-[88vh] bg-[#fbfaf6] rounded-3xl border border-[#e0dcd0] shadow-[0_32px_90px_-24px_rgba(20,28,47,0.28)] flex flex-col overflow-hidden"
    >
      {/* Header */}
      <div className="px-4 sm:px-6 py-3.5 bg-white border-b border-[#e6e2d6] flex flex-wrap items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-1.5 bg-[#f2efe6] p-1 rounded-full border border-[#e5e1d5]">
          <button
            onClick={() => setActiveDoc("cv")}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
              activeDoc === "cv"
                ? "bg-white text-[#141c2f] shadow-sm"
                : "text-[#526076] hover:text-[#141c2f]"
            }`}
          >
            <FileText size={13} className="text-[#2f5df5]" />
            CV / Resume
          </button>
          <button
            onClick={() => setActiveDoc("portfolio")}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
              activeDoc === "portfolio"
                ? "bg-white text-[#141c2f] shadow-sm"
                : "text-[#526076] hover:text-[#141c2f]"
            }`}
          >
            <Layers size={13} className="text-[#f04e5e]" />
            Portfolio Deck
          </button>
        </div>

        <div className="flex items-center gap-2">
          {activeDoc === "cv" && (
            <div className="hidden sm:flex items-center gap-1 bg-[#f2efe6] p-1 rounded-full border border-[#e5e1d5]">
              <button
                onClick={() => setCvMode("pdf")}
                className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all cursor-pointer ${
                  cvMode === "pdf"
                    ? "bg-[#141c2f] text-white"
                    : "text-[#526076] hover:text-[#141c2f]"
                }`}
              >
                PDF Preview
              </button>
              <button
                onClick={() => setCvMode("reader")}
                className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all cursor-pointer ${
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
            className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-[#526076] hover:text-[#141c2f] bg-[#f2efe6] hover:bg-[#e8e4d8] transition-colors"
          >
            <ExternalLink size={13} /> Open
          </a>

          <a
            href={doc.url}
            download={doc.fileName}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold bg-[#2f5df5] hover:bg-[#2249cc] text-white shadow-sm transition-colors"
          >
            <Download size={13} /> Download PDF
          </a>

          <button
            onClick={onClose}
            aria-label="Close document preview"
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#526076] hover:text-[#141c2f] hover:bg-[#f2efe6] transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      {/* Mobile toggle for CV */}
      {activeDoc === "cv" && (
        <div className="flex sm:hidden items-center justify-center gap-1.5 px-4 py-2 bg-[#f6f4ee] border-b border-[#e6e2d6]">
          <button
            onClick={() => setCvMode("pdf")}
            className={`flex-1 py-1.5 rounded-full text-xs font-bold transition-all ${
              cvMode === "pdf"
                ? "bg-[#141c2f] text-white"
                : "bg-white text-[#526076] border border-[#e0dcd0]"
            }`}
          >
            <Eye size={12} className="inline mr-1" />
            PDF Preview
          </button>
          <button
            onClick={() => setCvMode("reader")}
            className={`flex-1 py-1.5 rounded-full text-xs font-bold transition-all ${
              cvMode === "reader"
                ? "bg-[#141c2f] text-white"
                : "bg-white text-[#526076] border border-[#e0dcd0]"
            }`}
          >
            <FileText size={12} className="inline mr-1" />
            Quick View
          </button>
        </div>
      )}

      {/* Body */}
      <div className="flex-1 min-h-0 overflow-hidden bg-[#efece3] relative">
        {activeDoc === "cv" && cvMode === "reader" ? (
          <div className="h-full overflow-y-auto p-4 sm:p-8">
            <div className="max-w-3xl mx-auto bg-white rounded-2xl border border-[#e5e1d5] shadow-sm p-6 sm:p-10 space-y-7">
              <div className="border-b border-[#ece8dc] pb-5">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#141c2f] tracking-tight">
                  {profile.name}
                </h2>
                <p className="text-sm font-semibold text-[#2f5df5] mt-1">
                  {profile.role}
                </p>
                <p className="text-xs text-[#526076] mt-2 flex flex-wrap gap-x-3 gap-y-1 font-mono">
                  <span>{profile.email}</span>
                  <span>·</span>
                  <span>{profile.phone}</span>
                  <span>·</span>
                  <span>{profile.location}</span>
                </p>
                <p className="text-sm text-[#425066] leading-relaxed mt-4">
                  {profile.bio}
                </p>
              </div>

              <div>
                <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#7a869a] mb-4">
                  <Briefcase size={14} className="text-[#2f5df5]" />
                  Experience
                </h3>
                <div className="space-y-4">
                  {profile.experience.map((job) => (
                    <div key={job.company} className="pb-4 border-b border-[#f0ece1] last:border-0 last:pb-0">
                      <div className="flex flex-wrap items-baseline justify-between gap-1">
                        <h4 className="font-bold text-sm text-[#141c2f]">
                          {job.role} — <span className="text-[#2f5df5]">{job.company}</span>
                        </h4>
                        <span className="text-xs font-mono text-[#6b788e]">
                          {job.period}
                        </span>
                      </div>
                      <ul className="mt-2 space-y-1 text-xs sm:text-sm text-[#425066] list-disc list-inside">
                        {job.highlights.map((h, i) => (
                          <li key={i}>{h}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#7a869a] mb-3">
                  <GraduationCap size={14} className="text-[#0d9488]" />
                  Education
                </h3>
                <div className="flex flex-wrap items-baseline justify-between gap-1">
                  <p className="font-bold text-sm text-[#141c2f]">
                    {profile.education.school}
                  </p>
                  <span className="text-xs font-mono text-[#6b788e]">
                    {profile.education.period}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#425066] mt-0.5">
                  {profile.education.degree} · GPA {profile.education.gpa}
                </p>
              </div>

              <div>
                <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#7a869a] mb-3">
                  <Code2 size={14} className="text-[#f04e5e]" />
                  Technical Skills
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {skillCategories.map((cat) => (
                    <div key={cat.id} className="p-3 rounded-xl bg-[#f8f6f0] border border-[#ece8dc]">
                      <p className="text-xs font-bold text-[#141c2f] mb-1.5">{cat.label}</p>
                      <p className="text-xs text-[#526076] leading-relaxed">
                        {cat.items.join(" · ")}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <iframe
            key={doc.url}
            src={`${doc.url}#view=FitH&toolbar=1`}
            title={doc.label}
            className="w-full h-full border-0 bg-[#e8e5dc]"
          />
        )}
      </div>

      {/* Footer Strip */}
      <div className="px-4 sm:px-6 py-2.5 bg-white border-t border-[#e6e2d6] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#647187] shrink-0">
        <span>
          <strong className="text-[#141c2f]">{doc.fileName}</strong> · {doc.sizeLabel}
        </span>
        <span className="flex items-center gap-3">
          <span className="hidden sm:inline">Can&apos;t scroll the PDF on mobile?</span>
          <a
            href={doc.url}
            target="_blank"
            rel="noreferrer"
            className="text-[#2f5df5] font-bold hover:underline"
          >
            Open full PDF ↗
          </a>
        </span>
      </div>
    </motion.div>
  );
}

export default function DocumentPreviewModal({ isOpen, initialDoc = "cv", onClose }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[110] bg-[#141c2f]/40 backdrop-blur-sm flex items-center justify-center p-2 sm:p-5"
        >
          <DocumentDialog key={initialDoc} initialDoc={initialDoc} onClose={onClose} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
