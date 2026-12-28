"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ExternalLink,
  Loader2,
  Monitor,
  Tablet,
  Smartphone,
  RotateCw,
} from "lucide-react";

function ModalDialog({ onClose, url, title }) {
  const [loadedUrl, setLoadedUrl] = useState("");
  const [viewport, setViewport] = useState("desktop");
  const [frameKey, setFrameKey] = useState(0);

  const loading = Boolean(url && loadedUrl !== url);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const handleEsc = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => {
      window.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const viewportClass =
    viewport === "mobile"
      ? "w-full max-w-[375px] h-full rounded-2xl border-4 border-[#d6d2c6] shadow-xl overflow-hidden"
      : viewport === "tablet"
      ? "w-full max-w-[740px] h-full rounded-2xl border-4 border-[#d6d2c6] shadow-lg overflow-hidden"
      : "w-full h-full rounded-xl border border-[#e2dfd5] overflow-hidden";

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={title || "Live Preview"}
      initial={{ scale: 0.96, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.96, opacity: 0 }}
      transition={{ type: "spring", damping: 28, stiffness: 320 }}
      className="w-full h-full sm:h-[88vh] max-w-6xl bg-[#fbfaf6] sm:rounded-3xl overflow-hidden shadow-[0_32px_90px_-24px_rgba(20,28,47,0.28)] flex flex-col border border-[#e0dcd0]"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-3 sm:px-5 py-3 border-b border-[#e6e2d6] bg-white shrink-0 gap-2">
        <div className="flex items-center gap-3 min-w-0">
          <div className="hidden sm:flex gap-1.5 shrink-0">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
          </div>
          <div className="min-w-0">
            <p className="font-bold text-xs sm:text-sm text-[#141c2f] truncate">
              {title || "Live Preview"}
            </p>
            <p className="text-[10px] text-[#7a869a] font-mono truncate hidden sm:block">
              {url}
            </p>
          </div>
        </div>

        <div className="hidden md:flex items-center bg-[#f2efe6] p-1 rounded-full gap-0.5 shrink-0 border border-[#e5e1d5]">
          {[
            { id: "desktop", icon: Monitor, label: "Desktop" },
            { id: "tablet", icon: Tablet, label: "Tablet" },
            { id: "mobile", icon: Smartphone, label: "Mobile" },
          ].map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              onClick={() => setViewport(id)}
              className={`px-2.5 py-1 rounded-full text-[11px] font-bold flex items-center gap-1 transition-all cursor-pointer ${
                viewport === id
                  ? "bg-white text-[#141c2f] shadow-xs"
                  : "text-[#526076] hover:text-[#141c2f]"
              }`}
            >
              <Icon size={13} /> {label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            onClick={() => {
              setLoadedUrl("");
              setFrameKey((prev) => prev + 1);
            }}
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#526076] hover:text-[#141c2f] hover:bg-[#f2efe6] transition-colors cursor-pointer"
            title="Refresh"
          >
            <RotateCw size={14} />
          </button>

          <a
            href={url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#2f5df5] hover:bg-[#2249cc] text-white text-xs font-bold transition-colors"
          >
            <ExternalLink size={12} /> Open
          </a>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#526076] hover:text-[#141c2f] hover:bg-[#f2efe6] transition-colors cursor-pointer"
            aria-label="Close preview"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      {/* Preview Frame */}
      <div className="flex-1 bg-[#efece3] relative overflow-hidden flex items-center justify-center p-2 sm:p-4 min-h-0">
        {loading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#f6f4ee]/92 z-20 backdrop-blur-sm text-center p-4 gap-2">
            <Loader2 className="animate-spin text-[#2f5df5]" size={26} />
            <p className="text-xs font-semibold text-[#425066]">
              Loading preview…
            </p>
            <p className="text-[11px] text-[#7a869a] max-w-xs">
              Some hosts disable embedding; use &ldquo;Open&rdquo; to view directly.
            </p>
          </div>
        )}

        {url && (
          <div className={`transition-all duration-300 ${viewportClass}`}>
            <iframe
              key={`${url}-${frameKey}`}
              src={url}
              title={title || "Live site preview"}
              className="w-full h-full border-0 bg-white"
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
              onLoad={() => setLoadedUrl(url)}
            />
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default function ProjectPreviewModal({ isOpen, onClose, url, title }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-[#141c2f]/40 backdrop-blur-sm z-[110] flex items-center justify-center p-0 sm:p-5"
          onClick={onClose}
        >
          <ModalDialog key={url || "modal"} onClose={onClose} url={url} title={title} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
