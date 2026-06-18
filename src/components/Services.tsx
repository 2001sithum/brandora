"use client";
import { motion } from "framer-motion";
import { useState } from "react";

const services = [
  {
    num: "01",
    icon: "📱",
    name: "Social Media Management",
    desc: "Full ownership of your social presence. Strategy, daily publishing, community management, and monthly reports that actually mean something.",
    tags: ["Content Planning", "Publishing", "Community", "Reports"],
  },
  {
    num: "02",
    icon: "🎯",
    name: "Paid Advertising",
    desc: "ROI-obsessed campaigns across Meta, TikTok, Google, and LinkedIn. We don't run ads — we build revenue machines.",
    tags: ["Meta Ads", "TikTok", "Google", "LinkedIn"],
  },
  {
    num: "03",
    icon: "🎬",
    name: "Video Production",
    desc: "Live presenter videos, UGC-style content, product demos, promotional films, and on-site business shoots. Everything your brand needs on camera.",
    tags: ["Live Presenter", "UGC Style", "On-Site", "Reels"],
  },
  {
    num: "04",
    icon: "✦",
    name: "Branding & Identity",
    desc: "Logo, visual identity, brand guidelines, and the full system that makes your business unmistakable — across every touchpoint.",
    tags: ["Logo Design", "Identity System", "Guidelines"],
  },
  {
    num: "05",
    icon: "🌐",
    name: "SEO & Web Development",
    desc: "Fast, conversion-optimised websites and landing pages built to rank and sell. Corporate sites, e-commerce, and custom systems.",
    tags: ["SEO", "Landing Pages", "E-Commerce", "Web Apps"],
  },
  {
    num: "06",
    icon: "🤖",
    name: "AI & Automation",
    desc: "Lead capture bots, CRM integrations, automated follow-up flows, and marketing pipelines that work while you sleep.",
    tags: ["Chatbots", "CRM", "Lead Capture", "Automation"],
  },
  {
    num: "07",
    icon: "🖼️",
    name: "Billboard & OOH Media",
    desc: "Digital billboards, LED screens, cinema advertising, and outdoor placements — strategic media buying that puts your brand in front of thousands daily.",
    tags: ["Digital Billboard", "LED Screens", "Cinema", "OOH"],
  },
  {
    num: "08",
    icon: "🎪",
    name: "Event Branding & Production",
    desc: "Exhibition stall design, stage setups, LED walls, product launches, and full event production. We turn events into marketing moments.",
    tags: ["Exhibitions", "Stage Setup", "LED Walls", "Activations"],
  },
  {
    num: "09",
    icon: "💡",
    name: "Business Consulting",
    desc: "Market research, brand positioning, customer acquisition planning, sales funnel development, and launch strategy — for startups and growing companies alike.",
    tags: ["Market Research", "Brand Strategy", "Sales Funnels", "Launch Plans"],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export function Services() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="services" className="bg-[#1A1A1A] py-20 md:py-32 px-5 md:px-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-16 md:mb-20">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 24 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="h-px bg-[#FF4E17] mb-5"
          />
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-[10px] tracking-[0.16em] uppercase text-[#FF4E17] font-semibold"
          >
            What We Do
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-3xl md:text-5xl font-bold leading-tight tracking-tight mt-5"
          >
            Every service
            <br />
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="text-[#FF4E17]"
            >
              you need to grow.
            </motion.span>
          </motion.h2>
        </motion.div>
        <motion.p
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="max-w-[500px] text-[15px] text-[#F0EDE6]/50 leading-relaxed font-light"
        >
          We don't spread thin. We go deep on the channels that move the needle for your specific business.
        </motion.p>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/[0.06] border border-white/[0.06]"
      >
        {services.map((service, i) => (
          <motion.div
            key={service.num}
            variants={cardVariants}
            onMouseEnter={() => setHoveredIndex(i)}
            onMouseLeave={() => setHoveredIndex(null)}
            className="bg-[#1A1A1A] p-10 md:p-9 relative overflow-hidden transition-all duration-300 group cursor-pointer"
          >
            {/* Animated background gradient */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: hoveredIndex === i ? 0.05 : 0 }}
              className="absolute inset-0 bg-gradient-to-br from-[#FF4E17] to-[#C8E63C]"
            />

            {/* Animated border bottom */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: hoveredIndex === i ? 1 : 0 }}
              transition={{ duration: 0.4 }}
              className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#FF4E17] to-[#C8E63C] origin-left"
            />

            {/* Glow effect */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{
                opacity: hoveredIndex === i ? 0.15 : 0,
                scale: hoveredIndex === i ? 1 : 0.8
              }}
              transition={{ duration: 0.3 }}
              className="absolute top-0 right-0 w-40 h-40 bg-[#FF4E17] rounded-full blur-3xl pointer-events-none"
            />

            <motion.div
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-[11px] font-semibold text-[#F0EDE6]/20 tracking-[0.1em] mb-8 relative z-10"
            >
              {service.num}
            </motion.div>

            <motion.span
              animate={{ scale: hoveredIndex === i ? 1.1 : 1 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="text-3xl mb-5 block relative z-10"
            >
              {service.icon}
            </motion.span>

            <motion.div
              animate={{ x: hoveredIndex === i ? 5 : 0 }}
              className="text-lg font-bold mb-3 tracking-tight leading-tight relative z-10"
            >
              {service.name}
            </motion.div>

            <motion.p
              animate={{ opacity: hoveredIndex === i ? 1 : 0.45 }}
              className="text-[13px] text-[#F0EDE6]/45 leading-relaxed mb-6 font-light relative z-10"
            >
              {service.desc}
            </motion.p>

            <div className="flex flex-wrap gap-1.5 relative z-10">
              {service.tags.map((tag, ti) => (
                <motion.span
                  key={tag}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + ti * 0.05 }}
                  animate={{
                    borderColor: hoveredIndex === i ? "rgba(255,78,23,0.3)" : "rgba(255,255,255,0.1)",
                    color: hoveredIndex === i ? "rgba(240,237,230,0.7)" : "rgba(240,237,230,0.4)"
                  }}
                  className="text-[10px] font-semibold tracking-[0.06em] uppercase px-2.5 py-1 border rounded transition-colors"
                >
                  {tag}
                </motion.span>
              ))}
            </div>

            <motion.div
              animate={{
                color: hoveredIndex === i ? "#FF4E17" : "rgba(240,237,230,0.15)",
                x: hoveredIndex === i ? 3 : 0,
                y: hoveredIndex === i ? -3 : 0
              }}
              className="absolute top-10 right-9 text-lg transition-all"
            >
              ↗
            </motion.div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}