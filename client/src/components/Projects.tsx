import React, { useState } from "react";
import { useTheme } from "@/contexts/ThemeContext";
import { PROJECTS, Project } from "@/data/portfolioData";
import ProjectModal from "./ProjectModal";
import { ArrowRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export default function Projects() {
  const { theme } = useTheme();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const handleOpenModal = (project: Project) => {
    setSelectedProject(project);
    setModalOpen(true);
  };

  return (
    <section id="projects" className="py-24 px-6 relative overflow-hidden bg-transparent">
      {/* Background ambient lighting */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.25, 1], y: [0, -50, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          className={`absolute bottom-20 left-10 w-[30rem] h-[30rem] rounded-full blur-3xl opacity-10 ${
            theme === "dark" ? "bg-[#b8f2e6]" : "bg-[#aed9e0]"
          }`}
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2
            className={`text-4xl md:text-5xl font-bold mb-4 ${
              theme === "dark" ? "text-[#b8f2e6]" : "text-[#5e6472]"
            }`}
          >
            Featured Projects
          </h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "6rem" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className={`h-1.5 mx-auto rounded-full ${
              theme === "dark" ? "bg-[#b8f2e6]" : "bg-[#aed9e0]"
            }`}
          />
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -6, transition: { duration: 0.3 } }}
              className={`group relative rounded-3xl p-8 border transition-all duration-500 flex flex-col justify-between backdrop-blur-sm ${
                theme === "dark"
                  ? "bg-[#252525]/80 border-[#b8f2e6]/20 hover:border-[#b8f2e6]/50 shadow-2xl"
                  : "bg-white/90 border-[#aed9e0]/40 hover:border-[#5e6472]/50 shadow-xl"
              }`}
            >
              <div>
                {/* Header Badge */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span
                      className={`w-3 h-3 rounded-full ${
                        project.featured ? "bg-emerald-400 animate-pulse" : "bg-current opacity-40"
                      }`}
                    />
                    <span className="text-xs uppercase tracking-wider font-semibold opacity-70">
                      {project.featured ? "Featured Project" : "Application"}
                    </span>
                  </div>
                  <Sparkles className="w-5 h-5 opacity-40 group-hover:opacity-100 transition-opacity" />
                </div>

                <h3
                  className={`text-2xl font-bold mb-3 transition-colors ${
                    theme === "dark"
                      ? "text-[#b8f2e6] group-hover:text-white"
                      : "text-[#5e6472] group-hover:text-black"
                  }`}
                >
                  {project.title}
                </h3>

                <p className="text-sm md:text-base leading-relaxed opacity-90 mb-6 line-clamp-3">
                  {project.shortDescription}
                </p>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        theme === "dark"
                          ? "bg-[#b8f2e6]/10 text-[#b8f2e6] border border-[#b8f2e6]/20"
                          : "bg-[#aed9e0]/20 text-[#5e6472] border border-[#aed9e0]/30"
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="flex items-center justify-between pt-4 border-t border-current/10">
                <button
                  onClick={() => handleOpenModal(project)}
                  className={`text-sm font-semibold flex items-center gap-2 px-6 py-3 rounded-xl border transition-all w-full justify-center ${
                    theme === "dark"
                      ? "bg-[#1c1c1c] border-[#b8f2e6]/30 text-[#b8f2e6] hover:bg-[#b8f2e6]/20"
                      : "bg-gray-100 border-[#aed9e0] text-[#5e6472] hover:bg-[#aed9e0]/20"
                  }`}
                >
                  <span>View Details & Description</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </section>
  );
}
