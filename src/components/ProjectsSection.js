"use client";
import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, LayoutGrid, List, Eye, ArrowUpRight, Layers } from "lucide-react";
import SectionHeading from "./SectionHeading";
import ProjectCard from "./ProjectCard";
import ProjectPreviewModal from "./ProjectPreviewModal";
import { projects } from "@/data/projects";

export default function ProjectsSection({ onOpenDocuments }) {
  const [filter, setFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState("grid");
  const [preview, setPreview] = useState(null);

  const categories = [
    { id: "all", label: "All" },
    { id: "web", label: "Web Apps" },
    { id: "fullstack", label: "Full Stack" },
    { id: "game", label: "Games" },
    { id: "design", label: "UI/UX" },
  ];

  const filteredProjects = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return projects.filter((p) => {
      const matchesCat = filter === "all" || p.category === filter;
      const matchesSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.tags.some((t) => t.name.toLowerCase().includes(q));
      return matchesCat && matchesSearch;
    });
  }, [filter, searchQuery]);

  const countFor = (id) =>
    id === "all" ? projects.length : projects.filter((p) => p.category === id).length;

  return (
    <section id="work" className="py-18 sm:py-24 bg-white border-y border-[#e8e4da]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-2">
          <SectionHeading
            eyebrow="Selected Work"
            title={`Projects (${projects.length})`}
            description="Shipped web platforms, dashboards, mini-games, and Figma prototypes."
          />

          <button
            onClick={() => onOpenDocuments?.("portfolio")}
            className="self-start sm:self-center mb-6 sm:mb-10 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#f6f4ee] hover:bg-[#141c2f] text-[#141c2f] hover:text-white border border-[#dfdbd0] text-xs font-bold transition-colors shrink-0 cursor-pointer"
          >
            <Layers size={14} className="text-[#f04e5e]" />
            Portfolio PDF Deck
          </button>
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-[#f9f8f4] p-3 sm:p-4 rounded-2xl border border-[#e7e3d8] mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          {/* Categories */}
          <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-0.5 lg:pb-0">
            {categories.map((cat) => {
              const active = filter === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setFilter(cat.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap flex items-center gap-1.5 transition-all cursor-pointer ${
                    active
                      ? "bg-[#141c2f] text-white"
                      : "bg-white text-[#526076] border border-[#e4e0d5] hover:text-[#141c2f]"
                  }`}
                >
                  <span>{cat.label}</span>
                  <span
                    className={`font-mono text-[10px] ${
                      active ? "text-white/70" : "text-[#8390a5]"
                    }`}
                  >
                    {countFor(cat.id)}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search + View Toggle */}
          <div className="flex items-center gap-2">
            <div className="relative flex-1 lg:w-64">
              <Search
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8390a5]"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter by title or stack…"
                className="w-full pl-8 pr-3 py-1.5 bg-white border border-[#e2dfd5] rounded-full text-xs text-[#141c2f] placeholder:text-[#8390a5] focus:outline-none focus:border-[#2f5df5]"
              />
            </div>

            <div className="flex items-center bg-white border border-[#e2dfd5] p-0.5 rounded-full shrink-0">
              <button
                onClick={() => setViewMode("grid")}
                title="Grid view"
                aria-label="Grid view"
                className={`p-1.5 rounded-full transition-colors cursor-pointer ${
                  viewMode === "grid"
                    ? "bg-[#141c2f] text-white"
                    : "text-[#647187] hover:text-[#141c2f]"
                }`}
              >
                <LayoutGrid size={14} />
              </button>
              <button
                onClick={() => setViewMode("list")}
                title="List view"
                aria-label="List view"
                className={`p-1.5 rounded-full transition-colors cursor-pointer ${
                  viewMode === "list"
                    ? "bg-[#141c2f] text-white"
                    : "text-[#647187] hover:text-[#141c2f]"
                }`}
              >
                <List size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 ? (
          <div className="p-12 rounded-2xl bg-[#f9f8f4] border border-[#e7e3d8] text-center">
            <p className="font-bold text-[#141c2f] text-sm">No matching projects</p>
            <button
              onClick={() => {
                setFilter("all");
                setSearchQuery("");
              }}
              className="mt-3 px-4 py-2 rounded-full bg-[#2f5df5] text-white text-xs font-bold cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : viewMode === "grid" ? (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
          >
            <AnimatePresence>
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onPreview={() => setPreview(project)}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="rounded-2xl border border-[#e5e1d5] bg-white overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-[#f9f8f4] border-b border-[#e5e1d5] text-[#647187] uppercase tracking-wider font-bold">
                    <th className="py-3.5 px-5">Project</th>
                    <th className="py-3.5 px-4">Type</th>
                    <th className="py-3.5 px-4">Stack</th>
                    <th className="py-3.5 px-4 hidden md:table-cell">Summary</th>
                    <th className="py-3.5 px-5 text-right">Link</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f0ece1]">
                  {filteredProjects.map((project) => (
                    <tr key={project.id} className="hover:bg-[#faf8f2] transition-colors">
                      <td className="py-3.5 px-5 font-bold text-[#141c2f]">
                        {project.title}
                      </td>
                      <td className="py-3.5 px-4 text-[#526076] whitespace-nowrap">
                        {project.categoryLabel}
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="flex flex-wrap gap-1">
                          {project.tags.map((t) => (
                            <span
                              key={t.name}
                              className="text-[10px] font-mono bg-[#f6f4ee] text-[#425066] px-2 py-0.5 rounded border border-[#e6e2d6]"
                            >
                              {t.name}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-[#526076] max-w-xs truncate hidden md:table-cell">
                        {project.description}
                      </td>
                      <td className="py-3.5 px-5 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          {project.category !== "design" && (
                            <button
                              onClick={() => setPreview(project)}
                              className="px-2.5 py-1 rounded-full bg-[#eff3ff] text-[#2f5df5] font-bold flex items-center gap-1 cursor-pointer"
                            >
                              <Eye size={12} /> Preview
                            </button>
                          )}
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noreferrer"
                            className="px-2.5 py-1 rounded-full bg-[#f2efe6] text-[#141c2f] font-bold flex items-center gap-1 hover:bg-[#e7e2d5]"
                          >
                            <ArrowUpRight size={12} /> Open
                          </a>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      <ProjectPreviewModal
        isOpen={!!preview}
        onClose={() => setPreview(null)}
        url={preview?.link}
        title={preview?.title}
      />
    </section>
  );
}
