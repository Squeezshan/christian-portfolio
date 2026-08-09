import React from "react";
import { useTheme } from "@/contexts/ThemeContext";
import { Project } from "@/data/portfolioData";
import { X, CheckCircle2, AlertCircle, Layers } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect } from "react";

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function ProjectModal({ project, isOpen, onClose }: ProjectModalProps) {
  const { theme } = useTheme();

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  if (!isOpen || !project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex min-h-full items-start justify-center overflow-y-auto overscroll-contain p-4 sm:items-center sm:p-6">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/70 backdrop-blur-sm"
        />

        {/* Modal Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className={`relative z-10 my-auto w-full max-w-4xl max-h-[calc(100dvh-2rem)] touch-pan-y overflow-y-auto overscroll-contain rounded-3xl border p-5 shadow-2xl sm:max-h-[90vh] md:p-8 ${
            theme === "dark"
              ? "bg-[#252525] border-[#b8f2e6]/30 text-[#b8f2e6]"
              : "bg-white border-[#aed9e0]/60 text-[#5e6472]"
          }`}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className={`absolute top-6 right-6 p-2.5 rounded-full border transition-all duration-300 ${
              theme === "dark"
                ? "bg-[#1c1c1c] border-[#b8f2e6]/30 text-[#b8f2e6] hover:bg-[#b8f2e6]/20"
                : "bg-gray-100 border-[#aed9e0] text-[#5e6472] hover:bg-[#aed9e0]/20"
            }`}
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Title & Tags */}
          <div className="mb-6 pr-12">
            <h2 id="project-modal-title" className="text-2xl md:text-4xl font-extrabold mb-3 break-words">{project.title}</h2>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag, i) => (
                <span
                  key={i}
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    theme === "dark"
                      ? "bg-[#b8f2e6]/10 text-[#b8f2e6] border border-[#b8f2e6]/30"
                      : "bg-[#aed9e0]/20 text-[#5e6472] border border-[#aed9e0]/40"
                  }`}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Full Description */}
          <div className="mb-8">
            <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
              <Layers className="w-5 h-5 opacity-70" /> Overview
            </h3>
            <p className="text-base leading-relaxed opacity-90">{project.fullDescription}</p>
          </div>

          {/* Key Features */}
          <div className="mb-8">
            <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 opacity-70" /> Key Features
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {project.features.map((feature, i) => (
                <li
                  key={i}
                  className={`p-3 rounded-xl border text-sm flex items-start gap-2.5 ${
                    theme === "dark"
                      ? "bg-[#1c1c1c]/50 border-[#b8f2e6]/15"
                      : "bg-gray-50 border-[#aed9e0]/30"
                  }`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-current mt-2 flex-shrink-0" />
                  <span className="opacity-90">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Challenges & Solutions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div
              className={`p-5 rounded-2xl border ${
                theme === "dark"
                  ? "bg-[#1c1c1c]/40 border-amber-500/20"
                  : "bg-amber-50/50 border-amber-200"
              }`}
            >
              <h4 className="text-lg font-bold mb-3 flex items-center gap-2 text-amber-500">
                <AlertCircle className="w-5 h-5" /> Challenges
              </h4>
              <ul className="space-y-2 text-sm opacity-90">
                {project.challenges.map((c, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span>•</span>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div
              className={`p-5 rounded-2xl border ${
                theme === "dark"
                  ? "bg-[#1c1c1c]/40 border-emerald-500/20"
                  : "bg-emerald-50/50 border-emerald-200"
              }`}
            >
              <h4 className="text-lg font-bold mb-3 flex items-center gap-2 text-emerald-500">
                <CheckCircle2 className="w-5 h-5" /> Solutions & Engineering
              </h4>
              <ul className="space-y-2 text-sm opacity-90">
                {project.solutions.map((s, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span>•</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
