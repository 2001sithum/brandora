"use client";
import { motion } from "framer-motion";

const testimonials = [
  {
    quote: "Brandora transformed our Instagram presence in 60 days. We went from 2K to 11K followers and got 85 qualified leads through our DMs. The restaurant is genuinely busier than it's ever been.",
    name: "Ahmed Al-Rashid",
    role: "Owner, Al-Rashid Restaurant Group",
    initial: "A",
    gradient: "from-[#FF4E17] to-[#FF8C00]",
  },
  {
    quote: "We launched our academy with Brandora managing all paid ads. 240 students enrolled in month one. The ROAS was 4.8x — honestly shocking. These guys know exactly how to translate spend into results.",
    name: "Sarah Mitchell",
    role: "Founder, EduBridge Academy",
    initial: "S",
    gradient: "from-[#6D28D9] to-[#A855F7]",
  },
  {
    quote: "They built everything from zero — logo, brand identity, social strategy. Now we have 18K followers and a waiting list. The video content they produce is on another level. Wouldn't work with anyone else.",
    name: "Maya Thornton",
    role: "CEO, Aura Wellness Clinic",
    initial: "M",
    gradient: "from-[#C8E63C] to-[#22D3EE]",
    lightText: true,
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="bg-[#0C0C0C] py-20 md:py-32 px-5 md:px-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16 md:mb-20"
      >
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: 48 }}
          viewport={{ once: true }}
          className="h-px bg-[#FF4E17] mx-auto mb-5"
        />
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-[10px] tracking-[0.16em] uppercase text-[#FF4E17] font-semibold"
        >
          Client Reviews
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-3xl md:text-5xl font-bold leading-tight tracking-tight mt-5"
        >
          95% of clients renew.
          <br />
          <span className="text-[#C8E63C]">Here's why.</span>
        </motion.h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-6xl mx-auto">
        {testimonials.map((t, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -5, borderColor: "rgba(255,78,23,0.2)" }}
            className="bg-[#1A1A1A] border border-white/[0.06] rounded-xl p-8 md:p-9 relative transition-all"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 0.2, scale: 1 }}
              viewport={{ once: true }}
              className="absolute top-4 left-6 text-5xl text-[#FF4E17] font-serif"
            >
              "
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 + 0.1 }}
              className="text-sm text-[#F0EDE6]/60 leading-relaxed pt-7 mb-7 font-light"
            >
              {t.quote}
            </motion.p>

            <div className="flex items-center gap-3 border-t border-white/[0.06] pt-5">
              <motion.div
                whileHover={{ scale: 1.1 }}
                className={`w-10 h-10 md:w-[42px] md:h-[42px] rounded-full flex items-center justify-center text-sm md:text-base font-bold bg-gradient-to-br ${t.gradient} ${
                  t.lightText ? "text-[#0C0C0C]" : "text-white"
                }`}
              >
                {t.initial}
              </motion.div>
              <div>
                <div className="text-sm font-bold">{t.name}</div>
                <div className="text-[11px] text-[#F0EDE6]/35 mt-0.5 tracking-wide">
                  {t.role}
                </div>
                <div className="text-[#C8E63C] text-xs mt-1 tracking-wider">★★★★★</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}