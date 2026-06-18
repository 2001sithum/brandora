"use client";
import { motion } from "framer-motion";

const features = [
  { icon: "📊", title: "Data-Driven Decisions", desc: "No gut-feel, no guesswork. Every post, ad, and creative is backed by performance data from the first day." },
  { icon: "⚡", title: "Fast Communication", desc: "A dedicated account manager who knows your brand and responds within hours — not tickets." },
  { icon: "🎨", title: "Creative Excellence", desc: "Designers, strategists, and videographers who work as one team — not freelancers you've never met." },
  { icon: "📋", title: "Transparent Reporting", desc: "Weekly and monthly reports so you know exactly where every dirham of budget is going and what it's producing." },
  { icon: "🚀", title: "Performance Focused", desc: "We only scale what works. Our optimization process is relentless — improving results month over month." },
  { icon: "🤝", title: "Long-Term Partnerships", desc: "95% of our clients renew. That only happens when the work actually moves their business forward." },
];

export function WhyBrandora() {
  return (
    <section id="why" className="bg-[#F0EDE6] text-[#0C0C0C] py-20 md:py-32 px-5 md:px-10">
      <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-start max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="text-[10px] tracking-[0.16em] uppercase text-[#FF4E17] mb-5 flex items-center gap-2.5 font-semibold">
            <span className="w-6 h-px bg-[#FF4E17]" />
            Why Brandora
          </div>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight tracking-tight">
            We don't
            <br />
            just post.
            <br />
            We grow.
          </h2>
          <p className="max-w-[500px] text-[15px] text-[#0C0C0C]/50 leading-relaxed font-light mt-5">
            Other agencies track followers. We track revenue. Every campaign we run is tied to a number that matters to your bottom line — and we show you exactly how we're hitting it.
          </p>
          <div className="text-[80px] md:text-[160px] font-bold leading-[0.85] tracking-[-0.05em] text-[#FF4E17] mt-10">
            95
          </div>
          <div className="text-xs tracking-[0.08em] uppercase text-[#0C0C0C]/40 font-medium">
            % client retention rate
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#0C0C0C]/10 mt-2">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="bg-[#F0EDE6] p-8 hover:bg-[#E8E4DC] transition-colors"
            >
              <div className="w-11 h-11 bg-[#FF4E17]/10 rounded-lg flex items-center justify-center text-xl mb-4">
                {feature.icon}
              </div>
              <div className="text-[15px] font-bold mb-2">{feature.title}</div>
              <p className="text-[13px] text-[#0C0C0C]/50 leading-relaxed font-light">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}