"use client";
import { useState, useEffect, useCallback } from "react";
import Loader from "@/components/Loader";
import FloatingNav from "@/components/FloatingNav";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import CommandPalette from "@/components/CommandPalette";
import ProjectPreviewModal from "@/components/ProjectPreviewModal";
import DocumentPreviewModal from "@/components/DocumentPreviewModal";

export default function Home() {
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [activeModalProject, setActiveModalProject] = useState(null);
  const [docModal, setDocModal] = useState({ open: false, doc: "cv" });

  useEffect(() => {
    if (typeof window !== "undefined") {
      if ("scrollRestoration" in window.history) {
        window.history.scrollRestoration = "manual";
      }
      if (window.location.hash) {
        window.history.replaceState(
          null,
          "",
          window.location.pathname + window.location.search
        );
      }
      window.scrollTo(0, 0);
    }
  }, []);

  const openDocuments = useCallback((doc = "cv") => {
    setDocModal({ open: true, doc });
  }, []);

  const handleSelectProject = (project) => {
    if (project.category === "design") {
      window.open(project.link, "_blank", "noopener,noreferrer");
    } else {
      setActiveModalProject(project);
    }
  };

  return (
    <>
      <Loader />
      <FloatingNav
        onOpenSearch={() => setIsCommandOpen(true)}
        onOpenDocuments={openDocuments}
      />

      <main className="flex-1">
        <HeroSection
          onOpenDocuments={openDocuments}
          pause3D={isCommandOpen || Boolean(activeModalProject) || docModal.open}
        />
        <AboutSection onOpenDocuments={openDocuments} />
        <SkillsSection />
        <ProjectsSection onOpenDocuments={openDocuments} />
        <ContactSection onOpenDocuments={openDocuments} />
      </main>

      <Footer onOpenDocuments={openDocuments} />
      <BackToTop />

      <CommandPalette
        isOpen={isCommandOpen}
        onToggle={() => setIsCommandOpen((prev) => !prev)}
        onClose={() => setIsCommandOpen(false)}
        onSelectProject={handleSelectProject}
        onOpenDocuments={openDocuments}
      />

      <ProjectPreviewModal
        isOpen={!!activeModalProject}
        onClose={() => setActiveModalProject(null)}
        url={activeModalProject?.link}
        title={activeModalProject?.title}
      />

      <DocumentPreviewModal
        isOpen={docModal.open}
        initialDoc={docModal.doc}
        onClose={() => setDocModal((prev) => ({ ...prev, open: false }))}
      />
    </>
  );
}
