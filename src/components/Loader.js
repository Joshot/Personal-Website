"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Loader() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 550);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35 } }}
          className="fixed inset-0 bg-[#f6f4ee] z-[9999] flex flex-col items-center justify-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="flex items-center gap-2.5"
          >
            <div className="w-10 h-10 rounded-xl bg-[#141c2f] text-white font-extrabold flex items-center justify-center tracking-tight shadow-sm">
              JH
            </div>
            <span className="font-extrabold text-xl tracking-tight text-[#141c2f]">
              Joshua<span className="text-[#2f5df5]">.</span>
            </span>
          </motion.div>
          <div className="w-36 h-[3px] bg-[#e2dfd5] rounded-full mt-4 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="h-full bg-[#2f5df5] rounded-full"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
