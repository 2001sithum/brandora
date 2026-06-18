"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import { 
  Check, 
  ArrowRight, 
  Globe, 
  Video, 
  Megaphone, 
  Settings, 
  Building2, 
  Rocket, 
  PenTool, 
  FileText, 
  Camera 
} from "lucide-react";

// --- 1. WEBSITE DEVELOPMENT PACKAGES ---
const webPackages = [
  {
    name: "Starter Web Package",
    price: "Rs. 19,990",
    description: "Ideal for Startups & Landing Pages.",
    popular: false,
    features: [
      "1-3 Page Website",
      "Mobile Responsive Design",
      "Contact Form Integration",
      "Social Media Links Setup",
      "Basic SEO Setup",
      "1 Month Technical Support",
    ],
  },
  {
    name: "Business Web Package",
    price: "Rs. 35,000",
    description: "High-Performance Corporate Website.",
    popular: true,
    features: [
      "5-7 Pages",
      "Ultra-Fast Loading & Mobile-Responsive",
      "WhatsApp Chat Integration",
      "Advanced Contact & Inquiry Forms",
      "Standard SEO & Speed Optimization",
      "3 Months Technical Support",
    ],
  },
  {
    name: "Premium / E-Commerce",
    price: "Rs. 79,990",
    description: "Full-scale platform & storefront.",
    popular: false,
    features: [
      "Custom UI/UX Design (Up to 15 Pages)",
      "E-commerce / Booking / Inquiry Systems",
      "Payment Gateway Integration",
      "Advanced SEO & Security Configuration",
      "Admin Dashboard Training",
      "6 Months Priority Support",
    ],
  },
];

// --- 2. SOCIAL MEDIA MANAGEMENT PACKAGES ---
const socialPackages = [
  {
    name: "Basic Starter",
    price: "Rs. 15,000",
    period: "/ Month",
    description: "Perfect for establishing your baseline social presence.",
    popular: false,
    features: [
      "Content Planning & Strategy",
      "Basic Page Management",
      "Monthly Performance Analytics",
    ],
  },
  {
    name: "Growth Package",
    price: "Rs. 45,000",
    period: "/ Month",
    description: "Perfect for businesses looking to scale & generate leads.",
    popular: true,
    features: [
      "12 High-Quality Social Media Posts (Static/Graphic)",
      "2 Live Presenter or Reel Videos",
      "Caption Writing & Hashtag Strategy",
      "Facebook & Instagram Management",
      "Basic Community Management (9/7 Support)",
    ],
  },
  {
    name: "Premium Ultimate",
    price: "Rs. 75,000",
    period: "/ Month",
    description: "Comprehensive solution for aggressive business growth.",
    popular: false,
    features: [
      "Full Page Management & Monthly Strategy",
      "High-Volume Custom Content Creation (Reels & Static)",
      "On-Site Shoots Included",
      "Full Community Management (Responding to DMs/Comments)",
      "Monthly Marketing Consultation",
      "Detailed Reporting & Analytics",
    ],
  },
];

// --- 3. GRAPHIC DESIGN & CV PACKAGES ---
const cvPackages = [
  {
    name: "Standard CV Design",
    price: "Rs. 2,500",
    icon: FileText,
    features: [
      "Professional 1-2 page layout",
      "Modern ATS-friendly design",
      "Delivered in PDF format",
    ],
  },
  {
    name: "Executive CV & Cover Letter",
    price: "Rs. 4,500",
    icon: FileText,
    features: [
      "Premium multi-page design",
      "Customized infographic elements",
      "Tailored cover letter",
      "Editable source file included",
    ],
  },
];

const brandingServices = [
  { name: "Single Social Media Post Design", price: "From Rs. 1,500 / post" },
  { name: "Facebook/Instagram Page Setup & Banner", price: "Rs. 5,000" },
  { name: "Corporate Profile / Brochure Design", price: "From Rs. 10,000" },
];

// --- 4. VIDEO PRODUCTION & REELS ---
const videoServices = [
  { name: "Product Demo Video", price: "Rs. 8,000", desc: "Detailed product explanation optimized for social media." },
  { name: "Live Presenter Reel", price: "Rs. 10,000", desc: "Professional presenter introduces your business on camera." },
  { name: "UGC Style Content Reel", price: "Rs. 10,000", desc: "Authentic, influencer-style vertical video to increase trust." },
  { name: "On-Site Content Shoot", price: "Rs. 15,000", desc: "Our team visits your location to capture pro video/photo content." },
  { name: "Corporate / Ad Video", price: "Rs. 25,000", desc: "Premium high-end video for company presentations & ad campaigns." },
];

// --- 5. PROCESS STEPS ---
const developmentProcess = [
  { step: 1, title: "DISCOVER", subtitle: "Discuss Your Needs", description: "We learn about your business, goals, target audience, and challenges.", icon: Globe, color: "#FF4E17" },
  { step: 2, title: "STRATEGIZE", subtitle: "Plan & Strategize", description: "We create a clear, customized strategy and roadmap tailored to your objectives.", icon: Settings, color: "#C8E63C" },
  { step: 3, title: "CREATE", subtitle: "Design & Build", description: "Our creative team brings ideas to life with high-quality, engaging assets.", icon: PenTool, color: "#FF4E17" },
  { step: 4, title: "EXECUTE", subtitle: "Deliver & Launch", description: "We launch your project or campaigns across platforms with flawless precision.", icon: Rocket, color: "#C8E63C" },
  { step: 5, title: "ANALYZE", subtitle: "Monitor & Improve", description: "We track performance using real data and continuously optimize strategies.", icon: Settings, color: "#FF4E17" },
  { step: 6, title: "GROW", subtitle: "Scale & Expand", description: "The ultimate focus is scaling what works and ensuring long-term growth.", icon: Building2, color: "#C8E63C" },
];

export function Packages() {
  const [activeTab, setActiveTab] = useState<'web' | 'social' | 'design' | 'video'>('web');

  return (
    <section id="packages" className="bg-[#0C0C0C] py-20 md:py-32 px-5 md:px-10 text-white font-sans">
      <div className="max-w-7xl mx-auto">
        
        {/* --- Header Section --- */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div className="h-px bg-[#FF4E17] mx-auto w-12 mb-5" />
          <div className="text-[10px] tracking-[0.16em] uppercase text-[#FF4E17] font-semibold mb-4">
            Nora Soft Inc Solutions
          </div>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight tracking-tight mt-2">
            Clear plans.
            <br />
            <span className="text-[#C8E63C]">No surprises.</span>
          </h2>
          <p className="max-w-2xl mx-auto text-[15px] text-[#F0EDE6]/50 leading-relaxed font-light mt-6">
            Explore our comprehensive digital solutions. From robust web development to high-converting social media management, choose the package that fits your business needs.
          </p>
        </motion.div>

        {/* --- Tab Navigation --- */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-16"
        >
          {[
            { id: 'web', label: 'Website Development', icon: Globe },
            { id: 'social', label: 'Social Media Management', icon: Megaphone },
            { id: 'design', label: 'Graphic & CV Design', icon: PenTool },
            { id: 'video', label: 'Video & Reels', icon: Video },
          ].map((tab) => (
            <motion.button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold whitespace-nowrap transition-all duration-300 ${
                activeTab === tab.id
                  ? 'bg-[#FF4E17] text-white shadow-[0_0_20px_rgba(255,78,23,0.3)]'
                  : 'bg-[#1A1A1A] text-[#F0EDE6]/60 hover:bg-white/10 hover:text-white'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </motion.button>
          ))}
        </motion.div>

        {/* --- Tab Content --- */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          
          {/* 1. Website Packages */}
          {activeTab === 'web' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
              {webPackages.map((pkg, i) => (
                <div key={i} className={`relative rounded-3xl p-8 transition-all duration-300 ${pkg.popular ? 'bg-gradient-to-b from-[#1A1A1A] to-[#252525] border-2 border-[#FF4E17] md:-translate-y-4 shadow-2xl' : 'bg-[#1A1A1A] border border-white/5'}`}>
                  {pkg.popular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#FF4E17] text-white text-[10px] font-bold tracking-widest uppercase py-1.5 px-4 rounded-full z-10">
                      Most Popular
                    </div>
                  )}
                  <h3 className="text-xl font-bold mb-2">{pkg.name}</h3>
                  <p className="text-sm text-[#F0EDE6]/50 mb-6 min-h-[40px]">{pkg.description}</p>
                  <div className="text-4xl font-bold text-[#C8E63C] mb-8">{pkg.price}</div>
                  <ul className="space-y-4 mb-8">
                    {pkg.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm text-[#F0EDE6]/80">
                        <Check className="w-5 h-5 text-[#C8E63C] shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <button className={`w-full py-4 rounded-xl font-bold text-sm transition-colors ${pkg.popular ? 'bg-[#FF4E17] text-white hover:bg-[#FF6B3D]' : 'bg-white/5 text-white hover:bg-white/10'}`}>
                    Choose Package
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* 2. Social Media Packages */}
          {activeTab === 'social' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
              {socialPackages.map((pkg, i) => (
                <div key={i} className={`relative rounded-3xl p-8 transition-all duration-300 ${pkg.popular ? 'bg-gradient-to-b from-[#1A1A1A] to-[#252525] border-2 border-[#FF4E17] md:-translate-y-4 shadow-2xl' : 'bg-[#1A1A1A] border border-white/5'}`}>
                  {pkg.popular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#FF4E17] text-white text-[10px] font-bold tracking-widest uppercase py-1.5 px-4 rounded-full z-10">
                      Best Value
                    </div>
                  )}
                  <h3 className="text-xl font-bold mb-2">{pkg.name}</h3>
                  <p className="text-sm text-[#F0EDE6]/50 mb-6 min-h-[40px]">{pkg.description}</p>
                  <div className="flex items-baseline gap-1 mb-8">
                    <span className="text-4xl font-bold text-[#C8E63C]">{pkg.price}</span>
                    <span className="text-[#F0EDE6]/40">{pkg.period}</span>
                  </div>
                  <ul className="space-y-4 mb-8">
                    {pkg.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm text-[#F0EDE6]/80">
                        <Check className="w-5 h-5 text-[#FF4E17] shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <button className={`w-full py-4 rounded-xl font-bold text-sm transition-colors ${pkg.popular ? 'bg-[#FF4E17] text-white hover:bg-[#FF6B3D]' : 'bg-white/5 text-white hover:bg-white/10'}`}>
                    Start Growing
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* 3. Graphic Design & CVs */}
          {activeTab === 'design' && (
            <div className="space-y-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {cvPackages.map((cv, i) => (
                  <div key={i} className="bg-[#1A1A1A] rounded-2xl p-8 border border-white/5 hover:border-[#C8E63C]/30 transition-all">
                    <cv.icon className="w-8 h-8 text-[#C8E63C] mb-4" />
                    <h3 className="text-xl font-bold mb-2">{cv.name}</h3>
                    <p className="text-3xl font-bold text-[#FF4E17] mb-6">{cv.price}</p>
                    <ul className="space-y-3">
                      {cv.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm text-[#F0EDE6]/70">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#C8E63C]" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="bg-gradient-to-br from-[#1A1A1A] to-[#0C0C0C] rounded-2xl p-8 border border-white/5">
                <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
                  <PenTool className="w-6 h-6 text-[#FF4E17]" />
                  Social Media & Branding Design
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {brandingServices.map((service, i) => (
                    <div key={i} className="bg-white/5 p-5 rounded-xl">
                      <h4 className="text-sm font-semibold mb-2">{service.name}</h4>
                      <p className="text-[#C8E63C] font-bold">{service.price}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 4. Video Production */}
          {activeTab === 'video' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {videoServices.map((service, i) => (
                <div key={i} className="group bg-[#1A1A1A] rounded-2xl p-6 border border-white/5 hover:border-[#FF4E17]/50 transition-all hover:-translate-y-1">
                  <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Camera className="w-6 h-6 text-[#FF4E17]" />
                  </div>
                  <h3 className="text-lg font-bold mb-2">{service.name}</h3>
                  <p className="text-xs text-[#F0EDE6]/50 mb-6 min-h-[48px] leading-relaxed">
                    {service.desc}
                  </p>
                  <p className="text-2xl font-bold text-[#C8E63C]">{service.price}</p>
                </div>
              ))}
            </div>
          )}
        </motion.div>

        {/* --- Process Section --- */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-32 pt-20 border-t border-white/10"
        >
          <div className="text-center mb-16">
            <div className="text-[10px] tracking-[0.16em] uppercase text-[#C8E63C] font-semibold mb-4">
              Our Process
            </div>
            <h3 className="text-2xl md:text-4xl font-bold leading-tight">
              From idea to <span className="text-[#FF4E17]">finished product.</span>
            </h3>
          </div>

          <div className="relative">
            {/* Desktop Connective Line */}
            <div className="hidden lg:block absolute top-[24px] left-[calc(100%/12)] right-[calc(100%/12)] h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 text-center">
              {developmentProcess.map((step, i) => (
                <motion.div key={step.step} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="relative">
                  <div className="w-12 h-12 rounded-full border-2 bg-[#0C0C0C] flex items-center justify-center mx-auto mb-6 relative z-10" style={{ borderColor: step.color }}>
                    <step.icon className="w-5 h-5" style={{ color: step.color }} />
                  </div>
                  <div className="text-[10px] font-bold tracking-widest mb-3" style={{ color: step.color }}>
                    STEP {step.step}
                  </div>
                  <h4 className="font-bold text-base mb-2">{step.title}</h4>
                  <p className="text-xs text-[#F0EDE6]/40 leading-relaxed max-w-[200px] mx-auto">
                    {step.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* --- CTA Section --- */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24 text-center"
        >
          <div className="bg-gradient-to-r from-[#FF4E17]/10 to-[#C8E63C]/10 rounded-3xl p-10 md:p-16 border border-white/10 backdrop-blur-sm">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to elevate your digital presence?
            </h3>
            <p className="text-[#F0EDE6]/60 mb-8 max-w-xl mx-auto">
              Get a free consultation from Nora Soft Inc. No obligation, just clarity on how we can scale your business.
            </p>
            <button className="inline-flex items-center gap-2 bg-[#FF4E17] text-white px-8 py-4 rounded-xl font-bold text-sm hover:bg-[#FF6B3D] transition-transform hover:scale-105 active:scale-95">
              Contact Us Today <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>

      </div>
    </section>
  );
}