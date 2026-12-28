"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  ExternalLink,
  FileText,
  Layers,
  ArrowRight,
  Mail,
  Compass,
  X,
} from "lucide-react";
import { projects } from "@/data/projects";
import { profile } from "@/data/profile";

export default function CommandPalette({
  isOpen,
  onToggle,
  onClose,
  onSelectProject,
  onOpenDocuments,
}) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (onToggle) onToggle();
        else if (isOpen) onClose?.();
      }
      if (e.key === "Escape" && isOpen) {
        onClose?.();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onToggle, onClose]);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  const q = query.toLowerCase().trim();
  const filteredProjects = projects.filter(
    (p) =>
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.categoryLabel.toLowerCase().includes(q) ||
      p.tags.some((t) => t.name.toLowerCase().includes(q))
  );

  const quickActions = [
    {
      label: "Preview & Download CV",
      icon: <FileText size={15} className="text-[#2f5df5]" />,
      action: () => onOpenDocuments?.("cv"),
    },
    {
      label: "Preview Portfolio Deck",
      icon: <Layers size={15} className="text-[#f04e5e]" />,
      action: () => onOpenDocuments?.("portfolio"),
    },
    {
      label: "Send Email",
      icon: <Mail size={15} className="text-[#0d9488]" />,
      href: `mailto:${profile.email}`,
    },
    {
      label: "Developer Quest",
      icon: <Compass size={15} className="text-[#d97706]" />,
      href: "/journey",
    },
    {
      label: "GitHub",
      icon: <ExternalLink size={15} className="text-[#526076]" />,
      href: profile.socials.github,
    },
    {
      label: "LinkedIn",
      icon: <ExternalLink size={15} className="text-[#0a66c2]" />,
      href: profile.socials.linkedin,
    },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[105] flex items-start justify-center pt-3 sm:pt-20 px-3 sm:px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#141c2f]/40 sm:backdrop-blur-[2px]"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Quick search"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.16 }}
            className="relative w-full max-w-2xl bg-white rounded-2xl sm:rounded-3xl shadow-[0_30px_80px_-24px_rgba(20,28,47,0.28)] border border-[#e0dcd0] overflow-hidden z-10 flex flex-col max-h-[88dvh] sm:max-h-[78vh]"
          >
            <div className="flex items-center gap-2.5 px-4 sm:px-5 py-3.5 border-b border-[#ece8dc] shrink-0">
              <Search className="text-[#2f5df5] shrink-0" size={18} />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects or stack..."
                autoFocus
                className="w-full min-w-0 text-sm text-[#141c2f] placeholder:text-[#8390a5] focus:outline-none bg-transparent"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="w-9 h-9 rounded-full bg-[#f2efe6] hover:bg-[#e5e1d5] flex items-center justify-center text-[#141c2f] shrink-0 cursor-pointer"
              >
                <X size={17} />
              </button>
            </div>

            <div className="overflow-y-auto overscroll-contain p-3.5 sm:p-4 divide-y divide-[#f0ece1]">
              {!q && (
                <div className="pb-4">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-[#7a869a] mb-2 px-2">
                    Quick Actions
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {quickActions.map((action) => (
                      <button
                        type="button"
                        key={action.label}
                        onClick={() => {
                          onClose?.();
                          if (action.action) action.action();
                          else if (action.href) {
                            window.open(
                              action.href,
                              action.href.startsWith("http") ? "_blank" : "_self"
                            );
                          }
                        }}
                        className="flex items-center justify-between px-3 py-2.5 text-left rounded-xl hover:bg-[#f6f4ee] active:bg-[#efece3] text-[#141c2f] transition-colors text-xs font-semibold group cursor-pointer"
                      >
                        <span className="flex items-center gap-2">
                          {action.icon}
                          {action.label}
                        </span>
                        <ArrowRight
                          size={13}
                          className="text-[#9aa5b8] group-hover:text-[#2f5df5] transition-colors"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className={q ? "" : "pt-4"}>
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#7a869a] mb-2 px-2">
                  Projects ({filteredProjects.length})
                </p>

                {filteredProjects.length === 0 ? (
                  <p className="text-center py-8 text-[#7a869a] text-xs">
                    No projects matching &ldquo;{query}&rdquo;
                  </p>
                ) : (
                  <div className="space-y-1 max-h-[300px] overflow-y-auto pr-1">
                    {filteredProjects.map((project) => (
                      <button
                        type="button"
                        key={project.id}
                        onClick={() => {
                          onClose?.();
                          onSelectProject?.(project);
                        }}
                        className="w-full text-left flex items-center justify-between p-2.5 rounded-xl hover:bg-[#f6f4ee] active:bg-[#efece3] transition-colors group cursor-pointer"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-8 h-8 rounded-lg bg-[#eff3ff] text-[#2f5df5] flex items-center justify-center shrink-0 font-mono font-bold text-xs">
                            {project.title.slice(0, 2).toUpperCase()}
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-[#141c2f] group-hover:text-[#2f5df5] truncate">
                              {project.title}
                            </p>
                            <p className="text-[11px] text-[#647187] truncate">
                              {project.categoryLabel} - {project.tags[0]?.name}
                            </p>
                          </div>
                        </div>
                        <ArrowRight
                          size={14}
                          className="text-[#9aa5b8] group-hover:text-[#2f5df5] shrink-0"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
