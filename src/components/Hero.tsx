"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";

const stats = [
  { value: "100", suffix: "+", label: "Projects" },
  { value: "20", suffix: "M+", label: "Reach" },
  { value: "95", suffix: "%", label: "Retention" },
  { value: "5", suffix: "+", label: "Countries" },
];

export function Hero() {
  const { scrollY } = useScroll();
  const bgTextY = useTransform(scrollY, (v) => v * 0.15);
  const bgTextOpacity = useTransform(scrollY, (v) => 1 - v / 500);
  const heroOpacity = useTransform(scrollY, (v) => 1 - v / 800);

  return (
    <section id="hero" className="min-h-screen flex flex-col justify-end pt-24 pb-20 md:pb-20 px-5 md:px-10 relative overflow-hidden bg-[#0C0C0C]">
      {/* Animated background text */}
      <motion.div
        style={{ y: bgTextY, opacity: bgTextOpacity }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[100px] md:text-[240px] font-bold text-[#FF4E17]/[0.04] whitespace-nowrap tracking-[-0.05em] select-none pointer-events-none leading-none"
      >
        BRANDORA
      </motion.div>

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[#FF4E17]/20 rounded-full"
            initial={{
              x: Math.random() * 1200,
              y: Math.random() * 800,
            }}
            animate={{
              y: [null, -20, 20, -20],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <motion.div
        style={{ opacity: heroOpacity }}
        className="relative z-10"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="text-[11px] tracking-[0.14em] uppercase text-[#FF4E17] mb-7 flex items-center gap-2.5 font-medium"
        >
          <motion.span
            initial={{ width: 0 }}
            animate={{ width: 32 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="block h-px bg-[#FF4E17]"
          />
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Social Media Marketing Agency
          </motion.span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75 }}
          className="text-4xl md:text-7xl lg:text-[112px] font-bold leading-[0.95] tracking-[-0.04em] max-w-[900px] mb-12"
        >
          <motion.span
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="inline-block"
          >
            Building brands
          </motion.span>
          <br />
          <motion.span
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="text-[#FF4E17] inline-block"
          >
            people remember.
          </motion.span>
          <br />
          <motion.span
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="text-[#F0EDE6]/25 inline-block"
          >
            Since day one.
          </motion.span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.4 }}
          className="flex flex-wrap gap-10 mb-8"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.1 }}
              className="flex flex-col group cursor-default"
            >
              <div className="text-2xl md:text-3xl font-bold text-[#F0EDE6] overflow-hidden">
                <motion.span
                  initial={{ y: 40 }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.6 + i * 0.1, type: "spring", stiffness: 100 }}
                  className="inline-block"
                >
                  {stat.value}
                  <span className="text-[#FF4E17]">{stat.suffix}</span>
                </motion.span>
              </div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 + i * 0.1 }}
                className="text-[11px] text-[#F0EDE6]/40 tracking-[0.06em] uppercase mt-1"
              >
                {stat.label}
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.6 }}
          className="flex flex-col md:flex-row items-start md:items-end justify-between gap-10"
        >
          <p className="max-w-[360px] text-[15px] leading-relaxed text-[#F0EDE6]/55 font-light">
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              We help ambitious businesses scale through branding, social media, content production, paid advertising, and AI automation.
            </motion.span>
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="text-[#FF4E17] font-medium"
            >
              {" "}One partner. Real results.
            </motion.span>
          </p>
          <div className="flex flex-wrap gap-3">
            <motion.a
              href="#audit"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9, type: "spring", stiffness: 200 }}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 bg-[#FF4E17] text-white text-sm font-semibold px-7 py-3.5 rounded-md shadow-lg shadow-[#FF4E17]/25 hover:bg-[#FF6B3D] transition-colors relative overflow-hidden group"
            >
              <motion.span
                className="absolute inset-0 bg-white/20"
                initial={{ x: "-100%" }}
                whileHover={{ x: "100%" }}
                transition={{ duration: 0.5 }}
              />
              <span className="relative z-10">Book Strategy Call</span>
              <motion.span
                whileHover={{ x: 3 }}
                className="relative z-10"
              >
                <ArrowRight className="w-4 h-4" />
              </motion.span>
            </motion.a>
            <motion.a
              href="#portfolio"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1, type: "spring", stiffness: 200 }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 bg-transparent text-[#F0EDE6] text-sm font-semibold px-7 py-3.5 rounded-md border border-[#F0EDE6]/20 hover:border-[#F0EDE6]/50 hover:bg-[#F0EDE6]/[0.04] transition-all"
            >
              View Our Work
            </motion.a>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-10 right-10 hidden md:flex flex-col items-center gap-2.5 text-[#F0EDE6]/30 text-[10px] tracking-[0.12em] uppercase"
      >
        <span>Scroll</span>
        <motion.div
          animate={{ height: [60, 30, 60], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-px h-[60px] bg-gradient-to-b from-[#F0EDE6]/30 to-transparent"
        />
      </motion.div>
    </section>
  );
}