"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Plus } from "lucide-react";

const faqs = [
  {
    q: "How long does it take to see results?",
    a: "Most clients see measurable improvement in engagement and reach within 30 days. Significant lead generation results typically emerge between 60–90 days, once we've had time to test, learn, and optimize your specific audience and creative mix.",
  },
  {
    q: "What industries do you specialize in?",
    a: "We've delivered results for hospitality, healthcare, education, e-commerce, real estate, wellness, technology, and retail. Our approach adapts to your industry — we don't use the same playbook for everyone.",
  },
  {
    q: "Do you manage advertising budgets directly?",
    a: "Yes. We set up, manage, and optimize your ad accounts on Meta, TikTok, Google, and LinkedIn. Your ad spend goes directly to the platform — we charge a management fee on top, which is included in the Growth and Enterprise plans.",
  },
  {
    q: "Can you redesign our existing brand?",
    a: "Absolutely. Brand refreshes and full rebrands are a core part of our work. We'll audit what you have, identify what's not working, and build a visual identity system that actually positions you to win in your market.",
  },
  {
    q: "Do you do video production and live presenter content?",
    a: "Yes — this is one of our strongest capabilities. We produce live presenter videos (professional on-camera presenters introducing your products/services), UGC-style content, product demos, promotional films, and on-site business shoots. We bring the equipment and crew to you.",
  },
  {
    q: "Are there long-term contracts?",
    a: "We work on monthly retainers with no long-term lock-in on most plans. We'd rather earn your business every month by delivering real results. Enterprise plans sometimes involve project-based agreements — we'll be clear about this upfront.",
  },
  {
    q: "Do you handle outdoor and billboard advertising?",
    a: "Yes. We provide strategic media buying for digital billboards, LED screens, cinema advertising, and outdoor placements. We handle creative production, placement selection, and campaign management so your brand is visible in the physical world too.",
  },
  {
    q: "How much does the free audit include?",
    a: "The free audit includes a review of your current social media performance, ad account (if applicable), website SEO health, competitor landscape, and a custom action plan identifying your top 3 growth opportunities. No obligation, no pitch — just clarity on what to do next.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="bg-[#1A1A1A] py-20 md:py-32 px-5 md:px-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-16 md:mb-20 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 24 }}
            viewport={{ once: true }}
            className="h-px bg-[#FF4E17] mb-5"
          />
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-[10px] tracking-[0.16em] uppercase text-[#FF4E17] font-semibold"
          >
            FAQ
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-3xl md:text-5xl font-bold leading-tight tracking-tight mt-5"
          >
            Questions we
            <br />
            <span className="text-[#C8E63C]">get asked a lot.</span>
          </motion.h2>
        </motion.div>
        <motion.p
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="max-w-[500px] text-[15px] text-[#F0EDE6]/50 leading-relaxed font-light"
        >
          Can't find the answer? Drop us a message — we respond within 24 hours.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-0 max-w-6xl mx-auto">
        {faqs.map((faq, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className={`border-b border-white/[0.06] cursor-pointer overflow-hidden ${
              i % 2 === 0 ? "md:border-r md:border-white/[0.06]" : ""
            }`}
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
          >
            <motion.div
              whileHover={{ x: 5 }}
              className="flex items-center justify-between p-7 md:p-8 gap-5"
            >
              <motion.span
                animate={{ color: openIndex === i ? "#FF4E17" : "#F0EDE6" }}
                className="text-base font-semibold leading-tight tracking-tight"
              >
                {faq.q}
              </motion.span>
              <motion.div
                animate={{
                  rotate: openIndex === i ? 45 : 0,
                  backgroundColor: openIndex === i ? "#FF4E17" : "transparent",
                  borderColor: openIndex === i ? "#FF4E17" : "rgba(255,255,255,0.15)"
                }}
                className="w-7 h-7 border rounded-full flex items-center justify-center flex-shrink-0 transition-all"
              >
                <Plus className="w-4 h-4" />
              </motion.div>
            </motion.div>

            <AnimatePresence>
              {openIndex === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <motion.p
                    initial={{ y: -10 }}
                    animate={{ y: 0 }}
                    className="px-7 md:px-8 pb-7 text-sm text-[#F0EDE6]/45 leading-relaxed font-light"
                  >
                    {faq.a}
                  </motion.p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </section>
  );
}