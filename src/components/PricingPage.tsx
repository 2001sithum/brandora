"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import { Check, ArrowRight, Globe, Video, Megaphone, Settings, Building2, Rocket, Users, Star } from "lucide-react";

// Monthly Social Media Packages
const monthlyPackages = [
  {
    id: "startup",
    name: "Startup / Small Business Package",
    price: "Rs. 45,000",
    period: "/ Month",
    description: "Perfect for businesses looking to scale, increase engagement, and generate leads.",
    popular: false,
    categories: [
      {
        name: "Video Content",
        items: [
          { name: "Live Presenter Videos", qty: "2", desc: "Professional presenter introduces business, builds trust" },
          { name: "Static / Graphic Videos", qty: "2", desc: "Images, elements, text animations, professional voice-over" },
        ],
      },
      {
        name: "Social Media Management",
        items: [
          { name: "Page Posts", qty: "12", desc: "High-quality branded designs" },
          { name: "Caption Writing", desc: "Engaging content writing" },
          { name: "Content Planning", desc: "Strategic content calendar" },
          { name: "Basic Page Management", desc: "Facebook & Instagram ready" },
          { name: "Support", desc: "9/7 Support" },
        ],
      },
    ],
  },
  {
    id: "premium",
    name: "Premium / Full-Service Growth Package",
    price: "Rs. 75,000",
    period: "/ Month",
    description: "Comprehensive solution for established businesses ready for aggressive growth.",
    popular: true,
    categories: [
      {
        name: "Comprehensive Video Content",
        items: [
          { name: "Live Presenter Videos", desc: "Professional presenter on camera" },
          { name: "Promotional Offers Videos", desc: "Special campaigns and offers" },
          { name: "Product Demos", desc: "Detailed product showcases" },
          { name: "UGC Style Content", desc: "Authentic influencer-style content" },
          { name: "On-site Business Video", desc: "Team visits your location" },
          { name: "Graphic Content", desc: "Animated graphics and visuals" },
        ],
      },
      {
        name: "Design & Management",
        items: [
          { name: "High-Quality Post Designs", desc: "Eye-catching designs tailored to your brand" },
          { name: "Monthly Content Strategy", desc: "Strategic content calendar" },
          { name: "Caption Writing", desc: "Engaging copywriting" },
          { name: "Community Management", desc: "Responding to comments & messages" },
          { name: "Performance Report", desc: "Monthly marketing analytics" },
          { name: "Marketing Consultation", desc: "Expert advice and growth strategies" },
        ],
      },
    ],
  },
];

// Website Development Details
const websiteDevelopment = {
  startingPrice: "Rs. 50,000",
  types: [
    { name: "Corporate Websites", desc: "Professional websites for businesses and organizations", icon: Building2 },
    { name: "Landing Pages", desc: "High-converting pages for campaigns and products", icon: Rocket },
    { name: "Business Websites", desc: "Standard websites tailored for your industry", icon: Globe },
  ],
  features: [
    "Modern and responsive design",
    "Performance optimized",
    "Seamless user experience",
    "Mobile-first approach",
    "SEO-ready structure",
    "Fast loading speeds",
    "Cross-browser compatibility",
    "Analytics integration",
  ],
  goals: [
    { icon: Globe, title: "Increase Visibility", desc: "Get found by more potential customers online" },
    { icon: Rocket, title: "Generate Leads", desc: "Convert visitors into qualified prospects" },
    { icon: ArrowRight, title: "Drive Conversions", desc: "Turn prospects into paying customers" },
  ],
};

// A La Carte Services
const alaCarteServices = [
  {
    category: "Social Media & Graphic Services",
    icon: Video,
    items: [
      { name: "Social Media Post Design", price: "From Rs. 1,500", desc: "Custom creatives matching brand identity" },
      { name: "Graphic Video", price: "From Rs. 5,000", desc: "Product photos, text animations, professional voice-over" },
    ],
  },
  {
    category: "Video Production Services",
    icon: Video,
    items: [
      { name: "Product Demo Video", price: "From Rs. 8,000", desc: "Detailed product explanation and demonstration" },
      { name: "Promotional Video", price: "From Rs. 10,000", desc: "Promote services, campaigns, and special offers" },
      { name: "Live Presenter Video", price: "From Rs. 10,000", desc: "Professional presenter on camera" },
      { name: "UGC Style Content Video", price: "From Rs. 10,000", desc: "Authentic influencer-style content" },
      { name: "On-Site Content Shoot", price: "From Rs. 15,000", desc: "Team visits your location to capture content" },
      { name: "Corporate Video / High-End Ad", price: "From Rs. 25,000", desc: "Professional branding, presentations, premium ad campaigns" },
    ],
  },
];

// Digital Asset Setup
const digitalAssets = [
  {
    name: "Facebook Business Page Setup",
    price: "From Rs. 5,000",
    icon: Megaphone,
    features: [
      "Page Setup & Business Information Setup",
      "Profile Picture & Cover Banner Design",
      "Contact Information & Call-To-Action Button Setup",
    ],
  },
  {
    name: "Instagram Business Profile Setup",
    price: "From Rs. 5,000",
    icon: Video,
    features: [
      "Business Profile Setup",
      "Profile Picture Design",
      "Bio Optimization & Story Highlights Setup",
    ],
  },
  {
    name: "Website Development",
    price: "From Rs. 50,000",
    icon: Globe,
    features: [
      "Corporate websites",
      "Landing pages",
      "Business websites",
      "Designed for performance and seamless experience",
    ],
  },
];

// Advertising Services
const advertisingServices = [
  {
    name: "Facebook Advertising Management",
    price: "From Rs. 15,000/month",
    icon: Megaphone,
    features: [
      "Campaign Setup & Audience Research",
      "Ad Creation Guidance",
      "Campaign Optimization & Performance Monitoring",
    ],
  },
  {
    name: "Google Advertising Management",
    price: "From Rs. 20,000/month",
    icon: Globe,
    features: [
      "Campaign Setup & Keyword Research",
      "Ad Optimization & Performance Monitoring",
    ],
  },
  {
    name: "Strategic Marketing Consultation",
    price: "Rs. 10,000/session",
    icon: Users,
    features: [
      "Expert guidance on marketing strategy",
      "Business growth planning",
      "Branding and launch strategies",
    ],
  },
];

// Enterprise Services
const enterpriseServices = [
  {
    name: "Event Branding & Production",
    price: "Custom Quote",
    icon: Building2,
    features: [
      "Exhibition stall design",
      "Kiosk branding",
      "Backdrop design",
      "LED walls",
      "Sound & lighting systems",
      "Stage setup",
      "Technical support",
    ],
  },
  {
    name: "Traditional & Outdoor Advertising",
    price: "Custom Quote",
    icon: Megaphone,
    features: [
      "Digital billboards",
      "LED screens",
      "Cinema advertising",
      "Media buying & planning",
    ],
  },
];

// Development Process Steps
const developmentProcess = [
  {
    step: 1,
    title: "DISCOVER",
    subtitle: "Discuss Your Needs",
    description: "The team learns about your business, goals, target audience, and challenges to understand what truly matters for your brand.",
    icon: Globe,
    color: "#FF4E17",
  },
  {
    step: 2,
    title: "STRATEGIZE",
    subtitle: "Plan & Strategize",
    description: "They create a clear, customized strategy and roadmap tailored to your specific business objectives, ensuring precision and innovation.",
    icon: Settings,
    color: "#C8E63C",
  },
  {
    step: 3,
    title: "CREATE",
    subtitle: "Design & Build",
    description: "The creative team brings ideas to life. For digital solutions, this means producing high-quality, engaging assets and designs that perfectly represent your brand.",
    icon: Video,
    color: "#FF4E17",
  },
  {
    step: 4,
    title: "EXECUTE",
    subtitle: "Deliver & Publish / Launch",
    description: "They launch your project or campaigns across the right platforms with flawless execution, precision, and consistency.",
    icon: Rocket,
    color: "#C8E63C",
  },
  {
    step: 5,
    title: "ANALYZE & OPTIMIZE",
    subtitle: "Monitor & Improve",
    description: "Once live, they track performance using real data and insights. They continuously monitor, optimize, and refine the strategies to improve results and maximize ROI.",
    icon: Settings,
    color: "#FF4E17",
  },
  {
    step: 6,
    title: "GROW YOUR BUSINESS",
    subtitle: "Scale & Expand",
    description: "The ultimate focus is on scaling what works, expanding your reach, generating more leads/sales, and ensuring sustainable, long-term growth for your business.",
    icon: Building2,
    color: "#C8E63C",
  },
];

export function PricingPage() {
  const [activeTab, setActiveTab] = useState<'monthly' | 'alacarte' | 'digital' | 'advertising' | 'enterprise' | 'website'>('monthly');

  return (
    <section id="pricing" className="bg-[#0C0C0C] py-20 md:py-32 px-5 md:px-10">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 48 }}
            viewport={{ once: true }}
            className="h-px bg-[#FF4E17] mx-auto mb-5"
          />
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-[10px] tracking-[0.16em] uppercase text-[#FF4E17] font-semibold"
          >
            Pricing & Packages
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-3xl md:text-5xl font-bold leading-tight tracking-tight mt-5"
          >
            Clear plans.
            <br />
            <span className="text-[#C8E63C]">No surprises.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="max-w-2xl mx-auto text-[15px] text-[#F0EDE6]/50 leading-relaxed font-light mt-5"
          >
            No hidden fees. No lock-in contracts. Choose the package that fits your business needs.
          </motion.p>
        </motion.div>

        {/* Tab Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {[
            { id: 'monthly', label: 'Monthly Packages', icon: Megaphone },
            { id: 'website', label: 'Website Development', icon: Globe },
            { id: 'alacarte', label: 'A La Carte', icon: Video },
            { id: 'digital', label: 'Digital Assets', icon: Settings },
            { id: 'advertising', label: 'Advertising', icon: Megaphone },
            { id: 'enterprise', label: 'Enterprise', icon: Building2 },
          ].map((tab) => (
            <motion.button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${
                activeTab === tab.id
                  ? 'bg-[#FF4E17] text-white'
                  : 'bg-white/5 text-[#F0EDE6]/60 hover:bg-white/10'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </motion.button>
          ))}
        </motion.div>

        {/* Content Sections */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* Monthly Packages */}
          {activeTab === 'monthly' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {monthlyPackages.map((pkg, i) => (
                <motion.div
                  key={pkg.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className={`relative rounded-2xl overflow-hidden ${pkg.popular ? 'ring-2 ring-[#FF4E17] lg:scale-105' : ''}`}
                >
                  {pkg.popular && (
                    <div className="absolute top-0 left-0 right-0 bg-[#FF4E17] text-white text-[10px] font-bold tracking-widest uppercase text-center py-2 z-10 flex items-center justify-center gap-2">
                      <Star className="w-3 h-3" /> Most Popular <Star className="w-3 h-3" />
                    </div>
                  )}
                  <div className={`bg-[#1A1A1A] p-6 md:p-8 ${pkg.popular ? 'pt-14' : ''}`}>
                    <h3 className="text-xl md:text-2xl font-bold mb-2">{pkg.name}</h3>
                    <div className="flex items-baseline gap-1 mb-4">
                      <span className="text-3xl md:text-4xl font-bold text-[#C8E63C]">{pkg.price}</span>
                      <span className="text-[#F0EDE6]/40">{pkg.period}</span>
                    </div>
                    <p className="text-sm text-[#F0EDE6]/50 mb-6">{pkg.description}</p>

                    {pkg.categories.map((category, ci) => (
                      <div key={ci} className="mb-6">
                        <h4 className="text-xs font-bold text-[#FF4E17] mb-3 uppercase tracking-wider flex items-center gap-2">
                          <span className="w-4 h-px bg-[#FF4E17]" />
                          {category.name}
                        </h4>
                        <ul className="space-y-3">
                          {category.items.map((item, ii) => (
                            <li key={ii} className="flex items-start gap-3">
                              <Check className="w-4 h-4 text-[#C8E63C] flex-shrink-0 mt-0.5" />
                              <div className="flex-1">
                                <div className="flex items-center gap-2 flex-wrap">
                                  <span className="text-sm font-medium">{item.name}</span>
                                  {item.qty && (
                                    <span className="text-[10px] bg-[#FF4E17]/20 text-[#FF4E17] px-2 py-0.5 rounded-full">
                                      {item.qty}
                                    </span>
                                  )}
                                </div>
                                {item.desc && (
                                  <p className="text-xs text-[#F0EDE6]/40 mt-0.5">{item.desc}</p>
                                )}
                              </div>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}

                    <motion.a
                      href="#audit"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={`mt-6 block text-center py-4 rounded-xl font-bold text-sm transition-colors ${
                        pkg.popular
                          ? 'bg-[#FF4E17] text-white hover:bg-[#FF6B3D]'
                          : 'bg-white/10 text-white hover:bg-white/20'
                      }`}
                    >
                      Get Started →
                    </motion.a>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* Website Development */}
          {activeTab === 'website' && (
            <div className="space-y-12">
              {/* Hero Card */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gradient-to-br from-[#1A1A1A] to-[#0C0C0C] rounded-2xl p-8 md:p-12 border border-white/[0.06]"
              >
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div>
                    <div className="text-[10px] tracking-[0.16em] uppercase text-[#FF4E17] font-semibold mb-4">
                      Website Development
                    </div>
                    <h3 className="text-3xl md:text-4xl font-bold mb-4">
                      Professional Websites That
                      <span className="text-[#C8E63C]"> Convert</span>
                    </h3>
                    <p className="text-[#F0EDE6]/60 mb-6">
                      Modern, responsive websites designed for performance and seamless user experience. 
                      Built to increase visibility, generate leads, and drive conversions.
                    </p>
                    <div className="flex items-baseline gap-2 mb-6">
                      <span className="text-4xl md:text-5xl font-bold text-[#C8E63C]">
                        {websiteDevelopment.startingPrice}
                      </span>
                      <span className="text-[#F0EDE6]/40">starting price</span>
                    </div>
                    <motion.a
                      href="#audit"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="inline-flex items-center gap-2 bg-[#FF4E17] text-white px-8 py-4 rounded-xl font-bold text-sm hover:bg-[#FF6B3D] transition-colors"
                    >
                      Start Your Project <ArrowRight className="w-4 h-4" />
                    </motion.a>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    {websiteDevelopment.goals.map((goal, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="bg-[#0C0C0C] rounded-xl p-5 border border-white/[0.06]"
                      >
                        <goal.icon className="w-8 h-8 text-[#FF4E17] mb-3" />
                        <h4 className="font-bold mb-1">{goal.title}</h4>
                        <p className="text-xs text-[#F0EDE6]/50">{goal.desc}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Website Types */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {websiteDevelopment.types.map((type, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    whileHover={{ y: -5 }}
                    className="bg-[#1A1A1A] rounded-xl p-6 border border-white/[0.06] hover:border-[#FF4E17]/30 transition-all group"
                  >
                    <type.icon className="w-10 h-10 text-[#C8E63C] mb-4 group-hover:scale-110 transition-transform" />
                    <h4 className="font-bold text-lg mb-2">{type.name}</h4>
                    <p className="text-sm text-[#F0EDE6]/50">{type.desc}</p>
                  </motion.div>
                ))}
              </div>

              {/* Features Grid */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-[#1A1A1A] rounded-2xl p-8"
              >
                <h4 className="text-lg font-bold mb-6 flex items-center gap-2">
                  <span className="w-6 h-px bg-[#FF4E17]" />
                  What's Included
                </h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {websiteDevelopment.features.map((feature, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="flex items-center gap-2 text-sm"
                    >
                      <Check className="w-4 h-4 text-[#C8E63C]" />
                      {feature}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          )}

          {/* A La Carte Services */}
          {activeTab === 'alacarte' && (
            <div className="space-y-8">
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center text-[#F0EDE6]/50 mb-8 text-lg"
              >
                Choose only what you need. Pay only for what you use.
              </motion.p>
              {alaCarteServices.map((category, ci) => (
                <motion.div
                  key={category.category}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: ci * 0.1 }}
                >
                  <h3 className="text-lg font-bold mb-4 text-[#FF4E17] flex items-center gap-2">
                    <category.icon className="w-5 h-5" />
                    {category.category}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {category.items.map((item, ii) => (
                      <motion.div
                        key={item.name}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: ci * 0.1 + ii * 0.05 }}
                        whileHover={{ y: -5 }}
                        className="bg-[#1A1A1A] rounded-xl p-5 border border-white/[0.06] hover:border-[#FF4E17]/30 transition-all group"
                      >
                        <h4 className="font-bold mb-1 group-hover:text-[#FF4E17] transition-colors">{item.name}</h4>
                        <p className="text-[#F0EDE6]/40 text-xs mb-3">{item.desc}</p>
                        <p className="text-[#C8E63C] font-bold text-lg">{item.price}</p>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* Digital Assets */}
          {activeTab === 'digital' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {digitalAssets.map((item, i) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="bg-[#1A1A1A] rounded-2xl p-6 md:p-8 border border-white/[0.06] hover:border-[#FF4E17]/30 transition-all"
                >
                  <item.icon className="w-10 h-10 text-[#C8E63C] mb-4" />
                  <h3 className="font-bold text-lg mb-2">{item.name}</h3>
                  <p className="text-2xl font-bold text-[#C8E63C] mb-6">{item.price}</p>
                  <ul className="space-y-3">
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
                    className="mt-6 block text-center py-3 rounded-lg font-bold text-sm bg-white/10 text-white hover:bg-white/20 transition-colors"
                  >
                    Get Started
                  </motion.a>
                </motion.div>
              ))}
            </div>
          )}

          {/* Advertising Services */}
          {activeTab === 'advertising' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {advertisingServices.map((item, i) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="bg-[#1A1A1A] rounded-2xl p-6 md:p-8 border border-white/[0.06] hover:border-[#FF4E17]/30 transition-all"
                >
                  <item.icon className="w-10 h-10 text-[#FF4E17] mb-4" />
                  <h3 className="font-bold text-lg mb-2">{item.name}</h3>
                  <p className="text-2xl font-bold text-[#C8E63C] mb-6">{item.price}</p>
                  <ul className="space-y-3">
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
                    className="mt-6 block text-center py-3 rounded-lg font-bold text-sm bg-white/10 text-white hover:bg-white/20 transition-colors"
                  >
                    Get Started
                  </motion.a>
                </motion.div>
              ))}
            </div>
          )}

          {/* Enterprise Services */}
          {activeTab === 'enterprise' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {enterpriseServices.map((item, i) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="bg-[#1A1A1A] rounded-2xl p-6 md:p-8 border border-white/[0.06] hover:border-[#FF4E17]/30 transition-all"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <item.icon className="w-8 h-8 text-[#C8E63C]" />
                      <h3 className="font-bold text-lg">{item.name}</h3>
                    </div>
                    <span className="bg-[#FF4E17]/10 text-[#FF4E17] text-[10px] font-bold px-3 py-1 rounded-full uppercase">
                      Custom Quote
                    </span>
                  </div>
                  <ul className="space-y-3 mb-6">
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
                    className="block text-center py-3 rounded-lg font-bold text-sm bg-[#FF4E17] text-white hover:bg-[#FF6B3D] transition-colors"
                  >
                    Request Quote
                  </motion.a>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>

        {/* Development Process Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24"
        >
          <div className="text-center mb-12">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: 48 }}
              viewport={{ once: true }}
              className="h-px bg-[#C8E63C] mx-auto mb-5"
            />
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-[10px] tracking-[0.16em] uppercase text-[#C8E63C] font-semibold"
            >
              Our Process
            </motion.div>
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-2xl md:text-4xl font-bold leading-tight tracking-tight mt-5"
            >
              From idea to
              <span className="text-[#FF4E17]"> finished product.</span>
            </motion.h3>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="max-w-2xl mx-auto text-[15px] text-[#F0EDE6]/50 leading-relaxed font-light mt-5"
            >
              Our comprehensive 6-step process ensures your project is delivered with precision, innovation, and measurable results.
            </motion.p>
          </div>

          {/* Process Steps */}
          <div className="relative">
            {/* Connection Line - Desktop */}
            <div className="hidden lg:block absolute top-[52px] left-[calc(100%/12)] right-[calc(100%/12)] h-0.5 bg-gradient-to-r from-[#FF4E17] via-[#C8E63C] to-[#FF4E17]" />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
              {developmentProcess.map((step, i) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="relative text-center group"
                >
                  {/* Step Number Circle */}
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="w-14 h-14 rounded-full border-2 flex items-center justify-center mx-auto mb-5 transition-all group-hover:bg-[#FF4E17]/10"
                    style={{ borderColor: step.color }}
                  >
                    <step.icon className="w-6 h-6" style={{ color: step.color }} />
                  </motion.div>

                  <div className="text-[10px] font-bold tracking-widest mb-2" style={{ color: step.color }}>
                    STEP {step.step}
                  </div>
                  <h4 className="font-bold text-lg mb-1">{step.title}</h4>
                  <p className="text-xs text-[#F0EDE6]/40 mb-3">{step.subtitle}</p>
                  <p className="text-xs text-[#F0EDE6]/50 leading-relaxed">{step.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <div className="bg-gradient-to-r from-[#FF4E17]/20 to-[#C8E63C]/20 rounded-2xl p-8 md:p-12 border border-white/[0.06]">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Ready to start your project?
            </h3>
            <p className="text-[#F0EDE6]/60 mb-6 max-w-xl mx-auto">
              Get a free consultation and custom quote tailored to your business needs. No obligation, just clarity.
            </p>
            <motion.a
              href="#audit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 bg-[#FF4E17] text-white px-8 py-4 rounded-xl font-bold text-sm hover:bg-[#FF6B3D] transition-colors"
            >
              Get Free Audit <ArrowRight className="w-4 h-4" />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}