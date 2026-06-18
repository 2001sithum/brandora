"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu } from "lucide-react";

interface NavbarProps {
  onMenuClick: () => void;
}

export function Navbar({ onMenuClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#services", label: "Services" },
    { href: "#portfolio", label: "Work" },
    { href: "#process", label: "Process" },
    { href: "#pricing", label: "Pricing" },
    { href: "#faq", label: "FAQ" },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-[500] flex items-center justify-between px-4 md:px-10 h-16 transition-all duration-300 ${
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
          <li key={link.href}>
            <a
              href={link.href}
              className="text-xs text-[#F0EDE6]/70 uppercase tracking-wider font-medium hover:text-white transition-colors"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>

      <div className="flex items-center gap-4">
        <a
          href="#audit"
          className="hidden md:inline-block bg-[#FF4E17] text-white text-xs font-bold px-5 py-2 rounded-full uppercase tracking-wider hover:bg-[#FF6B3D] transition-all hover:scale-[1.03]"
        >
          Free Audit
        </a>
        <button
          onClick={onMenuClick}
          className="md:hidden flex flex-col gap-1 p-1"
        >
          <Menu className="w-5 h-5 text-white" />
        </button>
      </div>
    </motion.nav>
  );
}