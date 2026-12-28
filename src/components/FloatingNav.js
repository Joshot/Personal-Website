"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Search, FileText, Menu, X, Compass } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "work", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export default function FloatingNav({ onOpenSearch, onOpenDocuments }) {
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
      const ids = ["home", "about", "skills", "work", "contact"];
      let current = "home";
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 160) {
          current = id;
        }
      });
      setActiveSection(current);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-3 sm:px-6 pt-[max(0.65rem,env(safe-area-inset-top))] pointer-events-none">
      <div
        className={`max-w-7xl mx-auto pointer-events-auto rounded-full px-3 sm:px-4 h-12 sm:h-14 flex items-center justify-between gap-2 sm:gap-3 transition-all duration-200 ${
          scrolled
            ? "bg-white/95 sm:bg-white/90 sm:backdrop-blur-md border border-[#dfdbd0] shadow-[0_8px_24px_-12px_rgba(20,28,47,0.16)]"
            : "bg-[#f6f4ee]/95 sm:bg-[#f6f4ee]/85 sm:backdrop-blur-sm border border-[#e6e2d6]"
        }`}
      >
        {/* Brand */}
        <a href="#home" className="flex items-center gap-2 shrink-0 group">
          <div className="w-8 h-8 rounded-lg bg-[#141c2f] group-hover:bg-[#2f5df5] text-white text-xs font-extrabold flex items-center justify-center transition-colors">
            JH
          </div>
          <span className="font-extrabold text-sm text-[#141c2f] tracking-tight hidden sm:inline">
            Joshua Hotama
          </span>
        </a>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Primary">
          {NAV_LINKS.map((item) => {
            const active = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  active
                    ? "bg-[#141c2f] text-white"
                    : "text-[#526076] hover:text-[#141c2f] hover:bg-[#efece3]"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onOpenSearch}
            title="Search (Ctrl+K)"
            aria-label="Open command search"
            className="h-8 sm:h-9 px-2.5 sm:px-3 rounded-full bg-[#efece3] hover:bg-[#e5e0d3] text-[#526076] hover:text-[#141c2f] text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Search size={14} />
            <span className="hidden lg:inline font-mono text-[10px] text-[#6f7b90]">Ctrl+K</span>
          </button>

          <button
            onClick={() => onOpenDocuments?.("cv")}
            className="h-8 sm:h-9 px-3 rounded-full bg-[#2f5df5] hover:bg-[#2249cc] text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
          >
            <FileText size={13} />
            <span>CV</span>
          </button>

          <Link
            href="/journey"
            className="hidden sm:inline-flex h-8 sm:h-9 px-3 rounded-full bg-white border border-[#dfdacf] hover:border-[#2f5df5]/50 text-[#141c2f] text-xs font-bold items-center gap-1.5 transition-colors"
          >
            <Compass size={13} className="text-[#0d9488]" />
            <span>Quest</span>
          </Link>

          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            className="md:hidden w-8 h-8 rounded-full flex items-center justify-center text-[#141c2f] hover:bg-[#efece3] cursor-pointer"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.16 }}
            className="md:hidden pointer-events-auto mt-2 mx-auto max-w-sm bg-white border border-[#e2dfd5] rounded-2xl shadow-xl p-2 flex flex-col gap-1"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className="px-4 py-2.5 rounded-xl text-sm font-semibold text-[#141c2f] hover:bg-[#f2efe6] transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="h-px bg-[#ece8dc] my-1" />
            <button
              onClick={() => {
                setMobileOpen(false);
                onOpenDocuments?.("portfolio");
              }}
              className="px-4 py-2.5 rounded-xl text-sm font-semibold text-left text-[#2f5df5] hover:bg-[#f2efe6] transition-colors"
            >
              Preview Portfolio Deck
            </button>
            <Link
              href="/journey"
              onClick={() => setMobileOpen(false)}
              className="px-4 py-2.5 rounded-xl text-sm font-semibold text-[#0d9488] hover:bg-[#f2efe6] transition-colors flex items-center gap-2"
            >
              <Compass size={15} /> Developer Quest
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
