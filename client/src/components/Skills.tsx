import React from "react";
import { useTheme } from "@/contexts/ThemeContext";
import { SKILL_CATEGORIES } from "@/data/portfolioData";
import { Code2, Server, Terminal, Database, Wrench, BarChart3 } from "lucide-react";
import { motion } from "framer-motion";

const CATEGORY_ICONS = [Code2, Server, Terminal, Database, Wrench, BarChart3];

export default function Skills() {
  const { theme } = useTheme();

  return (
    <section id="skills" className="py-24 px-6 relative overflow-hidden bg-transparent">
      {/* Background ambient lighting */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.25, 1], y: [0, 40, 0] }}
          transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
          className={`absolute bottom-10 left-20 w-96 h-96 rounded-full blur-3xl opacity-10 ${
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
            Skills & Expertise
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

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((cat, index) => {
            const IconComponent = CATEGORY_ICONS[index % CATEGORY_ICONS.length];
            return (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -6, transition: { duration: 0.3 } }}
                className={`p-6 rounded-3xl border backdrop-blur-sm transition-all duration-300 flex flex-col justify-between ${
                  theme === "dark"
                    ? "bg-[#252525]/80 border-[#b8f2e6]/20 hover:border-[#b8f2e6]/50 shadow-xl"
                    : "bg-white/90 border-[#aed9e0]/40 hover:border-[#5e6472]/50 shadow-lg"
                }`}
              >
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div
                      className={`p-3 rounded-2xl border ${
                        theme === "dark"
                          ? "bg-[#1c1c1c] border-[#b8f2e6]/30 text-[#b8f2e6]"
                          : "bg-gray-100 border-[#aed9e0] text-[#5e6472]"
                      }`}
                    >
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <h3
                      className={`text-xl font-bold ${
                        theme === "dark" ? "text-[#b8f2e6]" : "text-[#5e6472]"
                      }`}
                    >
                      {cat.title}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill, i) => (
                      <span
                        key={i}
                        className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium border transition-all duration-300 ${
                          theme === "dark"
                            ? "bg-[#1c1c1c]/60 border-[#b8f2e6]/15 text-[#b8f2e6]/90 hover:border-[#b8f2e6]/50 hover:bg-[#b8f2e6]/10"
                            : "bg-gray-50 border-[#aed9e0]/40 text-[#5e6472] hover:border-[#5e6472]/60 hover:bg-[#aed9e0]/20"
                        }`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
