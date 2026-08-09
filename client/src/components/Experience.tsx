import React from "react";
import { useTheme } from "@/contexts/ThemeContext";
import { EXPERIENCES } from "@/data/portfolioData";
import { Briefcase, MapPin, Calendar } from "lucide-react";
import { motion } from "framer-motion";

export default function Experience() {
  const { theme } = useTheme();

  return (
    <section id="experience" className="py-24 px-6 relative overflow-hidden bg-transparent">
      {/* Background ambient light */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.2, 1], x: [0, 40, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className={`absolute top-10 right-10 w-96 h-96 rounded-full blur-3xl opacity-10 ${
            theme === "dark" ? "bg-[#b8f2e6]" : "bg-[#aed9e0]"
          }`}
        />
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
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
            Experience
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

        {/* Timeline Container */}
        <div className="relative pl-6 md:pl-12 border-l-2 border-dashed border-[#b8f2e6]/20">
          {EXPERIENCES.map((exp, index) => (
            <motion.article
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative mb-12 last:mb-0 group"
            >
              {/* Timeline Node Dot */}
              <div
                className={`absolute -left-[31px] md:-left-[55px] top-1.5 w-6 h-6 rounded-full border-4 flex items-center justify-center transition-all duration-300 ${
                  theme === "dark"
                    ? "bg-[#b8f2e6] border-[#1c1c1c] group-hover:scale-125"
                    : "bg-[#aed9e0] border-[#fafafa] group-hover:scale-125"
                }`}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[#1c1c1c]" />
              </div>

              {/* Experience Card */}
              <div
                className={`p-6 md:p-8 rounded-2xl border transition-all duration-300 backdrop-blur-sm ${
                  theme === "dark"
                    ? "bg-[#252525]/80 border-[#b8f2e6]/20 hover:border-[#b8f2e6]/40 shadow-xl"
                    : "bg-white/90 border-[#aed9e0]/40 hover:border-[#5e6472]/40 shadow-lg"
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                  <div>
                    <h3
                      className={`text-2xl font-bold mb-1 ${
                        theme === "dark" ? "text-[#b8f2e6]" : "text-[#5e6472]"
                      }`}
                    >
                      {exp.title}
                    </h3>
                    <div className="flex items-center gap-2 text-lg font-medium opacity-90">
                      <Briefcase className="w-4 h-4" />
                      <span>{exp.company}</span>
                      <span className="opacity-50">•</span>
                      <span className="text-sm px-2.5 py-0.5 rounded-full bg-current/10">
                        {exp.type}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col md:items-end gap-1 text-sm opacity-80">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4" />
                      <span>{exp.period}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-4 h-4" />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>

                <ul className="space-y-2.5 mt-4">
                  {exp.description.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm md:text-base leading-relaxed opacity-90">
                      <span
                        className={`mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                          theme === "dark" ? "bg-[#b8f2e6]" : "bg-[#aed9e0]"
                        }`}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
