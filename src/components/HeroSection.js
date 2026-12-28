"use client";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowDownRight, FileText, Layers } from "lucide-react";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";

const StudioDiorama3D = dynamic(() => import("./StudioDiorama3D"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[356px] sm:h-[516px] lg:h-[596px] xl:h-[636px] rounded-[1.5rem] sm:rounded-[2rem] bg-[#ece8de] border border-[#dfdacf] flex items-center justify-center">
      <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#e0dcd0] text-xs font-semibold text-[#526076]">
        <span className="w-2 h-2 rounded-full bg-[#2f5df5] animate-pulse" />
        Loading 3D studio...
      </div>
    </div>
  ),
});

export default function HeroSection({ onOpenDocuments, pause3D = false }) {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative pt-20 sm:pt-24 pb-12 sm:pb-18 bg-[#f6f4ee] overflow-hidden"
      style={{
        backgroundImage:
          "radial-gradient(circle at 8% 12%, rgba(47,93,245,0.06), transparent 34%), radial-gradient(circle at 92% 88%, rgba(245,158,11,0.08), transparent 36%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[360px_1fr] xl:grid-cols-[390px_1fr] gap-6 sm:gap-8 lg:gap-10 items-center">
          {/* Compact Editorial Intro */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="order-2 lg:order-1"
          >
            <div className="inline-flex items-center gap-2 bg-white border border-[#e3dfd4] px-3 py-1 rounded-full text-[11px] font-semibold text-[#425066] mb-4 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              {profile.location}
            </div>

            <h1 className="text-[2.35rem] sm:text-5xl xl:text-[3.5rem] font-extrabold tracking-tight text-[#141c2f] leading-[1.06]">
              Joshua
              <span className="block text-[#2f5df5]">Hotama</span>
            </h1>

            <p className="mt-3 sm:mt-4 text-sm sm:text-base text-[#526076] leading-relaxed max-w-sm">
              {profile.tagline}
            </p>

            {/* Primary Actions - concise and distinct */}
            <div className="mt-6 flex flex-wrap gap-2">
              <a
                href="#work"
                className="inline-flex items-center gap-1.5 h-10 px-5 rounded-full bg-[#141c2f] hover:bg-[#2f5df5] text-white text-xs sm:text-sm font-bold shadow-sm transition-colors"
              >
                Projects
                <ArrowDownRight size={15} />
              </a>

              <button
                type="button"
                onClick={() => onOpenDocuments?.("cv")}
                className="inline-flex items-center gap-1.5 h-10 px-4 rounded-full bg-white hover:bg-[#efece3] text-[#141c2f] border border-[#dcd7ca] text-xs sm:text-sm font-bold transition-colors cursor-pointer"
              >
                <FileText size={14} className="text-[#2f5df5]" />
                CV
              </button>

              <button
                type="button"
                onClick={() => onOpenDocuments?.("portfolio")}
                className="inline-flex items-center gap-1.5 h-10 px-4 rounded-full bg-white hover:bg-[#efece3] text-[#141c2f] border border-[#dcd7ca] text-xs sm:text-sm font-bold transition-colors cursor-pointer"
              >
                <Layers size={14} className="text-[#f04e5e]" />
                Deck
              </button>
            </div>

            {/* Clean Single-Row Metrics */}
            <div className="mt-7 pt-5 border-t border-[#e2dfd5] grid grid-cols-3 gap-4 max-w-sm">
              <div>
                <p className="text-xl sm:text-2xl font-extrabold text-[#141c2f] font-mono">
                  {projects.length}
                </p>
                <p className="text-[11px] font-medium text-[#647187]">Shipped</p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-extrabold text-[#2f5df5] font-mono">
                  2+
                </p>
                <p className="text-[11px] font-medium text-[#647187]">Yrs Exp</p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-extrabold text-[#141c2f] font-mono">
                  3.59
                </p>
                <p className="text-[11px] font-medium text-[#647187]">UMN GPA</p>
              </div>
            </div>
          </motion.div>

          {/* Commanding Interactive 3D Daylight Diorama */}
          <div className="order-1 lg:order-2 w-full">
            <StudioDiorama3D
              onNavigate={scrollToSection}
              onOpenDocuments={onOpenDocuments}
              paused={pause3D}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
