"use client";
import { motion } from "framer-motion";
import { useState } from "react";

export function Footer() {
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer className="bg-[#070707] border-t border-white/[0.05] py-16 md:py-20 px-5 md:px-10">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-16 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="text-xl font-bold text-white tracking-tight mb-3">
              b<span className="text-[#FF4E17]">randora</span>
            </div>
            <p className="text-xs text-[#F0EDE6]/30 leading-relaxed font-light max-w-[240px] mb-6">
              Your digital growth partner. Branding, social media, content, paid ads, video, AI automation — one team, real results.
            </p>
            <div className="flex gap-2">
              {["📸", "📘", "💼", "🎵", "💬"].map((icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-8 h-8 bg-white/[0.05] border border-white/[0.08] rounded-md flex items-center justify-center text-sm hover:bg-[#FF4E17] hover:border-[#FF4E17] hover:-translate-y-0.5 transition-all"
                >
                  {icon}
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="text-[10px] font-bold tracking-[0.12em] uppercase text-[#F0EDE6]/25 mb-5">
              Services
            </h4>
            <ul className="space-y-2.5">
              {[
                "Social Media",
                "Paid Advertising",
                "Video Production",
                "Branding",
                "SEO & Web Dev",
                "AI Automation",
                "Billboard & OOH",
                "Event Branding",
              ].map((item) => (
                <li key={item}>
                  <a href="#services" className="text-xs text-[#F0EDE6]/40 hover:text-[#F0EDE6] transition-colors font-light">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
          >
            <h4 className="text-[10px] font-bold tracking-[0.12em] uppercase text-[#F0EDE6]/25 mb-5">
              Company
            </h4>
            <ul className="space-y-2.5">
              {[
                { label: "About Brandora", href: "#" },
                { label: "Case Studies", href: "#portfolio" },
                { label: "Client Reviews", href: "#testimonials" },
                { label: "Pricing", href: "#pricing" },
                { label: "Blog", href: "#" },
                { label: "Careers", href: "#" },
                { label: "Contact", href: "#audit" },
              ].map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="text-xs text-[#F0EDE6]/40 hover:text-[#F0EDE6] transition-colors font-light">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="text-[10px] font-bold tracking-[0.12em] uppercase text-[#F0EDE6]/25 mb-5">
              Stay Updated
            </h4>
            <p className="text-xs text-[#F0EDE6]/35 leading-relaxed font-light mb-4">
              Marketing tips, case studies, and growth strategies — no spam.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 bg-[#111] border border-white/[0.08] rounded-l-md px-3.5 py-2.5 text-xs text-[#F0EDE6] placeholder:text-[#F0EDE6]/20 focus:outline-none focus:border-[#FF4E17]"
              />
              <button
                onClick={() => setSubscribed(true)}
                className="bg-[#FF4E17] text-white text-xs font-bold px-4 rounded-r-md hover:bg-[#FF6B3D] transition-colors"
              >
                {subscribed ? "✓" : "Subscribe"}
              </button>
            </div>
            <div className="mt-6">
              <div className="text-[10px] tracking-[0.1em] uppercase text-[#F0EDE6]/20 mb-2 font-semibold">
                Contact
              </div>
              <a href="mailto:hello@brandora.com" className="text-xs text-[#F0EDE6]/40 hover:text-[#F0EDE6] transition-colors font-light block mb-1">
                hello@brandora.com
              </a>
              <a href="https://wa.me/1234567890" className="text-xs text-[#F0EDE6]/40 hover:text-[#F0EDE6] transition-colors font-light">
                WhatsApp us →
              </a>
            </div>
          </motion.div>
        </div>

        <div className="border-t border-white/[0.05] pt-7 flex flex-col md:flex-row justify-between items-center gap-5">
          <p className="text-xs text-[#F0EDE6]/20 font-light">
            © 2025 <span className="text-[#FF4E17]">Brandora</span>. Your Digital Growth Partner. All rights reserved.
          </p>
          <div className="flex gap-5">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((item) => (
              <a key={item} href="#" className="text-xs text-[#F0EDE6]/20 hover:text-[#F0EDE6]/50 transition-colors font-light">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}