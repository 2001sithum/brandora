"use client";
import { motion } from "framer-motion";
import { useState } from "react";

const steps = [
  { num: "01", label: "Discovery", desc: "We learn your business, goals, audience, and competitive landscape before writing a single word of strategy." },
  { num: "02", label: "Strategy", desc: "A custom marketing roadmap — channels, content formats, ad strategy, KPIs — built for your specific objectives." },
  { num: "03", label: "Creation", desc: "Our in-house team produces content, creatives, and campaign assets using pro equipment and sharp strategy." },
  { num: "04", label: "Launch", desc: "Campaigns go live with precise targeting and full tracking in place. Nothing launches without a measurement plan." },
  { num: "05", label: "Optimize", desc: "We analyze daily, iterate weekly. What's working gets more budget. What isn't gets replaced — fast." },
  { num: "06", label: "Scale", desc: "Winning campaigns get amplified. Your reach expands. Your cost per lead drops. Growth compounds." },
];

export function Process() {
  const [activeStep, setActiveStep] = useState<number | null>(null);

  return (
    <section id="process" className="bg-[#0C0C0C] py-20 md:py-32 px-5 md:px-10 relative overflow-hidden">
      {/* Background decoration */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.02 }}
        viewport={{ once: true }}
        className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#FF4E17] rounded-full blur-[200px] pointer-events-none"
      />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16 md:mb-20 relative z-10"
      >
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: 48 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="h-px bg-[#FF4E17] mx-auto mb-5"
        />
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-[10px] tracking-[0.16em] uppercase text-[#FF4E17] font-semibold"
        >
          How We Work
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-3xl md:text-5xl font-bold leading-tight tracking-tight mt-5 max-w-[600px] mx-auto"
        >
          From first call
          <br />
          to <span className="text-[#C8E63C]">scaled campaigns.</span>
        </motion.h2>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 md:gap-4 relative max-w-6xl mx-auto z-10">
        {/* Connecting line */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          className="hidden lg:block absolute top-[22px] left-[calc(100%/12)] right-[calc(100%/12)] h-px bg-gradient-to-r from-[#FF4E17] via-[#C8E63C] to-[#FF4E17] origin-left"
        />
        
        {steps.map((step, i) => (
          <motion.div
            key={step.num}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            onMouseEnter={() => setActiveStep(i)}
            onMouseLeave={() => setActiveStep(null)}
            className="text-center relative z-10 px-4 group cursor-pointer"
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 + 0.2, type: "spring", stiffness: 200 }}
              animate={{
                backgroundColor: activeStep === i ? "#FF4E17" : "#0C0C0C",
                color: activeStep === i ? "#fff" : "#FF4E17",
                scale: activeStep === i ? 1.15 : 1
              }}
              className="w-11 h-11 rounded-full border border-[#FF4E17] flex items-center justify-center mx-auto mb-5 text-[13px] font-bold transition-all"
            >
              {step.num}
            </motion.div>
            
            <motion.div
              animate={{ x: activeStep === i ? 3 : 0 }}
              className="text-sm font-bold mb-2 transition-colors"
            >
              {step.label}
            </motion.div>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: activeStep === i ? 1 : 0.35 }}
              className="text-[11px] text-[#F0EDE6]/35 leading-relaxed font-light"
            >
              {step.desc}
            </motion.p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}