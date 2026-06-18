"use client";
import { motion } from "framer-motion";

export function FinalCTA() {
  return (
    <section className="bg-[#FF4E17] py-20 md:py-32 px-5 md:px-10 relative overflow-hidden">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="absolute inset-0 flex items-center justify-center text-[80px] md:text-[200px] font-bold text-black/[0.08] whitespace-nowrap pointer-events-none"
      >
        GROW
      </motion.div>

      <div className="relative z-10 text-center max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="text-[11px] tracking-[0.14em] uppercase text-white/60 mb-6 font-semibold">
            Ready when you are
          </div>
          <h2 className="text-4xl md:text-7xl font-bold leading-[0.95] tracking-tight text-white mb-10">
            Let's build
            <br />
            something
            <br />
            remarkable.
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="#audit"
              className="bg-white text-[#FF4E17] text-sm font-bold px-9 py-4 rounded-md hover:bg-[#F0EDE6] hover:-translate-y-0.5 transition-all inline-flex items-center gap-2"
            >
              Schedule a Consultation →
            </a>
            <a
              href="mailto:hello@brandora.com"
              className="bg-transparent text-white text-sm font-bold px-9 py-4 rounded-md border-2 border-white/35 hover:bg-white/10 hover:border-white/60 transition-all inline-flex items-center gap-2"
            >
              Get a Proposal
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}