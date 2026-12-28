"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => setIsVisible(window.scrollY > 520);
    window.addEventListener("scroll", toggleVisibility, { passive: true });
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 w-10 h-10 bg-white hover:bg-[#141c2f] text-[#141c2f] hover:text-white border border-[#ddd9cd] rounded-full flex items-center justify-center shadow-md transition-colors z-40 cursor-pointer"
        >
          <ArrowUp size={18} strokeWidth={2.3} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
