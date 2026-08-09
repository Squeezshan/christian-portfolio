import { useTheme } from "@/contexts/ThemeContext";
import { SOCIAL_LINKS } from "@/data/portfolioData";
import { Github, Linkedin, Mail, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function Hero() {
  const { theme } = useTheme();

  // Typewriter effect for roles
  const roles = [
    " Junior Software Developer",
    "Problem Solver"
  ];
  const [roleIndex, setRoleIndex] = useState(0);
  const [currentRoleText, setCurrentRoleText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [roleTypingSpeed, setRoleTypingSpeed] = useState(150);

  useEffect(() => {
    const fullText = roles[roleIndex];
    
    const handleTyping = () => {
      if (!isDeleting) {
        setCurrentRoleText(fullText.substring(0, currentRoleText.length + 1));
        if (currentRoleText === fullText) {
          setTimeout(() => setIsDeleting(true), 2000);
          setRoleTypingSpeed(100);
        }
      } else {
        setCurrentRoleText(fullText.substring(0, currentRoleText.length - 1));
        if (currentRoleText === "") {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
          setRoleTypingSpeed(150);
        }
      }
    };

    const timer = setTimeout(handleTyping, roleTypingSpeed);
    return () => clearTimeout(timer);
  }, [currentRoleText, isDeleting, roleIndex, roleTypingSpeed]);

  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const nameLetters = "Christian Sarmiento".split("");

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-28 pb-20 px-6"
    >
      {/* Background ambient glowing orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.25, 1],
            x: [0, 60, 0],
            y: [0, 40, 0],
            rotate: [0, 180, 360],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className={`absolute top-1/4 left-10 w-96 h-96 rounded-full blur-3xl opacity-20 ${
            theme === "dark" ? "bg-[#b8f2e6]" : "bg-[#aed9e0]"
          }`}
        />
        <motion.div
          animate={{
            scale: [1, 1.35, 1],
            x: [0, -50, 0],
            y: [0, -60, 0],
          }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          className={`absolute bottom-1/4 right-10 w-[32rem] h-[32rem] rounded-full blur-3xl opacity-20 ${
            theme === "dark" ? "bg-[#b8f2e6]" : "bg-[#aed9e0]"
          }`}
        />
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, type: "spring", stiffness: 60 }}
          className="lg:col-span-8 flex flex-col items-start text-left"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-6 border shadow-sm ${
              theme === "dark"
                ? "bg-[#b8f2e6]/10 border-[#b8f2e6]/30 text-[#b8f2e6] shadow-[#b8f2e6]/5"
                : "bg-[#aed9e0]/20 border-[#aed9e0]/50 text-[#5e6472] shadow-gray-200"
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-current animate-pulse" />
            Junior Software Developer
          </motion.div>

          {/* Heading with Uniform Letter Animation */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className={`text-2xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6 leading-tight ${
              theme === "dark" ? "text-[#b8f2e6]" : "text-[#5e6472]"
            }`}
          >
            <span>Hi, I'm </span>
            <span className="inline">
              {nameLetters.map((char, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: 0.2 + index * 0.03,
                    type: "spring",
                    stiffness: 200,
                    damping: 15,
                  }}
                  whileHover={{
                    scale: 1.25,
                    y: -6,
                    color: theme === "dark" ? "#ffffff" : "#1c1c1c",
                    transition: { duration: 0.1 },
                  }}
                  className={`${char === " " ? "inline" : "inline-block"} cursor-pointer origin-bottom transition-colors ${
                    theme === "dark" ? "text-[#b8f2e6]" : "text-[#5e6472]"
                  }`}
                >
                  {char === " " ? " " : char}
                </motion.span>
              ))}
            </span>
          </motion.h1>

          {/* Typewriter Subtitle */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className={`text-base sm:text-2xl font-semibold mb-6 min-h-10 h-auto flex flex-wrap items-center gap-1 sm:gap-2 ${
              theme === "dark" ? "text-[#b8f2e6]" : "text-[#5e6472]"
            }`}
          >
            <span>I am a</span>
            <span className={`inline-block max-w-full break-words border-b-2 pb-0.5 px-1 rounded transition-all ${
              theme === "dark" ? "border-[#b8f2e6] text-[#b8f2e6] bg-[#b8f2e6]/5" : "border-[#5e6472] text-[#5e6472] bg-[#aed9e0]/10"
            }`}>
              {currentRoleText}
            </span>
            <span className="animate-blink font-bold">|</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.5 }}
            className={`text-lg sm:text-xl font-light mb-8 max-w-2xl leading-relaxed ${
              theme === "dark" ? "text-[#b8f2e6]/80" : "text-[#5e6472]/90"
            }`}
          >
            Crafting robust applications and high-performance web solutions with clean architecture and modern technologies.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="flex flex-wrap gap-4 items-center mb-10"
          >
            <button
              onClick={scrollToProjects}
              className={`px-8 py-4 rounded-xl font-semibold flex items-center gap-3 transition-all duration-300 shadow-lg hover:scale-105 active:scale-95 ${
                theme === "dark"
                  ? "bg-[#b8f2e6] text-[#1c1c1c] hover:bg-[#b8f2e6]/90 shadow-[#b8f2e6]/20"
                  : "bg-[#5e6472] text-white hover:bg-[#5e6472]/90 shadow-gray-400/20"
              }`}
            >
              Explore Projects
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </button>

            <button
              onClick={scrollToContact}
              className={`px-8 py-4 rounded-xl font-semibold border-2 flex items-center gap-3 transition-all duration-300 hover:scale-105 active:scale-95 ${
                theme === "dark"
                  ? "border-[#b8f2e6]/30 text-[#b8f2e6] hover:bg-[#b8f2e6]/10 hover:border-[#b8f2e6]"
                  : "border-[#aed9e0] text-[#5e6472] hover:bg-[#aed9e0]/20 hover:border-[#5e6472]"
              }`}
            >
              Contact Me
            </button>
          </motion.div>

                   {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.5 }}
            className="flex items-center gap-4"
          >
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className={`p-3 rounded-xl border transition-all duration-300 hover:scale-110 ${
                theme === "dark"
                  ? "bg-[#252525] border-[#b8f2e6]/20 text-[#b8f2e6] hover:border-[#b8f2e6] hover:bg-[#b8f2e6]/20"
                  : "bg-white border-[#aed9e0] text-[#5e6472] hover:border-[#5e6472] hover:bg-[#aed9e0]/20"
              }`}
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={`p-3 rounded-xl border transition-all duration-300 hover:scale-110 ${
                theme === "dark"
                  ? "bg-[#252525] border-[#b8f2e6]/20 text-[#b8f2e6] hover:border-[#b8f2e6] hover:bg-[#b8f2e6]/20"
                  : "bg-white border-[#aed9e0] text-[#5e6472] hover:border-[#5e6472] hover:bg-[#aed9e0]/20"
              }`}
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <button
              onClick={scrollToContact}
              className={`p-3 rounded-xl border transition-all duration-300 hover:scale-110 ${
                theme === "dark"
                  ? "bg-[#252525] border-[#b8f2e6]/20 text-[#b8f2e6] hover:border-[#b8f2e6] hover:bg-[#b8f2e6]/20"
                  : "bg-white border-[#aed9e0] text-[#5e6472] hover:border-[#5e6472] hover:bg-[#aed9e0]/20"
              }`}
              aria-label="Email / Contact"
            >
              <Mail className="w-5 h-5" />
            </button>
          </motion.div>
        </motion.div>

        {/* Right Column: Profile Image Card with 3D Float */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="lg:col-span-4 flex justify-center relative"
        >
          <div className="relative group w-full max-w-sm">
            {/* Pulsing background glow */}
            <div
              className={`absolute -inset-4 rounded-3xl blur-2xl opacity-40 transition-all duration-700 group-hover:opacity-70 ${
                theme === "dark" ? "bg-[#b8f2e6]" : "bg-[#aed9e0]"
              }`}
            />

            {/* Profile Card Container */}
            <motion.div
              whileHover={{ scale: 1.02, rotate: 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className={`relative w-full aspect-[4/5] rounded-3xl overflow-hidden border-2 shadow-2xl ${
                theme === "dark"
                  ? "border-[#b8f2e6]/40 bg-[#252525]"
                  : "border-[#aed9e0]/80 bg-white"
              }`}
            >
              <img
                src="/tian.jpg"
                alt="Christian Sarmiento"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div
                className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${
                  theme === "dark"
                    ? "bg-gradient-to-t from-[#b8f2e6]/30 via-transparent to-transparent"
                    : "bg-gradient-to-t from-[#aed9e0]/40 via-transparent to-transparent"
                }`}
              />
            </motion.div>

            {/* Decorative Floating Rings */}
            <motion.div
              animate={{ y: [0, -15, 0], rotate: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className={`absolute -top-6 -right-6 w-24 h-24 rounded-full border-4 opacity-50 pointer-events-none ${
                theme === "dark" ? "border-[#b8f2e6]" : "border-[#aed9e0]"
              }`}
            />
            <motion.div
              animate={{ y: [0, 15, 0], rotate: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className={`absolute -bottom-8 -left-8 w-32 h-32 rounded-full border-4 opacity-40 pointer-events-none ${
                theme === "dark" ? "border-[#b8f2e6]" : "border-[#aed9e0]"
              }`}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
