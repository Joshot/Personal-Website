"use client";
import { motion } from "framer-motion";
import { Code2, Database, Palette, Workflow } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { skillCategories } from "@/data/skills";

const CATEGORY_META = {
  frontend: { icon: Code2, iconBg: "bg-blue-50 text-[#2f5df5]" },
  backend: { icon: Database, iconBg: "bg-teal-50 text-[#0d9488]" },
  design: { icon: Palette, iconBg: "bg-rose-50 text-[#f04e5e]" },
  workflow: { icon: Workflow, iconBg: "bg-amber-50 text-[#d97706]" },
};

export default function SkillsSection() {
  return (
    <section id="skills" className="py-18 sm:py-22 bg-[#f6f4ee]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="Toolkit"
          title="Skills & stack"
          description="Languages, frameworks, and tools used across enterprise apps, client builds, and UI prototypes."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {skillCategories.map((cat, idx) => {
            const meta = CATEGORY_META[cat.id] || CATEGORY_META.frontend;
            const Icon = meta.icon;
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="bg-white rounded-2xl border border-[#e5e1d5] p-5 sm:p-6 shadow-[0_8px_24px_-18px_rgba(20,28,47,0.12)] flex flex-col"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${meta.iconBg}`}>
                    <Icon size={18} />
                  </div>
                  <h3 className="font-bold text-base text-[#141c2f]">{cat.label}</h3>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {cat.items.map((item) => (
                    <span
                      key={item}
                      className="text-xs font-medium px-2.5 py-1 rounded-lg bg-[#f6f4ee] text-[#2c384f] border border-[#e6e2d6] hover:border-[#2f5df5]/40 hover:bg-[#eff3ff] hover:text-[#2f5df5] transition-colors cursor-default"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
