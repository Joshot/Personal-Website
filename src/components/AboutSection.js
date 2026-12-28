"use client";
import { motion } from "framer-motion";
import { Briefcase, GraduationCap, MapPin, Download, Eye, Sparkles } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { profile } from "@/data/profile";

export default function AboutSection({ onOpenDocuments }) {
  return (
    <section id="about" className="py-18 sm:py-24 bg-white border-y border-[#e8e4da]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Portrait Column (4 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-4 lg:sticky lg:top-24"
          >
            <div className="max-w-sm mx-auto lg:mx-0">
              <div className="rounded-3xl overflow-hidden border border-[#e5e1d5] shadow-[0_20px_50px_-24px_rgba(20,28,47,0.18)] bg-[#f3f0e8] aspect-[4/5]">
                <img
                  src="/assets/img/Profile.jpg"
                  alt={profile.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="mt-4 flex flex-col gap-2 text-xs text-[#526076]">
                <div className="flex items-center gap-2">
                  <MapPin size={14} className="text-[#2f5df5] shrink-0" />
                  <span>{profile.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <GraduationCap size={14} className="text-[#0d9488] shrink-0" />
                  <span>
                    {profile.education.school} - {profile.education.period}
                  </span>
                </div>
              </div>

              {/* Compact CV & Deck Action Pair */}
              <div className="mt-5 flex flex-wrap gap-2">
                <button
                  onClick={() => onOpenDocuments?.("cv")}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#2f5df5] hover:bg-[#2249cc] text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  <Eye size={13} /> Preview CV
                </button>
                <a
                  href={profile.documents.cv.url}
                  download={profile.documents.cv.fileName}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#f6f4ee] hover:bg-[#ebe7dc] text-[#141c2f] border border-[#dfdbd0] text-xs font-bold transition-colors"
                >
                  <Download size={13} /> PDF
                </a>
              </div>
            </div>
          </motion.div>

          {/* Bio & Experience Column (8 cols) */}
          <div className="lg:col-span-8">
            <SectionHeading
              eyebrow="Background"
              title="Experience & craft"
              description={profile.bio}
            />

            {/* Work Experience Timeline */}
            <div className="space-y-4">
              {profile.experience.map((job, idx) => (
                <motion.article
                  key={job.company}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="p-5 sm:p-6 rounded-2xl bg-[#f9f8f4] border border-[#e7e3d8] hover:border-[#2f5df5]/35 transition-colors"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-2.5">
                    <div>
                      <h3 className="font-bold text-base text-[#141c2f] flex items-center gap-2">
                        <Briefcase size={15} className="text-[#2f5df5] shrink-0" />
                        {job.role}
                      </h3>
                      <p className="text-sm font-semibold text-[#526076] mt-0.5">
                        {job.company} - {job.location}
                      </p>
                    </div>
                    <span className="font-mono text-[11px] font-semibold text-[#425066] bg-white border border-[#e2dfd5] px-2.5 py-1 rounded-full shrink-0">
                      {job.period}
                    </span>
                  </div>

                  <ul className="space-y-1.5 text-sm text-[#425066] leading-relaxed list-disc list-inside marker:text-[#2f5df5]">
                    {job.highlights.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {job.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-mono font-medium px-2.5 py-0.5 rounded-md bg-white text-[#425066] border border-[#e4e0d5]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.article>
              ))}
            </div>

            {/* Education Card */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="mt-4 p-5 rounded-2xl bg-[#f3f6ff] border border-[#d6e0fb] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#2f5df5] mb-1">
                  Education
                </p>
                <p className="font-bold text-sm sm:text-base text-[#141c2f]">
                  {profile.education.degree} - {profile.education.school}
                </p>
                <p className="text-xs sm:text-sm text-[#4b5a73] mt-0.5">
                  {profile.education.focus}
                </p>
              </div>
              <div className="shrink-0 bg-white border border-[#d6e0fb] rounded-xl px-3.5 py-2 text-center">
                <p className="font-mono text-lg font-extrabold text-[#2f5df5] leading-none">
                  {profile.education.gpa.split(" ")[0]}
                </p>
                <p className="text-[10px] font-semibold text-[#647187] uppercase tracking-wider mt-1">
                  GPA / 4.00
                </p>
              </div>
            </motion.div>

            {/* Notable Academic / Engineering Builds from CV */}
            <div className="mt-8">
              <p className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-widest text-[#6b788e] mb-3">
                <Sparkles size={13} className="text-[#e5930b]" />
                Additional CV Highlights
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {profile.cvHighlights.map((item) => (
                  <div
                    key={item.title}
                    className="p-4 rounded-xl bg-white border border-[#e7e3d8]"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="font-bold text-sm text-[#141c2f]">{item.title}</p>
                      <span className="font-mono text-[10px] text-[#7a869a] shrink-0">
                        {item.period}
                      </span>
                    </div>
                    <p className="text-xs font-medium text-[#2f5df5] mt-0.5">{item.role}</p>
                    <p className="text-xs text-[#526076] mt-1.5 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
