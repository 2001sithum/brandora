"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { 
  Check, 
  ArrowRight, 
  Globe, 
  Server, 
  TrendingUp,
  Minus,
  Plus,
  ShieldCheck,
  Zap,
  Clock
} from "lucide-react";

// --- DATA STRUCTURES ---

const categories = [
  { id: 'web', label: 'Web Development', icon: Globe },
  { id: 'marketing', label: 'Digital Marketing', icon: TrendingUp },
  { id: 'support', label: 'IT & Support', icon: Server },
];

const pricingData = {
  web: [
    { name: "Starter", price: 19990, desc: "For initial online presence", features: ["1-3 Pages", "Mobile Responsive", "Contact Form", "Basic SEO", "1 Month Support"], popular: false },
    { name: "Business", price: 39990, desc: "For growing SMEs", features: ["5-7 Pages", "WhatsApp Integration", "Speed Optimization", "3 Months Support", "Analytics Setup"], popular: true },
    { name: "Premium", price: 79990, desc: "Custom enterprise platform", features: ["Unlimited Pages", "Custom UI/UX", "Booking System", "6 Months Support", "Advanced Security"], popular: false },
  ],
  marketing: [
    { name: "Silver", price: 6000, desc: "Essential social presence", features: ["8 Custom Posts", "Caption Writing", "1 Revision/Post", "Holiday Graphics"], popular: false },
    { name: "Gold", price: 10000, desc: "Aggressive growth strategy", features: ["12 Custom Posts", "2 Revisions/Post", "Ad Management", "Engagement Tracking"], popular: true },
    { name: "Platinum", price: 15000, desc: "Full-scale brand dominance", features: ["20 Custom Posts", "Video/Reels", "Unlimited Revisions", "Competitor Analysis"], popular: false },
  ],
  support: [
    { name: "Basic", price: 6900, desc: "Startup infrastructure", features: ["Domain & Hosting", "2 Business Emails", "SSL Certificate", "Consultation"], popular: false },
    { name: "Pro", price: 11900, desc: "Managed business cloud", features: ["20GB NVMe Storage", "15 Email Accounts", "Cloud Backup", "360° Monitoring"], popular: true },
    { name: "Enterprise", price: 24900, desc: "Total IT outsourcing", features: ["50GB Storage", "Unlimited Emails", "On-site Support", "Security Audits"], popular: false },
  ],
};

const comparisonFeatures = [
  { name: "Mobile Optimization", web: true, marketing: false, support: true },
  { name: "SEO Optimization", web: true, marketing: true, support: false },
  { name: "Dedicated Account Manager", web: "Premium Only", marketing: "Gold/Plat", support: "Pro/Ent" },
  { name: "24/7 Security Monitoring", web: false, marketing: false, support: true },
  { name: "Custom Graphic Design", web: true, marketing: true, support: false },
];

const faqs = [
  { q: "Can I switch plans later?", a: "Yes, you can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle." },
  { q: "Is there a long-term contract?", a: "No, our monthly plans are pay-as-you-go. You can cancel at any time without hidden fees." },
  { q: "Do you offer custom enterprise solutions?", a: "Absolutely. If our standard packages don't fit, contact us for a custom quote tailored to your scale." },
];

export function Pricing() {
  const [activeTab, setActiveTab] = useState('web');
  const [isAnnual, setIsAnnual] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const calculatePrice = (price: number) => {
    if (isAnnual) {
      const yearlyTotal = price * 12 * 0.8; // 20% discount
      return Math.round(yearlyTotal / 12).toLocaleString();
    }
    return price.toLocaleString();
  };

  return (
    <section className="bg-[#05050A] text-white py-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* --- 1. HERO SECTION --- */}
        <div className="text-center mb-16">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="flex justify-center items-center gap-3 mb-6">
            <div className="h-px w-8 bg-[#00F0FF]" />
            <span className="text-[10px] tracking-[0.3em] uppercase text-[#00F0FF] font-bold">Pricing Architecture</span>
            <div className="h-px w-8 bg-[#00F0FF]" />
          </motion.div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
            Scalable plans for <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] via-[#FF007A] to-[#00F0FF] bg-[length:200%_auto] animate-gradient">
              every stage of growth.
            </span>
          </h2>
          
          {/* Billing Toggle */}
          <div className="flex items-center justify-center gap-4 mt-10">
            <span className={`text-sm ${!isAnnual ? 'text-white' : 'text-gray-500'}`}>Monthly</span>
            <button 
              onClick={() => setIsAnnual(!isAnnual)}
              className="w-14 h-7 bg-[#12121A] border border-white/10 rounded-full relative transition-colors"
            >
              <motion.div 
                animate={{ x: isAnnual ? 28 : 4 }}
                className="absolute top-1 w-5 h-5 bg-[#00F0FF] rounded-full shadow-[0_0_10px_#00F0FF]"
              />
            </button>
            <span className={`text-sm ${isAnnual ? 'text-white' : 'text-gray-500'}`}>
              Yearly <span className="text-[#C8E63C] ml-1 font-bold text-[10px] uppercase tracking-tighter">Save 20%</span>
            </span>
          </div>
        </div>

        {/* --- 2. CATEGORY TABS --- */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-all ${
                activeTab === cat.id 
                ? 'bg-[#00F0FF] text-[#05050A] shadow-[0_0_20px_rgba(0,240,255,0.3)]' 
                : 'bg-[#12121A] border border-white/5 text-gray-400 hover:border-white/20'
              }`}
            >
              <cat.icon className="w-4 h-4" />
              {cat.label}
            </button>
          ))}
        </div>

        {/* --- 3. PRICING CARDS --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          <AnimatePresence mode="wait">
            {pricingData[activeTab as keyof typeof pricingData].map((plan, i) => (
              <motion.div
                key={`${activeTab}-${plan.name}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: i * 0.1 }}
                className={`relative group p-8 rounded-3xl border transition-all duration-500 ${
                  plan.popular 
                  ? 'bg-gradient-to-b from-[#161622] to-[#05050A] border-[#FF007A]/50 shadow-[0_20px_50px_-10px_rgba(255,0,122,0.15)]' 
                  : 'bg-[#0B0B12] border-white/5 hover:border-white/20'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#FF007A] text-white text-[10px] font-bold px-4 py-1 rounded-full uppercase tracking-widest">
                    Most Popular
                  </div>
                )}
                
                <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                <p className="text-gray-500 text-sm mb-6">{plan.desc}</p>
                
                <div className="mb-8">
                  <div className="flex items-baseline gap-1">
                    <span className="text-xs font-medium text-gray-400">Rs.</span>
                    <span className="text-4xl font-bold tracking-tight">{calculatePrice(plan.price)}</span>
                    <span className="text-gray-500 text-sm">/mo</span>
                  </div>
                  {isAnnual && <p className="text-[10px] text-[#C8E63C] mt-1">Billed annually</p>}
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feat, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-sm text-gray-300">
                      <div className={`p-0.5 rounded-full ${plan.popular ? 'bg-[#FF007A]/20' : 'bg-[#00F0FF]/20'}`}>
                        <Check className={`w-3.5 h-3.5 ${plan.popular ? 'text-[#FF007A]' : 'text-[#00F0FF]'}`} />
                      </div>
                      {feat}
                    </li>
                  ))}
                </ul>

                <button className={`w-full py-4 rounded-xl font-bold text-sm transition-all ${
                  plan.popular 
                  ? 'bg-[#FF007A] hover:bg-[#D90068] shadow-[0_10px_20px_rgba(255,0,122,0.2)]' 
                  : 'bg-white/5 hover:bg-white/10'
                }`}>
                  Get Started
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* --- 4. FEATURE COMPARISON --- */}
        <div className="hidden lg:block mb-32">
          <h3 className="text-2xl font-bold mb-10 text-center">Compare detailed features</h3>
          <div className="bg-[#0B0B12] rounded-3xl border border-white/5 overflow-hidden">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-white/5">
                  <th className="p-6 text-sm font-bold text-gray-400">Feature</th>
                  <th className="p-6 text-sm font-bold text-[#00F0FF]">Web Dev</th>
                  <th className="p-6 text-sm font-bold text-[#FF007A]">Marketing</th>
                  <th className="p-6 text-sm font-bold text-[#C8E63C]">Support</th>
                </tr>
              </thead>
              <tbody>
                {comparisonFeatures.map((row, i) => (
                  <tr key={i} className="border-b border-white/5 last:border-0 hover:bg-white/[0.02] transition-colors">
                    <td className="p-6 text-sm font-medium">{row.name}</td>
                    <td className="p-6">{typeof row.web === 'boolean' ? (row.web ? <Check className="w-5 h-5 text-green-500" /> : <Minus className="w-5 h-5 text-gray-700" />) : <span className="text-xs text-gray-400">{row.web}</span>}</td>
                    <td className="p-6">{typeof row.marketing === 'boolean' ? (row.marketing ? <Check className="w-5 h-5 text-green-500" /> : <Minus className="w-5 h-5 text-gray-700" />) : <span className="text-xs text-gray-400">{row.marketing}</span>}</td>
                    <td className="p-6">{typeof row.support === 'boolean' ? (row.support ? <Check className="w-5 h-5 text-green-500" /> : <Minus className="w-5 h-5 text-gray-700" />) : <span className="text-xs text-gray-400">{row.support}</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* --- 5. TRUST MARKERS --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-32">
          {[
            { icon: ShieldCheck, title: "Secure Infrastructure", desc: "Enterprise-grade SSL and security protocols on all hosting plans." },
            { icon: Zap, title: "Instant Delivery", desc: "Get your digital support accounts activated in under 24 hours." },
            { icon: Clock, title: "Priority Support", desc: "24/7 technical assistance for our Pro and Enterprise partners." },
          ].map((item, i) => (
            <div key={i} className="flex gap-4 p-6 bg-[#12121A] rounded-2xl border border-white/5">
              <item.icon className="w-8 h-8 text-[#00F0FF] shrink-0" />
              <div>
                <h4 className="font-bold mb-1">{item.title}</h4>
                <p className="text-xs text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* --- 6. FAQ SECTION --- */}
        <div className="max-w-3xl mx-auto mb-32">
          <h3 className="text-2xl md:text-3xl font-bold mb-10 text-center">Frequently Asked Questions</h3>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-[#0B0B12] border border-white/5 rounded-2xl overflow-hidden">
                <button 
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full p-6 text-left flex justify-between items-center hover:bg-white/[0.02]"
                >
                  <span className="font-semibold text-sm">{faq.q}</span>
                  {openFaq === i ? <Minus className="w-4 h-4 text-[#FF007A]" /> : <Plus className="w-4 h-4 text-[#00F0FF]" />}
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="px-6 pb-6 text-sm text-gray-500 leading-relaxed"
                    >
                      {faq.a}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>

        {/* --- 7. FINAL CTA --- */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="relative rounded-[40px] overflow-hidden bg-gradient-to-br from-[#00F0FF]/20 to-[#FF007A]/20 p-1"
        >
          <div className="bg-[#05050A] rounded-[39px] p-12 md:p-20 text-center relative overflow-hidden">
             <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none" />
             <h3 className="text-3xl md:text-5xl font-bold mb-6 relative z-10">Still not sure which plan <br/> fits your brand?</h3>
             <p className="text-gray-400 mb-10 max-w-xl mx-auto relative z-10">
               Book a 15-minute discovery call with our consultants. We'll audit your current presence and recommend the best path forward.
             </p>
             <button className="bg-white text-[#05050A] px-10 py-4 rounded-full font-bold hover:scale-105 transition-transform flex items-center gap-2 mx-auto relative z-10">
               Book Free Consultation <ArrowRight className="w-5 h-5" />
             </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}