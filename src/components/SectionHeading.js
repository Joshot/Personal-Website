"use client";
import { motion } from "framer-motion";

export default function SectionHeading({ eyebrow, title, description }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.45 }}
      className="mb-10 sm:mb-12"
    >
      {eyebrow && (
        <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#2f5df5] mb-2">
          {eyebrow}
        </p>
      )}
      <h2 className="text-2xl sm:text-4xl font-extrabold text-[#141c2f] tracking-tight leading-tight">
        {title}
      </h2>
      {description && (
        <p className="text-sm sm:text-base text-[#526076] mt-2.5 max-w-xl leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
}
