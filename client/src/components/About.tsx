import { useTheme } from "@/contexts/ThemeContext";
import { motion } from "framer-motion";
import { Terminal, Sparkles } from "lucide-react";

export default function About() {
  const { theme } = useTheme();

  return (
    <section id="about" className="py-24 px-6 relative overflow-hidden bg-transparent">
      {/* Background ambient light */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.2, 1], x: [0, -30, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          className={`absolute top-1/3 right-10 w-96 h-96 rounded-full blur-3xl opacity-10 ${
            theme === "dark" ? "bg-[#b8f2e6]" : "bg-[#aed9e0]"
          }`}
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Visual feature */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div
              className={`relative w-full max-w-md p-8 rounded-3xl border backdrop-blur-sm shadow-2xl ${
                theme === "dark"
                  ? "bg-[#252525]/80 border-[#b8f2e6]/20"
                  : "bg-white/90 border-[#aed9e0]/40"
              }`}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-amber-400" />
                <div className="w-3 h-3 rounded-full bg-emerald-400" />
                <span className="text-xs font-mono opacity-60 ml-auto">christian.config.ts</span>
              </div>

              <div className="space-y-4 font-mono text-sm">
                <div className="flex items-start gap-2">
                  <Terminal className="w-4 h-4 mt-1 opacity-70 flex-shrink-0" />
                  <p className="opacity-90">
                    <span className="text-purple-400">const</span> <span className="text-blue-400">developer</span> = &#123;
                  </p>
                </div>
                <div className="pl-6 space-y-1.5 opacity-80">
                  <p>name: <span className="text-emerald-400">"Christian Sarmiento"</span>,</p>
                  <p>role: <span className="text-emerald-400">"Junior Software Developer"</span>,</p>
                  <p>university: <span className="text-emerald-400">"Isabela State University"</span>,</p>
                  <p>focus: <span className="text-emerald-400">"AI & Machine Learning"</span>,</p>
                  <p>coffee: <span className="text-amber-400">true</span></p>
                </div>
                <p className="opacity-90">&#125;;</p>
              </div>

              {/* Decorative badge */}
              <div
                className={`mt-6 p-4 rounded-2xl border flex items-center gap-3 ${
                  theme === "dark"
                    ? "bg-[#1c1c1c] border-[#b8f2e6]/20 text-[#b8f2e6]"
                    : "bg-gray-50 border-[#aed9e0]/40 text-[#5e6472]"
                }`}
              >
                <Sparkles className="w-6 h-6 flex-shrink-0" />
                <div className="text-xs">
                  <p className="font-bold">Kupal Lang</p>
                  <p className="opacity-80">Building AI-powered web applications and practical systems.</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7"
          >
            <div className="mb-8">
              <h2
                className={`text-4xl md:text-5xl font-bold mb-4 ${
                  theme === "dark" ? "text-[#b8f2e6]" : "text-[#5e6472]"
                }`}
              >
                About Me
              </h2>
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "6rem" }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className={`h-1.5 rounded-full ${
                  theme === "dark" ? "bg-[#b8f2e6]" : "bg-[#aed9e0]"
                }`}
              />
            </div>

            <div className="space-y-6 text-lg leading-relaxed opacity-90">
              <p className="text-xl md:text-2xl font-light">
                I'm a 4th-year Computer Science student specializing in Business Analytics at Isabela State University with a passion for software development.
              </p>
              <p className="text-base md:text-lg opacity-90">
                I have hands-on experience building full-stack web applications, machine learning pipelines, and AI-driven solutions such as rice disease classifiers and automated OCR essay review platforms.
              </p>
              <p className="text-base md:text-lg opacity-90">
                Proficient in Python, JavaScript, Flask, and PostgreSQL, I enjoy turning complex real-world challenges into clean, performant, and impactful software products.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
