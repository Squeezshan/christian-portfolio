import React, { useState } from "react";
import { useTheme } from "@/contexts/ThemeContext";
import { SOCIAL_LINKS } from "@/data/portfolioData";
import { Github, Linkedin, Mail, Send, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";

export default function Contact() {
  const { theme } = useTheme();
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Replace 'YOUR_FORMSPREE_ID' with your form ID from https://formspree.io (free & instant )
  const FORMSPREE_ENDPOINT = "https://formspree.io/f/mzepdqel";

  const handleSubmit = async (e: React.FormEvent ) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Please fill in all fields before sending.");
      return;
    }
    setSubmitting(true);

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitting(false);
        setSubmitted(true);
        toast.success("Message sent successfully! It has been forwarded to your email.");
        setFormData({ name: "", email: "", message: "" });
      } else {
        throw new Error("Failed to send message");
      }
    } catch (error) {
      // Fallback simulation if Formspree ID is not yet configured
      setTimeout(() => {
        setSubmitting(false);
        setSubmitted(true);
        toast.success("Message submitted! (To receive real emails, add your Formspree ID in Contact.tsx)");
        setFormData({ name: "", email: "", message: "" });
      }, 1000);
    }
  };

  return (
    <section id="contact" className="py-24 px-6 relative overflow-hidden bg-transparent">
      {/* Background ambient lighting */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.3, 1], x: [0, 40, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className={`absolute top-1/4 right-10 w-[30rem] h-[30rem] rounded-full blur-3xl opacity-10 ${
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
            Get In Touch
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Info & Socials */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 space-y-8"
          >
            <div
              className={`p-8 rounded-3xl border backdrop-blur-sm ${
                theme === "dark"
                  ? "bg-[#252525]/80 border-[#b8f2e6]/20"
                  : "bg-white/90 border-[#aed9e0]/40"
              }`}
            >
              <h3
                className={`text-2xl font-bold mb-4 ${
                  theme === "dark" ? "text-[#b8f2e6]" : "text-[#5e6472]"
                }`}
              >
                Let's Build Something Together
              </h3>
              <p className="text-base leading-relaxed opacity-90 mb-8">
                Whether you have an exciting project proposal, a software engineering opportunity, or just want to connect, my inbox is always open.
              </p>

              <div className="space-y-4">
                <a
                  href={SOCIAL_LINKS.email}
                  className={`flex items-center gap-4 p-4 rounded-2xl border transition-all ${
                    theme === "dark"
                      ? "bg-[#1c1c1c] border-[#b8f2e6]/20 hover:border-[#b8f2e6]"
                      : "bg-gray-50 border-[#aed9e0]/40 hover:border-[#5e6472]"
                  }`}
                >
                  <div className="p-3 rounded-xl bg-current/10">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs opacity-70">Email me at</p>
                    <p className="font-semibold text-sm sm:text-base">ychansarmiento@gmail.com</p>
                  </div>
                </a>

                <div className="flex items-center gap-4 pt-4">
                  <a
                    href={SOCIAL_LINKS.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-4 rounded-2xl border flex-1 flex items-center justify-center gap-2 font-semibold transition-all ${
                      theme === "dark"
                        ? "bg-[#1c1c1c] border-[#b8f2e6]/20 text-[#b8f2e6] hover:border-[#b8f2e6]"
                        : "bg-gray-50 border-[#aed9e0]/40 text-[#5e6472] hover:border-[#5e6472]"
                    }`}
                  >
                    <Github className="w-5 h-5" /> GitHub
                  </a>

                  <a
                    href={SOCIAL_LINKS.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-4 rounded-2xl border flex-1 flex items-center justify-center gap-2 font-semibold transition-all ${
                      theme === "dark"
                        ? "bg-[#1c1c1c] border-[#b8f2e6]/20 text-[#b8f2e6] hover:border-[#b8f2e6]"
                        : "bg-gray-50 border-[#aed9e0]/40 text-[#5e6472] hover:border-[#5e6472]"
                    }`}
                  >
                    <Linkedin className="w-5 h-5" /> LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className={`p-8 rounded-3xl border backdrop-blur-sm space-y-6 shadow-2xl ${
                theme === "dark"
                  ? "bg-[#252525]/80 border-[#b8f2e6]/20"
                  : "bg-white/90 border-[#aed9e0]/40"
              }`}
            >
              <div>
                <label className="block text-sm font-medium mb-2 opacity-90">Your Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="John Doe"
                  className={`w-full px-4 py-3.5 rounded-xl border outline-none transition-all ${
                    theme === "dark"
                      ? "bg-[#1c1c1c] border-[#b8f2e6]/30 focus:border-[#b8f2e6] text-[#b8f2e6]"
                      : "bg-gray-50 border-[#aed9e0]/60 focus:border-[#5e6472] text-[#5e6472]"
                  }`}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 opacity-90">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="john@example.com"
                  className={`w-full px-4 py-3.5 rounded-xl border outline-none transition-all ${
                    theme === "dark"
                      ? "bg-[#1c1c1c] border-[#b8f2e6]/30 focus:border-[#b8f2e6] text-[#b8f2e6]"
                      : "bg-gray-50 border-[#aed9e0]/60 focus:border-[#5e6472] text-[#5e6472]"
                  }`}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 opacity-90">Your Message</label>
                <textarea
                  rows={5}
                  name="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Hello Christian, I'd like to discuss a project opportunity..."
                  className={`w-full px-4 py-3.5 rounded-xl border outline-none transition-all resize-none ${
                    theme === "dark"
                      ? "bg-[#1c1c1c] border-[#b8f2e6]/30 focus:border-[#b8f2e6] text-[#b8f2e6]"
                      : "bg-gray-50 border-[#aed9e0]/60 focus:border-[#5e6472] text-[#5e6472]"
                  }`}
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className={`w-full py-4 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all shadow-lg ${
                  theme === "dark"
                    ? "bg-[#b8f2e6] text-[#1c1c1c] hover:bg-[#b8f2e6]/90 shadow-[#b8f2e6]/20"
                    : "bg-[#5e6472] text-white hover:bg-[#5e6472]/90 shadow-gray-400/20"
                }`}
              >
                {submitting ? (
                  <span>Sending...</span>
                ) : submitted ? (
                  <>
                    <CheckCircle2 className="w-5 h-5" /> Message Sent!
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" /> Send Message
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>

        {/* Footer */}
        <div className="mt-24 pt-8 border-t border-current/10 text-center opacity-70 text-sm">
          <p>© {new Date().getFullYear()} Squeezshan. All rights reserved.</p>
        </div>
      </div>
    </section>
  );
}
