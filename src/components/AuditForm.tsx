"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";

export function AuditForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="audit" className="bg-[#0C0C0C] py-20 md:py-32 px-5 md:px-10 relative overflow-hidden">
      <div className="absolute w-[600px] h-[600px] bg-[#FF4E17]/[0.12] rounded-full -top-24 -right-24 blur-3xl pointer-events-none" />
      
      <div className="grid md:grid-cols-2 gap-12 md:gap-20 relative z-10 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="text-[10px] tracking-[0.16em] uppercase text-[#FF4E17] mb-5 flex items-center gap-2.5 font-semibold">
            <span className="w-6 h-px bg-[#FF4E17]" />
            Free Marketing Audit
          </div>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight tracking-tight mb-5">
            Get your free
            <br />
            growth plan.
          </h2>
          <p className="max-w-[500px] text-[15px] text-[#F0EDE6]/45 leading-relaxed font-light mb-8">
            Tell us where you are and where you want to go. We'll come back with a custom action plan identifying your biggest growth opportunities — within 24 hours, completely free.
          </p>
          <div className="flex flex-col gap-3">
            {[
              "Analysis of your current social media and ad performance",
              "Competitor landscape overview for your industry",
              "Top 3 growth opportunities specific to your business",
              "Custom roadmap with recommended channels and budgets",
              "Response within 24 hours — no obligation",
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 + i * 0.05 }}
                className="flex items-start gap-3 text-sm text-[#F0EDE6]/50"
              >
                <span className="text-[#FF4E17] font-bold">→</span>
                {item}
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="bg-[#1A1A1A] border border-white/[0.07] rounded-xl p-8 md:p-10 relative">
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#FF4E17] to-[#C8E63C] rounded-t-xl" />
            
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-[11px] font-semibold text-[#F0EDE6]/40 tracking-[0.06em] uppercase">
                      Full Name *
                    </Label>
                    <Input
                      placeholder="Your name"
                      required
                      className="bg-[#111] border-white/[0.08] text-[#F0EDE6] placeholder:text-[#F0EDE6]/20 focus:border-[#FF4E17]"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[11px] font-semibold text-[#F0EDE6]/40 tracking-[0.06em] uppercase">
                      Company *
                    </Label>
                    <Input
                      placeholder="Your company"
                      required
                      className="bg-[#111] border-white/[0.08] text-[#F0EDE6] placeholder:text-[#F0EDE6]/20 focus:border-[#FF4E17]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-[11px] font-semibold text-[#F0EDE6]/40 tracking-[0.06em] uppercase">
                      Email *
                    </Label>
                    <Input
                      type="email"
                      placeholder="you@company.com"
                      required
                      className="bg-[#111] border-white/[0.08] text-[#F0EDE6] placeholder:text-[#F0EDE6]/20 focus:border-[#FF4E17]"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[11px] font-semibold text-[#F0EDE6]/40 tracking-[0.06em] uppercase">
                      Phone / WhatsApp
                    </Label>
                    <Input
                      type="tel"
                      placeholder="+1 555 000 0000"
                      className="bg-[#111] border-white/[0.08] text-[#F0EDE6] placeholder:text-[#F0EDE6]/20 focus:border-[#FF4E17]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-[11px] font-semibold text-[#F0EDE6]/40 tracking-[0.06em] uppercase">
                      Website
                    </Label>
                    <Input
                      type="url"
                      placeholder="https://yoursite.com"
                      className="bg-[#111] border-white/[0.08] text-[#F0EDE6] placeholder:text-[#F0EDE6]/20 focus:border-[#FF4E17]"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[11px] font-semibold text-[#F0EDE6]/40 tracking-[0.06em] uppercase">
                      Monthly Budget
                    </Label>
                    <select className="flex h-10 w-full rounded-md border border-white/[0.08] bg-[#111] px-3 py-2 text-sm text-[#F0EDE6]/50 focus:border-[#FF4E17] focus:outline-none">
                      <option value="">Select range</option>
                      <option>Under $500/month</option>
                      <option>$500 – $2,000/month</option>
                      <option>$2,000 – $5,000/month</option>
                      <option>$5,000 – $15,000/month</option>
                      <option>$15,000+/month</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-[11px] font-semibold text-[#F0EDE6]/40 tracking-[0.06em] uppercase">
                      Industry
                    </Label>
                    <select className="flex h-10 w-full rounded-md border border-white/[0.08] bg-[#111] px-3 py-2 text-sm text-[#F0EDE6]/50 focus:border-[#FF4E17] focus:outline-none">
                      <option value="">Your industry</option>
                      <option>Hospitality / Restaurant</option>
                      <option>Education</option>
                      <option>Healthcare / Wellness</option>
                      <option>E-Commerce / Retail</option>
                      <option>Real Estate</option>
                      <option>Technology / SaaS</option>
                      <option>Events & Entertainment</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[11px] font-semibold text-[#F0EDE6]/40 tracking-[0.06em] uppercase">
                      Primary Goal
                    </Label>
                    <select className="flex h-10 w-full rounded-md border border-white/[0.08] bg-[#111] px-3 py-2 text-sm text-[#F0EDE6]/50 focus:border-[#FF4E17] focus:outline-none">
                      <option value="">What you need most</option>
                      <option>More leads & sales</option>
                      <option>Brand awareness & reach</option>
                      <option>Social media growth</option>
                      <option>Website traffic & SEO</option>
                      <option>Video & content production</option>
                      <option>Full marketing strategy</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-[11px] font-semibold text-[#F0EDE6]/40 tracking-[0.06em] uppercase">
                    Biggest challenge right now
                  </Label>
                  <Textarea
                    placeholder="Tell us what's not working and what you want to achieve..."
                    className="bg-[#111] border-white/[0.08] text-[#F0EDE6] placeholder:text-[#F0EDE6]/20 focus:border-[#FF4E17] min-h-[90px]"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-[#FF4E17] hover:bg-[#FF6B3D] text-white font-bold py-4 text-sm rounded-md"
                >
                  Get My Free Audit →
                </Button>
                <p className="text-[11px] text-[#F0EDE6]/30 text-center">
                  🔒 Your info is secure. We'll respond within 24 hours.
                </p>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <div className="text-5xl mb-4">✅</div>
                <h3 className="text-2xl font-bold mb-2">Audit request received!</h3>
                <p className="text-sm text-[#F0EDE6]/45">
                  We'll analyse your marketing and reach out within 24 hours with a custom growth plan.
                </p>
              </motion.div>
            )}

            <div className="mt-4 p-4 bg-[#242424] border border-white/[0.06] rounded-lg flex items-center justify-between gap-4">
              <span className="text-xs text-[#F0EDE6]/40">
                Prefer Google Forms? Use our official form below.
              </span>
              <a
                href="https://forms.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] font-bold tracking-[0.06em] uppercase text-[#FF4E17] border border-[#FF4E17]/30 px-4 py-2 rounded hover:bg-[#FF4E17]/10 transition-colors"
              >
                Open Google Form →
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}