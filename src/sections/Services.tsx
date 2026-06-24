import { useState } from 'react';
import { SectionLabel } from '@/components/ui/SectionLabel';

interface ServiceItem {
  title: string;
  desc: string;
  color: string;
  tags: string[];
  startingPrice: string;
}

export function Services() {
  // Service listings based on "What I'd Put on Your Portfolio"
  const services: ServiceItem[] = [
    {
      title: "Landing Pages",
      desc: "High-conversion, single-page website designs optimized for startups, creators, and product launches.",
      color: "bg-neo-purple",
      tags: ["Landing Page", "SEO", "Responsive"],
      startingPrice: "₹4,999+"
    },
    {
      title: "Portfolio Websites",
      desc: "Showcase your work in style. Dynamic, highly customized, and interactive personal brand sites.",
      color: "bg-neo-blue",
      tags: ["Portfolio", "Interactions", "Personal Brand"],
      startingPrice: "₹6,999+"
    },
    {
      title: "Business Websites",
      desc: "Full-scale marketing sites (3–5 pages) built to represent your company, services, and generate leads.",
      color: "bg-neo-yellow",
      tags: ["Business", "Multi-page", "CMS"],
      startingPrice: "₹9,999+"
    },
    {
      title: "React Web Apps & Dashboards",
      desc: "Modern React applications, complete with interactive dashboards, analytics charts, and responsive UI design.",
      color: "bg-neo-pink",
      tags: ["React", "Dashboard", "Tailwind CSS"],
      startingPrice: "₹14,999+"
    },
    {
      title: "Flutter Mobile Apps",
      desc: "Cross-platform mobile applications for iOS & Android built using Dart, Riverpod, and clean architecture.",
      color: "bg-neo-green",
      tags: ["Flutter", "Dart", "Android & iOS"],
      startingPrice: "₹8,000+"
    }
  ];

  // Interactive Calculator State
  type ProjectType = 
    | 'landing' 
    | 'portfolio' 
    | 'business' 
    | 'dashboard' 
    | 'reactapp' 
    | 'fullstack'
    | 'flutter_simple'
    | 'flutter_portfolio'
    | 'flutter_business'
    | 'flutter_custom';

  const [projectType, setProjectType] = useState<ProjectType>('landing');
  const [addons, setAddons] = useState<string[]>(["responsive"]);

  const toggleAddon = (id: string) => {
    if (id === "responsive") return; // Always included
    if (addons.includes(id)) {
      setAddons(addons.filter(a => a !== id));
    } else {
      setAddons([...addons, id]);
    }
  };

  // Pricing calculations based on recommended Indian Freelancer rates
  const calculatePriceRange = () => {
    let minBase = 0;
    let maxBase = 0;
    let days = 0;
    
    switch (projectType) {
      case 'landing':
        minBase = 4999;
        maxBase = 8999;
        days = 3;
        break;
      case 'portfolio':
        minBase = 6999;
        maxBase = 11999;
        days = 5;
        break;
      case 'business':
        minBase = 9999;
        maxBase = 19999;
        days = 8;
        break;
      case 'dashboard':
        minBase = 7999;
        maxBase = 14999;
        days = 7;
        break;
      case 'reactapp':
        minBase = 14999;
        maxBase = 29999;
        days = 12;
        break;
      case 'fullstack':
        minBase = 24999;
        maxBase = 49999;
        days = 18;
        break;
      case 'flutter_simple':
        minBase = 10000;
        maxBase = 20000;
        days = 8;
        break;
      case 'flutter_portfolio':
        minBase = 8000;
        maxBase = 15000;
        days = 6;
        break;
      case 'flutter_business':
        minBase = 15000;
        maxBase = 35000;
        days = 14;
        break;
      case 'flutter_custom':
        minBase = 15000;
        maxBase = 50000;
        days = 20;
        break;
    }

    // Addons cost
    let addonCost = 0;
    if (addons.includes("seo")) { addonCost += 1000; days += 1; }
    if (addons.includes("darkmode")) { addonCost += 1000; }
    if (addons.includes("animations")) { addonCost += 2000; days += 1; }
    if (addons.includes("database")) { addonCost += 3000; days += 2; }
    if (addons.includes("auth")) { addonCost += 2000; days += 1; }
    if (addons.includes("admin")) { addonCost += 5000; days += 3; }
    if (addons.includes("gateway")) { addonCost += 3000; days += 2; }

    return {
      min: minBase + addonCost,
      max: maxBase + addonCost,
      days
    };
  };

  const { min, max, days } = calculatePriceRange();

  return (
    <section id="services" className="w-full relative px-6 md:px-[48px] py-24 md:py-32 flex justify-center border-t-8 border-black bg-[#FFFDF5]">
      <div className="w-full max-w-[1400px]">
        {/* Header */}
        <div className="mb-16">
          <SectionLabel className="mb-8 rotate-[1deg]">Freelance & Services</SectionLabel>
          <h2 className="text-section-title text-black mb-8 uppercase leading-[0.9] border-l-8 border-black pl-6">
            Services Built <br className="hidden md:block"/> for Startups & Businesses
          </h2>
          <p className="font-body text-xl font-bold max-w-2xl text-black">
            I help startups, businesses, and creators build fast, beautiful, and user-friendly web and mobile experiences. Available for freelance contracts.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Services List (Left) */}
          <div className="lg:col-span-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((service, index) => (
              <div 
                key={index} 
                className={`group bg-white border-4 border-black p-6 shadow-neo-sm hover:translate-y-1 hover:shadow-none transition-all flex flex-col justify-between ${
                  index === 4 ? 'md:col-span-2 animate-float-slow' : ''
                }`}
              >
                <div>
                  {/* Category Tags */}
                  <div className="flex flex-wrap gap-2 mb-4 justify-between items-center">
                    <div className="flex flex-wrap gap-2">
                      {service.tags.map((tag, tIndex) => (
                        <span key={tIndex} className="text-[10px] font-black uppercase tracking-wider border-2 border-black px-2 py-0.5 bg-white">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <h3 className="text-2xl font-display font-black mb-3 uppercase text-black">{service.title}</h3>
                  <p className="font-body text-[15px] font-bold text-black/75 leading-relaxed mb-6">{service.desc}</p>
                </div>

                <div>
                  {/* Price Tag Badge */}
                  <div className="border-4 border-black bg-white inline-block px-3 py-1 font-display font-black text-black rotate-[-1deg] text-sm uppercase shadow-neo-sm mb-4">
                    Starting from {service.startingPrice}
                  </div>
                  {/* Decorative Accent Strip */}
                  <div className={`w-full h-4 border-2 border-black ${service.color}`} />
                </div>
              </div>
            ))}
          </div>

          {/* Budget & Estimator Tool (Right) */}
          <div className="lg:col-span-6 bg-white border-8 border-black p-8 shadow-neo-lg relative">
            {/* Header / Badge */}
            <div className="absolute top-[-24px] right-[24px] px-4 py-2 border-4 border-black bg-neo-accent text-white font-display font-black rotate-[2deg] shadow-neo-sm uppercase text-sm">
              Cost Estimator
            </div>

            <h3 className="text-3xl font-display font-black uppercase mb-6 text-black">Estimate Project</h3>
            
            {/* Project Type Selector */}
            <div className="mb-6">
              <label className="block text-sm font-black uppercase tracking-wider text-black mb-3">Project Type</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[300px] overflow-y-auto border-4 border-black p-3 bg-neo-muted/10">
                {[
                  { id: 'landing', label: 'Landing Page (₹4,999 - ₹8,999)' },
                  { id: 'portfolio', label: 'Portfolio Site (₹6,999 - ₹11,999)' },
                  { id: 'business', label: 'Business Site (₹9,999 - ₹19,999)' },
                  { id: 'dashboard', label: 'Dashboard UI (₹7,999 - ₹14,999)' },
                  { id: 'reactapp', label: 'React Web App (₹14,999 - ₹29,999)' },
                  { id: 'fullstack', label: 'React + Backend (₹24,999 - ₹49,999)' },
                  { id: 'flutter_portfolio', label: 'Flutter Portfolio App (₹8,000 - ₹15,000)' },
                  { id: 'flutter_simple', label: 'Simple Flutter App (₹10,000 - ₹20,000)' },
                  { id: 'flutter_business', label: 'Business Flutter App (₹15,000 - ₹35,000)' },
                  { id: 'flutter_custom', label: 'Custom Flutter App (₹15,000 - ₹50,000)' }
                ].map(type => (
                  <button
                    key={type.id}
                    onClick={() => setProjectType(type.id as ProjectType)}
                    className={`py-2 px-3 border-2 border-black text-left text-xs font-black uppercase transition-all duration-75 ${
                      projectType === type.id 
                        ? 'bg-black text-white translate-y-0.5' 
                        : 'bg-white text-black hover:bg-neo-secondary'
                    }`}
                  >
                    {type.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Feature Addons */}
            <div className="mb-8">
              <label className="block text-sm font-black uppercase tracking-wider text-black mb-3">Feature Addons</label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'responsive', label: 'Responsive Design (Included)' },
                  { id: 'seo', label: 'SEO Setup (+₹1,000)' },
                  { id: 'darkmode', label: 'Dark Mode (+₹1,000)' },
                  { id: 'animations', label: 'Animations (+₹2,000)' },
                  { id: 'database', label: 'Firebase/Supabase (+₹3,000)' },
                  { id: 'auth', label: 'Authentication (+₹2,000)' },
                  { id: 'admin', label: 'Admin Panel (+₹5,000)' },
                  { id: 'gateway', label: 'Payment Gateway (+₹3,000)' }
                ].map(addon => (
                  <button
                    key={addon.id}
                    onClick={() => toggleAddon(addon.id)}
                    className={`py-2 px-3 border-2 border-black text-left text-[11px] font-black uppercase transition-all duration-75 ${
                      addons.includes(addon.id) 
                        ? 'bg-neo-green text-black translate-y-0.5' 
                        : 'bg-white text-black hover:bg-neo-secondary'
                    }`}
                  >
                    {addon.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Display Calculator Result */}
            <div className="border-t-4 border-black pt-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <span className="text-[11px] font-black uppercase tracking-widest text-black/50">Estimated Investment (INR)</span>
                <div className="text-4xl font-display font-black text-black mt-1">
                  ₹{min.toLocaleString('en-IN')} - ₹{max.toLocaleString('en-IN')}
                </div>
                <span className="text-[10px] font-black text-black/40 uppercase block mt-1">*Flexible rates based on project scope</span>
              </div>
              <div className="bg-neo-muted border-4 border-black px-4 py-2 text-center rotate-[-1deg] shrink-0">
                <span className="block text-[10px] font-black uppercase text-black/60">Estimated Time</span>
                <span className="text-lg font-display font-black text-black">{days} Days</span>
              </div>
            </div>

            {/* Get Started CTA */}
            <a 
              href="#contact" 
              className="mt-8 w-full py-4 border-4 border-black bg-neo-accent text-white font-display font-black uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-black hover:text-white transition-all duration-100 shadow-[4px_4px_0px_0px_#000] active:translate-y-1 active:shadow-none"
            >
              Let's Build It
              <span className="material-symbols-outlined font-black">arrow_forward</span>
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
