"use client";
import Link from "next/link";
import { profile } from "@/data/profile";

export default function Footer({ onOpenDocuments }) {
  return (
    <footer className="bg-white border-t border-[#e8e4da] py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#647187]">
        <p>
          © 2026 <strong className="text-[#141c2f]">{profile.name}</strong>
        </p>

        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          <a href="#home" className="hover:text-[#141c2f] transition-colors">
            Top
          </a>
          <a href="#about" className="hover:text-[#141c2f] transition-colors">
            About
          </a>
          <a href="#work" className="hover:text-[#141c2f] transition-colors">
            Projects
          </a>
          <Link href="/journey" className="hover:text-[#2f5df5] transition-colors font-semibold">
            Quest
          </Link>
          <button
            onClick={() => onOpenDocuments?.("cv")}
            className="hover:text-[#2f5df5] transition-colors cursor-pointer"
          >
            CV
          </button>
          <button
            onClick={() => onOpenDocuments?.("portfolio")}
            className="hover:text-[#f04e5e] transition-colors cursor-pointer"
          >
            Deck
          </button>
        </div>
      </div>
    </footer>
  );
}
