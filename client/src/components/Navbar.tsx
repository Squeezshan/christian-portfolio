import { useTheme } from "@/contexts/ThemeContext";
import { NAV_ITEMS } from "@/data/portfolioData";
import { Sun, Moon, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();

  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("Home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
      const sections = NAV_ITEMS.map(item => item.toLowerCase());
      const current = sections.find(sec => {
        const el = document.getElementById(sec === "home" ? "hero" : sec);
        if (el) {
          const rect = el.getBoundingClientRect();
          return rect.top <= 150 && rect.bottom >= 150;
        }
        return false;
      });
      if (current) {
        const formatted = current.charAt(0).toUpperCase() + current.slice(1);
        setActiveSection(formatted === "Hero" ? "Home" : formatted);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (item: string) => {
    setMobileMenuOpen(false);
    const targetId = item.toLowerCase() === "home" ? "hero" : item.toLowerCase();
    const el = document.getElementById(targetId);
    if (el) {
      window.setTimeout(() => {
        const headerOffset = 88;
        const targetTop = el.getBoundingClientRect().top + window.scrollY - headerOffset;
        window.scrollTo({ top: Math.max(0, targetTop), behavior: "auto" });
      }, 0);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4 ${
        scrolled
          ? theme === "dark"
            ? "bg-[#1c1c1c]/90 backdrop-blur-md border-b border-[#b8f2e6]/15 shadow-lg shadow-black/20"
            : "bg-white/90 backdrop-blur-md border-b border-[#aed9e0]/30 shadow-md"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div
          onClick={() => scrollToSection("Home")}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div
            className={`w-10 h-10 rounded-full overflow-hidden flex items-center justify-center border transition-all duration-300 ${
              theme === "dark"
                ? "bg-[#252525] border-[#b8f2e6]/30 group-hover:border-[#b8f2e6] text-[#b8f2e6]"
                : "bg-white border-[#aed9e0] group-hover:border-[#5e6472] text-[#5e6472]"
            } shadow-sm`}
          >
            <img src="/tian.jpg" alt="Logo" className="w-full h-full object-cover rounded-full" />
          </div>
          <span
            className={`font-bold text-lg tracking-tight transition-colors ${
              theme === "dark" ? "text-[#b8f2e6]" : "text-[#5e6472]"
            }`}
          >
            Christian Sarmiento
          </span>
        </div>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-1 bg-transparent p-1.5 rounded-full">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item;
            return (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className={`relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  isActive
                    ? theme === "dark"
                      ? "text-[#1c1c1c] bg-[#b8f2e6] shadow-sm shadow-[#b8f2e6]/20"
                      : "text-white bg-[#5e6472] shadow-sm"
                    : theme === "dark"
                    ? "text-[#b8f2e6]/70 hover:text-[#b8f2e6] hover:bg-[#b8f2e6]/10"
                    : "text-[#5e6472]/70 hover:text-[#5e6472] hover:bg-[#aed9e0]/20"
                }`}
              >
                {item}
              </button>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            className={`p-2.5 rounded-full border transition-all duration-300 hover:scale-110 ${
              theme === "dark"
                ? "bg-[#252525] border-[#b8f2e6]/20 text-[#b8f2e6] hover:border-[#b8f2e6]"
                : "bg-white border-[#aed9e0] text-[#5e6472] hover:border-[#5e6472]"
            }`}
            aria-label="Toggle Theme"
          >
            {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`md:hidden p-2.5 rounded-full border transition-all duration-300 ${
              theme === "dark"
                ? "bg-[#252525] border-[#b8f2e6]/20 text-[#b8f2e6]"
                : "bg-white border-[#aed9e0] text-[#5e6472]"
            }`}
            aria-label="Toggle Mobile Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -20, height: 0 }}
            transition={{ duration: 0.2 }}
            className={`md:hidden absolute top-full left-0 right-0 border-b shadow-xl px-6 py-6 flex flex-col gap-3 ${
              theme === "dark"
                ? "bg-[#1c1c1c] border-[#b8f2e6]/20 text-[#b8f2e6]"
                : "bg-white border-[#aed9e0] text-[#5e6472]"
            }`}
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className={`text-left px-4 py-3 rounded-xl font-medium transition-all ${
                  activeSection === item
                    ? theme === "dark"
                      ? "bg-[#b8f2e6] text-[#1c1c1c]"
                      : "bg-[#5e6472] text-white"
                    : theme === "dark"
                    ? "hover:bg-[#b8f2e6]/10"
                    : "hover:bg-[#aed9e0]/20"
                }`}
              >
                {item}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
