"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { X } from "lucide-react";

export function StickyBar() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (dismissed) return;
      setVisible(window.scrollY > 600);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [dismissed]);

  const handleDismiss = () => {
    setDismissed(true);
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ duration: 0.4 }}
          className="fixed bottom-0 left-0 right-0 z-[400] bg-[#C8E63C] px-5 md:px-10 py-2.5 flex items-center justify-between gap-5"
        >
          <span className="text-sm font-bold text-[#0C0C0C] tracking-tight">
            🔥 Limited spots available for new clients this month.
          </span>
          <div className="flex items-center gap-2.5">
            <a
              href="#audit"
              className="bg-[#0C0C0C] text-[#C8E63C] text-[11px] font-bold px-5 py-2 rounded-full uppercase tracking-[0.04em] hover:bg-[#1A1A1A] transition-colors"
            >
              Book Free Audit
            </a>
            <button
              onClick={handleDismiss}
              className="bg-transparent border-none text-[#0C0C0C]/40 text-xl cursor-pointer p-0 leading-none hover:text-[#0C0C0C]/60"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}