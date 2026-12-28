"use client";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowDownRight, FileText, Layers } from "lucide-react";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";

const StudioDiorama3D = dynamic(() => import("./StudioDiorama3D"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[420px] sm:h-[520px] lg:h-[620px] xl:h-[660px] rounded-[2rem] bg-[#f3f0e8] border border-[#e4e0d5] flex items-center justify-center">
      <div className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/90 border border-[#e4e0d5] text-xs font-semibold text-[#526076]">
        <span className="w-2 h-2 rounded-full bg-[#2f5df5] animate-pulse" />
        Loading 3D studio…
      </div>
    </div>
  ),
});

export default function HeroSection({ onOpenDocuments }) {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative pt-22 sm:pt-26 pb-14 sm:pb-20 bg-[#f6f4ee] overflow-hidden"
    >
      {/* Subtle sunlit corner glow */}
      <div className="pointer-events-none absolute -top-24 left-[-120px] w-[420px] h-[420px] rounded-full bg-[#2f5df5]/[0.06] blur-[100px]" />
      <div className="pointer-events-none absolute bottom-0 right-[-100px] w-[380px] h-[380px] rounded-full bg-[#f59e0b]/[0.08] blur-[110px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[360px_1fr] xl:grid-cols-[390px_1fr] gap-8 lg:gap-10 items-center">
          {/* Compact Editorial Intro */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="order-2 lg:order-1"
          >
            <div className="inline-flex items-center gap-2 bg-white border border-[#e3dfd4] px-3 py-1 rounded-full text-[11px] font-semibold text-[#425066] mb-5 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              {profile.location}
            </div>

            <h1 className="text-4xl sm:text-5xl xl:text-[3.5rem] font-extrabold tracking-tight text-[#141c2f] leading-[1.06]">
              Joshua
              <span className="block text-[#2f5df5]">Hotama</span>
            </h1>

            <p className="mt-4 text-sm sm:text-base text-[#526076] leading-relaxed max-w-sm">
              {profile.tagline}
            </p>

            {/* Primary Actions — concise & distinct */}
            <div className="mt-7 flex flex-wrap gap-2.5">
              <a
                href="#work"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#141c2f] hover:bg-[#2f5df5] text-white text-xs sm:text-sm font-bold shadow-sm transition-colors"
              >
                Projects
                <ArrowDownRight size={15} />
              </a>

              <button
                onClick={() => onOpenDocuments?.("cv")}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white hover:bg-[#efece3] text-[#141c2f] border border-[#dcd7ca] text-xs sm:text-sm font-bold transition-colors cursor-pointer"
              >
                <FileText size={14} className="text-[#2f5df5]" />
                CV
              </button>

              <button
                onClick={() => onOpenDocuments?.("portfolio")}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white hover:bg-[#efece3] text-[#141c2f] border border-[#dcd7ca] text-xs sm:text-sm font-bold transition-colors cursor-pointer"
              >
                <Layers size={14} className="text-[#f04e5e]" />
                Deck
              </button>
            </div>

            {/* Clean Single-Row Metrics (accurate counts!) */}
            <div className="mt-9 pt-6 border-t border-[#e2dfd5] grid grid-cols-3 gap-4 max-w-sm">
              <div>
                <p className="text-2xl font-extrabold text-[#141c2f] font-mono">
                  {projects.length}
                </p>
                <p className="text-[11px] font-medium text-[#647187]">Shipped</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-[#2f5df5] font-mono">
                  2+
                </p>
                <p className="text-[11px] font-medium text-[#647187]">Yrs Exp</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-[#141c2f] font-mono">
                  3.59
                </p>
                <p className="text-[11px] font-medium text-[#647187]">UMN GPA</p>
              </div>
            </div>
          </motion.div>

          {/* Commanding Interactive 3D Daylight Diorama */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="order-1 lg:order-2 w-full"
          >
            <StudioDiorama3D
              onNavigate={scrollToSection}
              onOpenDocuments={onOpenDocuments}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
