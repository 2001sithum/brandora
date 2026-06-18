"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#portfolio" },
  { label: "Process", href: "#process" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className={`fixed top-0 left-0 right-0 z-[500] flex items-center justify-between px-5 md:px-10 h-16 transition-all duration-300 ${
          scrolled
            ? "bg-[#0C0C0C]/95 backdrop-blur-xl"
            : "bg-transparent mix-blend-difference"
        }`}
      >
        <a href="#" className="text-lg font-bold text-white tracking-tight">
          b<span className="text-[#FF4E17]">randora</span>
        </a>

        <ul className="hidden md:flex gap-8">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="text-[13px] text-white/70 hover:text-white transition-colors uppercase tracking-[0.04em] font-medium"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          <a
            href="#audit"
            className="hidden md:inline-flex bg-[#FF4E17] text-white text-xs font-bold px-5 py-2 rounded-full uppercase tracking-[0.04em] hover:bg-[#FF6B3D] hover:scale-[1.03] transition-all"
          >
            Free Audit
          </a>
          <button
            onClick={() => setMobileOpen(true)}
            className="md:hidden flex flex-col gap-1 p-1"
          >
            <Menu className="w-6 h-6 text-white" />
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#0C0C0C] z-[600] flex flex-col items-center justify-center gap-8"
          >
            <button
              onClick={() => setMobileOpen(false)}
              className="absolute top-5 right-5 text-white/50 hover:text-white"
            >
              <X className="w-7 h-7" />
            </button>
            {navLinks.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="text-2xl font-bold text-white hover:text-[#FF4E17] transition-colors"
              >
                {link.label}
              </motion.a>
            ))}
            <motion.a
              href="#audit"
              onClick={() => setMobileOpen(false)}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="text-2xl font-bold text-[#FF4E17]"
            >
              Free Audit →
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}