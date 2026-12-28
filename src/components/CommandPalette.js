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
        <div className="fixed inset-0 z-[105] flex items-start justify-center pt-16 sm:pt-24 px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#141c2f]/35 backdrop-blur-sm"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Quick search"
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.18 }}
            className="relative w-full max-w-2xl bg-white rounded-3xl shadow-[0_30px_80px_-24px_rgba(20,28,47,0.28)] border border-[#e0dcd0] overflow-hidden z-10 flex flex-col max-h-[78vh]"
          >
            <div className="flex items-center gap-3 px-5 py-4 border-b border-[#ece8dc]">
              <Search className="text-[#2f5df5] shrink-0" size={18} />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects or tech stack…"
                autoFocus
                className="w-full text-sm text-[#141c2f] placeholder:text-[#8390a5] focus:outline-none bg-transparent"
              />
              <button
                onClick={onClose}
                className="px-2 py-0.5 bg-[#f2efe6] border border-[#e0dcd0] rounded-md text-[10px] font-mono text-[#526076] cursor-pointer"
              >
                ESC
              </button>
            </div>

            <div className="overflow-y-auto p-4 divide-y divide-[#f0ece1]">
              {!q && (
                <div className="pb-4">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-[#7a869a] mb-2 px-2">
                    Quick Actions
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {quickActions.map((action) => (
                      <button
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
                        className="flex items-center justify-between px-3 py-2.5 text-left rounded-xl hover:bg-[#f6f4ee] text-[#141c2f] transition-colors text-xs font-semibold group cursor-pointer"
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
                        key={project.id}
                        onClick={() => {
                          onClose?.();
                          onSelectProject?.(project);
                        }}
                        className="w-full text-left flex items-center justify-between p-2.5 rounded-xl hover:bg-[#f6f4ee] transition-colors group cursor-pointer"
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
                              {project.categoryLabel} · {project.tags[0]?.name}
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
