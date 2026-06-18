"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ArrowUpRight, Play, Check, X, ExternalLink } from "lucide-react";
import { projects } from "@/lib/projects";
import type { Project } from "@/types/project";
import { ProjectImage } from "@/components/ProjectImage";

// Service packages data
const servicePackages = {
  monthly: [
    {
      name: "Startup / Small Business Package",
      price: "Rs. 45,000",
      period: "/ Month",
      description: "Perfect for businesses looking to scale, increase engagement, and generate leads.",
      features: [
        { category: "Video Content", items: ["2 Live Presenter Videos", "2 Static / Graphic Videos"] },
        { category: "Social Media Management", items: ["12 Page Posts", "Caption Writing & Content Planning", "Basic Page Management", "9/7 Support"] },
      ],
      popular: false,
    },
    {
      name: "Premium / Full-Service Growth Package",
      price: "Rs. 75,000",
      period: "/ Month",
      description: "Comprehensive solution for established businesses ready for aggressive growth.",
      features: [
        { category: "Video Content", items: ["Live Presenter Videos", "Promotional Offers", "Product Demos", "UGC Style Content", "On-site Business Video", "Graphic Content"] },
        { category: "Design & Management", items: ["High-Quality Post Designs", "Monthly Content Strategy", "Caption Writing", "Community Management", "Monthly Performance Report", "Monthly Marketing Consultation"] },
      ],
      popular: true,
    },
  ],
  alaCarte: [
    { category: "Social Media & Graphic Services", items: [
      { name: "Social Media Post Design", price: "From Rs. 1,500", desc: "Custom creatives matching brand identity" },
      { name: "Graphic Video", price: "From Rs. 5,000", desc: "Product photos, text animations, professional voice-over" },
    ]},
    { category: "Video Production Services", items: [
      { name: "Product Demo Video", price: "From Rs. 8,000", desc: "Detailed product explanation and demonstration" },
      { name: "Promotional Video", price: "From Rs. 10,000", desc: "Promote services, campaigns, and special offers" },
      { name: "Live Presenter Video", price: "From Rs. 10,000", desc: "Professional presenter on camera" },
      { name: "UGC Style Content Video", price: "From Rs. 10,000", desc: "Authentic influencer-style content" },
      { name: "On-Site Content Shoot", price: "From Rs. 15,000", desc: "Team visits your location to capture content" },
      { name: "Corporate Video / High-End Ad", price: "From Rs. 25,000", desc: "Professional branding, presentations, premium ad campaigns" },
    ]},
  ],
  digitalAssets: [
    { name: "Facebook Business Page Setup", price: "From Rs. 5,000", features: ["Page Setup & Business Information", "Profile Picture & Cover Banner Design", "Contact Information & CTA Button Setup"] },
    { name: "Instagram Business Profile Setup", price: "From Rs. 5,000", features: ["Business Profile Setup", "Profile Picture Design", "Bio Optimization & Story Highlights"] },
    { name: "Website Development", price: "From Rs. 50,000", features: ["Corporate Websites", "Landing Pages", "Business Websites", "Performance Optimized"] },
  ],
  advertising: [
    { name: "Facebook Advertising Management", price: "From Rs. 15,000/month", features: ["Campaign Setup & Audience Research", "Ad Creation Guidance", "Campaign Optimization & Performance Monitoring"] },
    { name: "Google Advertising Management", price: "From Rs. 20,000/month", features: ["Campaign Setup & Keyword Research", "Ad Optimization & Performance Monitoring"] },
    { name: "Strategic Marketing Consultation", price: "Rs. 10,000/session", features: ["Marketing Strategy", "Business Growth Planning", "Branding & Launch Strategies"] },
  ],
  enterprise: [
    { name: "Event Branding & Production", price: "Custom Quote", features: ["Exhibition Stall Design", "Kiosk Branding", "Backdrop Design", "LED Walls", "Sound & Lighting Systems", "Stage Setup & Technical Support"] },
    { name: "Traditional & Outdoor Advertising", price: "Custom Quote", features: ["Digital Billboards", "LED Screens", "Cinema Advertising", "Media Buying & Planning"] },
  ],
};

export function Portfolio() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeTab, setActiveTab] = useState<'projects' | 'packages'>('projects');
  const [activePackageTab, setActivePackageTab] = useState<'monthly' | 'alacarte' | 'digital' | 'advertising' | 'enterprise'>('monthly');

  return (
    <section id="portfolio" className="bg-[#1A1A1A] py-20 md:py-32">
      <div className="px-5 md:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-12"
        >
          <div>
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
              Our Work & Services
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-3xl md:text-5xl font-bold leading-tight tracking-tight mt-5"
            >
              Real clients.
              <br />
              <span className="text-[#C8E63C]">Measurable results.</span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="max-w-[500px] text-[15px] text-[#F0EDE6]/50 leading-relaxed font-light"
          >
            Explore our portfolio and comprehensive service packages designed to accelerate your business growth.
          </motion.p>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex gap-2 mb-10 overflow-x-auto pb-2"
        >
          {[
            { id: 'projects', label: 'Portfolio Projects' },
            { id: 'packages', label: 'Service Packages' },
          ].map((tab) => (
            <motion.button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as 'projects' | 'packages')}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`px-6 py-3 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${
                activeTab === tab.id
                  ? 'bg-[#FF4E17] text-white'
                  : 'bg-white/5 text-[#F0EDE6]/60 hover:bg-white/10'
              }`}
            >
              {tab.label}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Tab */}
        {activeTab === 'projects' && (
          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-white/[0.05]">
            {projects.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                onMouseEnter={() => setHoveredId(project.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => setSelectedProject(project)}
                className={`relative overflow-hidden cursor-pointer border-b border-r border-white/[0.05] group ${
                  project.featured ? "md:col-span-2" : ""
                }`}
              >
                {/* Project Thumbnail */}
                <motion.div
                  animate={{ scale: hoveredId === project.id ? 1.05 : 1 }}
                  transition={{ duration: 0.4 }}
                  className={`relative ${project.bgColor} ${
                    project.featured ? "h-[420px]" : "h-[300px]"
                  } flex items-center justify-center overflow-hidden`}
                >
                  {/* Background Pattern */}
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0" style={{
                      backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)`,
                      backgroundSize: "40px 40px"
                    }} />
                  </div>

                  <ProjectImage
                    project={project}
                    featured={project.featured}
                    priority={project.featured}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0C]/60 via-transparent to-transparent pointer-events-none" />

                  {/* Hover Overlay */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: hoveredId === project.id ? 1 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 bg-[#0C0C0C]/90 flex flex-col items-center justify-center gap-3 p-6"
                  >
                    <motion.span
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ 
                        y: hoveredId === project.id ? 0 : 20, 
                        opacity: hoveredId === project.id ? 1 : 0 
                      }}
                      transition={{ delay: 0.1 }}
                      className="bg-[#FF4E17] text-white text-[10px] font-bold tracking-[0.08em] uppercase px-4 py-1.5 rounded-full"
                    >
                      {project.package} · {project.duration}
                    </motion.span>

                    <motion.div
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ 
                        scale: hoveredId === project.id ? 1 : 0.5, 
                        opacity: hoveredId === project.id ? 1 : 0 
                      }}
                      transition={{ delay: 0.15, type: "spring", stiffness: 200 }}
                      className={`font-bold text-[#C8E63C] ${project.featured ? "text-6xl md:text-8xl" : "text-5xl md:text-6xl"}`}
                    >
                      {project.result}
                    </motion.div>

                    <motion.p
                      initial={{ y: 10, opacity: 0 }}
                      animate={{ 
                        y: hoveredId === project.id ? 0 : 10, 
                        opacity: hoveredId === project.id ? 1 : 0 
                      }}
                      transition={{ delay: 0.2 }}
                      className="text-[13px] text-[#F0EDE6]/50 tracking-wide"
                    >
                      {project.resultLabel}
                    </motion.p>

                    <motion.p
                      initial={{ y: 10, opacity: 0 }}
                      animate={{ 
                        y: hoveredId === project.id ? 0 : 10, 
                        opacity: hoveredId === project.id ? 1 : 0 
                      }}
                      transition={{ delay: 0.25 }}
                      className="text-[13px] text-[#C8E63C] font-medium"
                    >
                      {project.resultHighlight}
                    </motion.p>

                    {/* View Website Button */}
                    {project.websiteLink && (
                      <motion.a
                        href={project.websiteLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ 
                          y: hoveredId === project.id ? 0 : 20, 
                          opacity: hoveredId === project.id ? 1 : 0 
                        }}
                        transition={{ delay: 0.3 }}
                        onClick={(e) => e.stopPropagation()}
                        className="mt-3 flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white text-[11px] font-bold tracking-[0.08em] uppercase px-5 py-2.5 rounded-full transition-colors"
                      >
                        <Play className="w-3 h-3" /> View Live Website
                      </motion.a>
                    )}

                    <motion.button
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ 
                        y: hoveredId === project.id ? 0 : 20, 
                        opacity: hoveredId === project.id ? 1 : 0 
                      }}
                      transition={{ delay: 0.35 }}
                      className="mt-2 flex items-center gap-2 text-[11px] font-bold tracking-[0.08em] uppercase text-white/70 hover:text-white transition-colors"
                    >
                      View Details <ArrowUpRight className="w-3.5 h-3.5" />
                    </motion.button>
                  </motion.div>
                </motion.div>

                {/* Project Info */}
                <div className="p-7 md:p-8 flex items-center justify-between gap-5 border-t border-white/[0.05] bg-[#1A1A1A]">
                  <div className="flex-1 min-w-0">
                    <motion.div
                      className="text-[10px] tracking-[0.1em] uppercase font-bold mb-1 text-[#FF4E17]"
                    >
                      {project.industry}
                    </motion.div>
                    <motion.div
                      animate={{ x: hoveredId === project.id ? 5 : 0 }}
                      className="text-lg font-bold tracking-tight"
                    >
                      {project.name}
                    </motion.div>
                    <div className="text-xs text-[#F0EDE6]/40 mt-1 truncate">
                      {project.services}
                    </div>
                    
                    {/* Package & Budget Info */}
                    <div className="flex items-center gap-3 mt-3">
                      <span className="text-[10px] px-2 py-1 bg-[#FF4E17]/10 text-[#FF4E17] rounded font-semibold">
                        {project.package}
                      </span>
                      <span className="text-[10px] text-[#F0EDE6]/30">
                        {project.budget}
                      </span>
                    </div>
                  </div>

                  <motion.div
                    animate={{
                      backgroundColor: hoveredId === project.id ? "#FF4E17" : "transparent",
                      borderColor: hoveredId === project.id ? "#FF4E17" : "rgba(255,255,255,0.15)",
                      color: hoveredId === project.id ? "#fff" : "rgba(240,237,230,0.4)"
                    }}
                    className="w-10 h-10 md:w-[42px] md:h-[42px] border rounded-full flex items-center justify-center flex-shrink-0 transition-all"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Packages Tab */}
        {activeTab === 'packages' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {/* Package Tabs */}
            <div className="flex flex-wrap gap-2 mb-8 overflow-x-auto pb-2">
              {[
                { id: 'monthly', label: 'Monthly Packages' },
                { id: 'alacarte', label: 'A La Carte' },
                { id: 'digital', label: 'Digital Assets' },
                { id: 'advertising', label: 'Advertising' },
                { id: 'enterprise', label: 'Enterprise' },
              ].map((tab) => (
                <motion.button
                  key={tab.id}
                  onClick={() => setActivePackageTab(tab.id as any)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                    activePackageTab === tab.id
                      ? 'bg-[#C8E63C] text-[#0C0C0C]'
                      : 'bg-white/5 text-[#F0EDE6]/60 hover:bg-white/10'
                  }`}
                >
                  {tab.label}
                </motion.button>
              ))}
            </div>

            {/* Monthly Packages */}
            {activePackageTab === 'monthly' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {servicePackages.monthly.map((pkg, i) => (
                  <motion.div
                    key={pkg.name}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className={`relative rounded-2xl overflow-hidden ${pkg.popular ? 'ring-2 ring-[#FF4E17]' : ''}`}
                  >
                    {pkg.popular && (
                      <div className="absolute top-0 left-0 right-0 bg-[#FF4E17] text-white text-[10px] font-bold tracking-widest uppercase text-center py-2">
                        Most Popular
                      </div>
                    )}
                    <div className={`bg-[#0C0C0C] p-8 ${pkg.popular ? 'pt-12' : ''}`}>
                      <h3 className="text-xl font-bold mb-2">{pkg.name}</h3>
                      <div className="flex items-baseline gap-1 mb-4">
                        <span className="text-4xl font-bold text-[#C8E63C]">{pkg.price}</span>
                        <span className="text-[#F0EDE6]/40">{pkg.period}</span>
                      </div>
                      <p className="text-sm text-[#F0EDE6]/50 mb-6">{pkg.description}</p>
                      
                      {pkg.features.map((section, si) => (
                        <div key={si} className="mb-4">
                          <h4 className="text-xs font-bold text-[#FF4E17] mb-2 uppercase tracking-wider">{section.category}</h4>
                          <ul className="space-y-2">
                            {section.items.map((item, ii) => (
                              <li key={ii} className="flex items-center gap-2 text-sm text-[#F0EDE6]/70">
                                <Check className="w-4 h-4 text-[#C8E63C] flex-shrink-0" />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                      
                      <motion.a
                        href="#audit"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className={`mt-6 block text-center py-3 rounded-lg font-bold text-sm ${
                          pkg.popular
                            ? 'bg-[#FF4E17] text-white hover:bg-[#FF6B3D]'
                            : 'bg-white/10 text-white hover:bg-white/20'
                        }`}
                      >
                        Get Started
                      </motion.a>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {/* A La Carte */}
            {activePackageTab === 'alacarte' && (
              <div className="space-y-6">
                {servicePackages.alaCarte.map((category, ci) => (
                  <motion.div
                    key={category.category}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: ci * 0.1 }}
                  >
                    <h3 className="text-lg font-bold mb-4 text-[#FF4E17]">{category.category}</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {category.items.map((item, ii) => (
                        <motion.div
                          key={item.name}
                          whileHover={{ y: -5 }}
                          className="bg-[#0C0C0C] rounded-xl p-5 border border-white/[0.06] hover:border-[#FF4E17]/30 transition-all"
                        >
                          <h4 className="font-bold mb-1">{item.name}</h4>
                          <p className="text-[#F0EDE6]/40 text-xs mb-2">{item.desc}</p>
                          <p className="text-[#C8E63C] font-bold">{item.price}</p>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {/* Digital Assets */}
            {activePackageTab === 'digital' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {servicePackages.digitalAssets.map((item, i) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    whileHover={{ y: -5 }}
                    className="bg-[#0C0C0C] rounded-xl p-6 border border-white/[0.06] hover:border-[#FF4E17]/30 transition-all"
                  >
                    <h3 className="font-bold text-lg mb-2">{item.name}</h3>
                    <p className="text-2xl font-bold text-[#C8E63C] mb-4">{item.price}</p>
                    <ul className="space-y-2">
                      {item.features.map((f, fi) => (
                        <li key={fi} className="flex items-center gap-2 text-sm text-[#F0EDE6]/70">
                          <Check className="w-4 h-4 text-[#C8E63C]" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            )}

            {/* Advertising */}
            {activePackageTab === 'advertising' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {servicePackages.advertising.map((item, i) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    whileHover={{ y: -5 }}
                    className="bg-[#0C0C0C] rounded-xl p-6 border border-white/[0.06] hover:border-[#FF4E17]/30 transition-all"
                  >
                    <h3 className="font-bold text-lg mb-2">{item.name}</h3>
                    <p className="text-2xl font-bold text-[#C8E63C] mb-4">{item.price}</p>
                    <ul className="space-y-2">
                      {item.features.map((f, fi) => (
                        <li key={fi} className="flex items-center gap-2 text-sm text-[#F0EDE6]/70">
                          <Check className="w-4 h-4 text-[#C8E63C]" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            )}

            {/* Enterprise */}
            {activePackageTab === 'enterprise' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {servicePackages.enterprise.map((item, i) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    whileHover={{ y: -5 }}
                    className="bg-[#0C0C0C] rounded-xl p-6 border border-white/[0.06] hover:border-[#FF4E17]/30 transition-all"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-bold text-lg">{item.name}</h3>
                      <span className="bg-[#FF4E17]/10 text-[#FF4E17] text-[10px] font-bold px-3 py-1 rounded-full uppercase">
                        Custom Quote
                      </span>
                    </div>
                    <ul className="space-y-2">
                      {item.features.map((f, fi) => (
                        <li key={fi} className="flex items-center gap-2 text-sm text-[#F0EDE6]/70">
                          <Check className="w-4 h-4 text-[#C8E63C]" />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <motion.a
                      href="#audit"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="mt-6 block text-center py-3 rounded-lg font-bold text-sm bg-[#FF4E17] text-white hover:bg-[#FF6B3D]"
                    >
                      Request Quote
                    </motion.a>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 overflow-y-auto"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#1A1A1A] rounded-2xl max-w-3xl w-full my-8 overflow-hidden"
            >
              <div className={`${selectedProject.bgColor} h-64 md:h-80 relative overflow-hidden`}>
                <ProjectImage
                  project={selectedProject}
                  featured
                  className="group-hover:scale-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-transparent to-transparent pointer-events-none" />
                
                {/* Close button */}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 w-10 h-10 bg-black/50 rounded-full flex items-center justify-center text-white/70 hover:text-white hover:bg-black/70 transition-all"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Live Website Link */}
                {selectedProject.websiteLink && (
                  <motion.a
                    href={selectedProject.websiteLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    className="absolute bottom-4 right-4 flex items-center gap-2 bg-white text-[#0C0C0C] px-5 py-2.5 rounded-full font-bold text-sm hover:bg-[#C8E63C] transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" /> View Live Website
                  </motion.a>
                )}
              </div>

              <div className="p-6 md:p-8">
                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[#F0EDE6]/60"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-2xl md:text-3xl font-bold mb-2">
                  {selectedProject.name}
                </h3>

                <p className="text-sm text-[#F0EDE6]/50 mb-4">{selectedProject.projectType}</p>

                {/* Result Highlight */}
                <div className="flex items-center gap-4 mt-4 p-4 bg-[#0C0C0C] rounded-xl">
                  <div className="text-4xl md:text-5xl font-bold text-[#C8E63C]">
                    {selectedProject.result}
                  </div>
                  <div>
                    <div className="text-sm text-[#F0EDE6]/70">{selectedProject.resultLabel}</div>
                    <div className="text-xs text-[#C8E63C]">{selectedProject.resultHighlight}</div>
                  </div>
                </div>

                {/* Package Details */}
                <div className="mt-6">
                  <h4 className="text-sm font-bold text-[#FF4E17] mb-3 flex items-center gap-2">
                    <span className="w-6 h-px bg-[#FF4E17]" />
                    {selectedProject.package} Details
                  </h4>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                    {selectedProject.packageDetails.map((detail, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2 text-sm text-[#F0EDE6]/70 bg-[#0C0C0C] px-3 py-2 rounded-lg"
                      >
                        <div className="w-1.5 h-1.5 bg-[#C8E63C] rounded-full" />
                        {detail}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Project Info */}
                <div className="mt-6 grid grid-cols-2 gap-4">
                  <div className="p-4 bg-[#0C0C0C] rounded-xl">
                    <div className="text-[10px] text-[#F0EDE6]/40 uppercase tracking-wider mb-1">Duration</div>
                    <div className="text-lg font-bold">{selectedProject.duration}</div>
                  </div>
                  <div className="p-4 bg-[#0C0C0C] rounded-xl">
                    <div className="text-[10px] text-[#F0EDE6]/40 uppercase tracking-wider mb-1">Budget</div>
                    <div className="text-lg font-bold">{selectedProject.budget}</div>
                  </div>
                </div>

                {/* Services */}
                <div className="mt-6">
                  <h4 className="text-sm font-bold text-[#F0EDE6]/50 mb-2">Services Delivered</h4>
                  <p className="text-sm text-[#F0EDE6]/70">{selectedProject.services}</p>
                </div>

                {/* CTA */}
                <motion.a
                  href="#audit"
                  onClick={() => setSelectedProject(null)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="mt-6 w-full flex items-center justify-center gap-2 bg-[#FF4E17] text-white py-4 rounded-xl font-bold text-sm hover:bg-[#FF6B3D] transition-colors"
                >
                  Start Your Project <ArrowUpRight className="w-4 h-4" />
                </motion.a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}