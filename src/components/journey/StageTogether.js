"use client";
import { motion } from "framer-motion";
import { ArrowLeft, Download } from "lucide-react";
import Link from "next/link";
import { LinkedinIcon } from "../SocialIcons";

export default function StageTogether() {
  const textVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <section id="stage-06" className="py-24 bg-[#f6f4ee] relative z-10 border-t border-[#e5e1d5]">
      <div className="max-w-3xl mx-auto px-6 w-full text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ staggerChildren: 0.15 }}
          className="relative bg-white border border-[#e3dfd4] rounded-3xl p-10 md:p-16 shadow-sm"
        >
          <motion.span variants={textVariants} className="inline-flex items-center gap-2 bg-[#eff3ff] border border-[#d6e0fb] text-[#2f5df5] text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-wider mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2f5df5]" />
            Open to Collaborate
          </motion.span>

          <motion.h2 variants={textVariants} className="text-3xl md:text-5xl font-extrabold text-[#141c2f] mb-4 tracking-tight">
            Let&apos;s Build Together
          </motion.h2>
          <motion.p variants={textVariants} className="text-[#526076] text-sm md:text-base max-w-md mx-auto mb-8 leading-relaxed">
            Have an idea or product worth shipping? Reach out directly.
          </motion.p>

          <motion.div variants={textVariants} className="flex flex-wrap justify-center gap-3">
            <a
              href="/assets/cv/CV_Joshua.pdf"
              download="CV_Joshua_Hotama.pdf"
              className="bg-[#141c2f] hover:bg-[#2f5df5] text-white px-5 py-2.5 rounded-full font-bold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors"
            >
              <Download size={16} /> Download CV
            </a>
            <a
              href="mailto:joshuahh554@gmail.com"
              className="bg-[#2f5df5] hover:bg-[#2249cc] text-white px-5 py-2.5 rounded-full font-bold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors"
            >
              joshuahh554@gmail.com
            </a>
            <a
              href="https://www.linkedin.com/in/joshuahotama/"
              target="_blank"
              rel="noreferrer"
              className="bg-[#f6f4ee] hover:bg-[#ebe7dc] text-[#141c2f] border border-[#dfdbd0] px-5 py-2.5 rounded-full font-bold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors"
            >
              <LinkedinIcon className="w-4 h-4 text-[#0a66c2]" /> LinkedIn
            </a>
          </motion.div>
        </motion.div>

        <div className="mt-16 flex flex-col items-center gap-4">
          <Link
            href="/"
            className="group flex items-center gap-2 text-[#2f5df5] font-bold text-sm hover:text-[#141c2f] transition-colors"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            Back to 3D Studio
          </Link>
        </div>
      </div>
    </section>
  );
}
