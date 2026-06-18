"use client";
import { motion } from "framer-motion";

const items = [
  "Social Media Management",
  "Paid Advertising",
  "Content Creation",
  "Brand Identity",
  "Video Production",
  "SEO & Web Dev",
  "AI Automation",
  "Live Presenter Video",
  "UGC Content",
  "Lead Generation",
  "Billboard & OOH",
  "Event Branding",
];

export function Marquee() {
  return (
    <div className="bg-[#FF4E17] py-3.5 overflow-hidden border-t border-white/10 border-b border-white/10">
      <motion.div
        className="flex gap-0 whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
      >
        {[...items, ...items].map((item, i) => (
          <span
            key={i}
            className="px-9 text-xs font-bold tracking-[0.1em] uppercase text-white inline-flex items-center gap-4"
          >
            {item}
            <span className="text-white/40">×</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}