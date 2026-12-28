"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Eye,
  ArrowUpRight,
  Gamepad2,
  BarChart3,
  ShoppingBag,
  Globe,
  Database,
} from "lucide-react";
import { FigmaIcon } from "./SocialIcons";

function MiniBrowserPreview({ project, hostname }) {
  const isGame = project.category === "game";
  const isFullstack = project.category === "fullstack";
  const isShop = /commerce|store|shop|crochet/i.test(
    `${project.categoryLabel} ${project.description}`
  );
  const isDashboard = /dashboard|analytics|finance/i.test(
    `${project.categoryLabel} ${project.title} ${project.description}`
  );

  const theme = isGame
    ? {
        bg: "from-[#fff7ed] via-[#fef3c7]/70 to-[#fde68a]/40",
        bar: "bg-[#f59e0b]",
        tint: "bg-amber-500/15",
        accent: "text-[#b45309]",
        Icon: Gamepad2,
      }
    : isFullstack
    ? {
        bg: "from-[#f0fdfa] via-[#ccfbf1]/50 to-[#e0f2fe]/40",
        bar: "bg-[#0d9488]",
        tint: "bg-teal-500/15",
        accent: "text-[#0f766e]",
        Icon: Database,
      }
    : isDashboard
    ? {
        bg: "from-[#eff6ff] via-[#dbeafe]/60 to-[#eef2ff]/60",
        bar: "bg-[#2f5df5]",
        tint: "bg-blue-500/15",
        accent: "text-[#1d4ed8]",
        Icon: BarChart3,
      }
    : isShop
    ? {
        bg: "from-[#fff1f2] via-[#ffe4e6]/60 to-[#f8fafc]",
        bar: "bg-[#f04e5e]",
        tint: "bg-rose-500/15",
        accent: "text-[#be123c]",
        Icon: ShoppingBag,
      }
    : {
        bg: "from-[#f5f3ff] via-[#e0e7ff]/60 to-[#f6f4ee]",
        bar: "bg-[#4f46e5]",
        tint: "bg-indigo-500/15",
        accent: "text-[#3730a3]",
        Icon: Globe,
      };

  const Icon = theme.Icon;

  return (
    <div
      className={`w-full h-full bg-gradient-to-br ${theme.bg} p-4 pt-11 flex items-center justify-center`}
    >
      {/* Crisp Mini Browser Frame */}
      <div className="w-full h-full bg-white/95 rounded-xl border border-[#141c2f]/[0.08] shadow-[0_10px_28px_-14px_rgba(20,28,47,0.2)] overflow-hidden flex flex-col">
        {/* Top chrome */}
        <div className="h-6 bg-[#f7f5f0] border-b border-[#ece8dc] px-2.5 flex items-center justify-between gap-2 shrink-0">
          <div className="flex gap-1 shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-300" />
            <span className="w-1.5 h-1.5 rounded-full bg-amber-300" />
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-300" />
          </div>
          <span className="text-[9px] font-mono text-[#7a869a] truncate max-w-[70%] bg-white px-2 py-0.5 rounded border border-[#ece8dc]">
            {hostname || "live-app"}
          </span>
          <span className="w-4 shrink-0" />
        </div>

        {/* Tailored Wireframe Content */}
        <div className="flex-1 p-3 flex items-center gap-3 min-h-0">
          <div className={`w-10 h-10 rounded-xl ${theme.tint} ${theme.accent} flex items-center justify-center shrink-0`}>
            <Icon size={20} />
          </div>
          <div className="flex-1 min-w-0 space-y-1.5">
            <p className="text-xs font-extrabold text-[#141c2f] truncate">
              {project.title}
            </p>
            {isDashboard ? (
              <div className="flex items-end gap-1 h-7 pt-1">
                {[42, 68, 52, 86, 62, 95, 74].map((h, i) => (
                  <span
                    key={i}
                    style={{ height: `${h}%` }}
                    className={`flex-1 rounded-t-sm ${i === 5 ? theme.bar : "bg-[#e5e7eb]"}`}
                  />
                ))}
              </div>
            ) : isShop ? (
              <div className="grid grid-cols-3 gap-1.5 pt-0.5">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="h-7 rounded-md bg-[#f4f2ec] border border-[#eae6da] flex flex-col justify-end p-1">
                    <span className={`h-1 rounded-full ${i === 0 ? theme.bar : "bg-[#d6d3c9]"} w-2/3`} />
                  </div>
                ))}
              </div>
            ) : isGame ? (
              <div className="flex items-center gap-1.5 pt-0.5">
                {[0, 1, 2, 3].map((i) => (
                  <span
                    key={i}
                    className={`w-6 h-6 rounded-md border ${
                      i % 2 === 0
                        ? `${theme.tint} border-amber-300/70`
                        : "bg-[#f8f6f0] border-[#e6e2d6]"
                    }`}
                  />
                ))}
              </div>
            ) : (
              <div className="space-y-1.5 pt-0.5">
                <div className={`h-2 rounded-full ${theme.bar} w-3/4 opacity-80`} />
                <div className="h-2 rounded-full bg-[#eae6da] w-full" />
                <div className="h-2 rounded-full bg-[#f2efe7] w-2/3" />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProjectCard({ project, onPreview }) {
  const [imgFailed, setImgFailed] = useState(false);
  const isDesign = project.category === "design";
  const isGame = project.category === "game";
  const hasLocalImage = Boolean(project.image && project.image.startsWith("/"));

  const getBadgeStyle = () => {
    if (isDesign) return "bg-rose-50/95 text-rose-700 border-rose-200/80";
    if (isGame) return "bg-amber-50/95 text-amber-800 border-amber-200/80";
    if (project.category === "fullstack") return "bg-teal-50/95 text-teal-800 border-teal-200/80";
    return "bg-blue-50/95 text-blue-700 border-blue-200/80";
  };

  let hostname = "";
  try {
    hostname = new URL(project.link).hostname.replace(/^www\./, "");
  } catch {
    hostname = "";
  }

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.28 }}
      className="group bg-white rounded-2xl border border-[#e5e1d5] shadow-[0_8px_28px_-20px_rgba(20,28,47,0.16)] hover:shadow-[0_20px_44px_-22px_rgba(20,28,47,0.22)] hover:border-[#2f5df5]/40 transition-all duration-300 flex flex-col overflow-hidden"
    >
      {/* Preview Area */}
      <div className="relative aspect-[16/10] bg-[#efece3] overflow-hidden border-b border-[#ece8dc]">
        <span
          className={`absolute top-3 left-3 z-20 text-[10px] font-bold px-2.5 py-1 rounded-full border backdrop-blur-md ${getBadgeStyle()}`}
        >
          {project.categoryLabel}
        </span>

        {hasLocalImage && !imgFailed ? (
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <MiniBrowserPreview project={project} hostname={hostname} />
        )}

        {/* Light-Mode Hover Overlay */}
        <div className="hidden sm:flex absolute inset-0 bg-white/88 backdrop-blur-[3px] flex-col items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-250 z-30 p-4">
          {isDesign ? (
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2.5 rounded-full bg-[#141c2f] hover:bg-[#2f5df5] text-white text-xs font-bold flex items-center gap-2 shadow-sm transition-colors"
            >
              <FigmaIcon className="w-4 h-4" />
              Open Figma Prototype
            </a>
          ) : (
            <>
              <button
                onClick={onPreview}
                className="w-full max-w-[180px] py-2.5 px-4 rounded-full bg-[#2f5df5] hover:bg-[#2249cc] text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm transition-colors cursor-pointer"
              >
                {isGame ? <Gamepad2 size={14} /> : <Eye size={14} />}
                {isGame ? "Play Preview" : "Live Preview"}
              </button>
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="w-full max-w-[180px] py-2 px-4 rounded-full bg-white hover:bg-[#f2efe6] text-[#141c2f] border border-[#dcd7ca] text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
              >
                <ArrowUpRight size={14} /> Open Site
              </a>
            </>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-bold text-base text-[#141c2f] group-hover:text-[#2f5df5] transition-colors leading-snug">
              {project.title}
            </h3>
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              title="Open in new tab"
              className="text-[#7a869a] hover:text-[#2f5df5] p-1 rounded-lg hover:bg-[#f2efe6] transition-colors shrink-0"
            >
              <ArrowUpRight size={16} />
            </a>
          </div>
          <p className="text-xs sm:text-[13px] text-[#526076] leading-relaxed mt-1.5 line-clamp-2">
            {project.description}
          </p>
        </div>

        <div className="mt-4 pt-3.5 border-t border-[#f0ece1]">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag.name}
                className="text-[11px] font-mono font-medium px-2 py-0.5 rounded-md bg-[#f6f4ee] text-[#425066] border border-[#e6e2d6]"
              >
                {tag.name}
              </span>
            ))}
          </div>

          {/* Mobile Actions */}
          <div className="flex sm:hidden items-center gap-2 mt-3">
            {!isDesign && (
              <button
                onClick={onPreview}
                className="flex-1 py-2 px-3 rounded-full bg-[#2f5df5] text-white text-xs font-bold flex items-center justify-center gap-1"
              >
                <Eye size={13} /> Preview
              </button>
            )}
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="flex-1 py-2 px-3 rounded-full bg-[#f2efe6] text-[#141c2f] text-xs font-bold flex items-center justify-center gap-1"
            >
              <ArrowUpRight size={13} /> {isDesign ? "Figma" : "Visit"}
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
