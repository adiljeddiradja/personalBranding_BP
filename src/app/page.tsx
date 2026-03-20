"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  TrendingUp, 
  Users, 
  Mic2, 
  Building2, 
  Globe, 
  Briefcase, 
  ChevronRight, 
  Menu, 
  X,
  ArrowUpRight,
  CheckCircle2,
  MessageSquare,
  Target,
  Zap,
  ShieldCheck,
  Search,
  PenTool,
  Rocket
} from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- SVG Icons & Patterns ---

const StrategySVG = () => (
    <svg viewBox="0 0 400 300" className="w-full h-full opacity-40">
        <defs>
            <linearGradient id="gold-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
            </linearGradient>
        </defs>
        <motion.circle 
            cx="200" cy="150" r="100" stroke="url(#gold-grad)" strokeWidth="1" fill="none"
            initial={{ pathLength: 0, rotate: 0 }}
            animate={{ pathLength: 1, rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        />
        <motion.path 
            d="M50,150 L350,150 M200,50 L200,250" stroke="white" strokeWidth="0.5" strokeDasharray="4 4" opacity="0.2"
        />
        <rect x="180" y="130" width="40" height="40" fill="#D4AF37" opacity="0.1" />
        <circle cx="200" cy="150" r="2" fill="#D4AF37" />
    </svg>
);

// --- Components ---

const NavLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a 
    href={href} 
    className="text-sm font-medium text-white/70 hover:text-white transition-colors duration-200"
  >
    {children}
  </a>
);

const Button = ({ 
  children, 
  variant = "primary", 
  className,
  ...props 
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "outline" | "ghost" }) => {
  const variants = {
    primary: "bg-white text-black hover:bg-white/90 gold-glow",
    outline: "border border-white/20 text-white hover:bg-white/10",
    ghost: "text-white/70 hover:text-white hover:bg-white/5",
  };

  return (
    <button 
      className={cn(
        "px-6 py-3 rounded-full font-medium transition-all duration-300 flex items-center justify-center gap-2",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};

const Card = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className={cn(
      "bg-dark-800 border border-white/5 rounded-2xl p-8 hover:border-white/20 transition-all duration-300",
      className
    )}
  >
    {children}
  </motion.div>
);

// --- Sections ---

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header 
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
        isScrolled ? "glass border-b border-white/5 py-3" : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="text-2xl font-bold tracking-tighter text-white">
          ADRIAN<span className="text-accent-gold">.</span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <NavLink href="#layanan">Layanan</NavLink>
          <NavLink href="#metode">Metode</NavLink>
          <NavLink href="#klien">Klien</NavLink>
          <NavLink href="#kontak">Kontak</NavLink>
          <Button variant="outline" className="text-xs py-2 px-4 shadow-xl">Konsultasi Gratis</Button>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-dark-900 border-b border-white/5 p-6 md:hidden flex flex-col gap-4"
          >
            <a href="#layanan" onClick={() => setIsMobileMenuOpen(false)} className="text-lg text-white">Layanan</a>
            <a href="#metode" onClick={() => setIsMobileMenuOpen(false)} className="text-lg text-white">Metode</a>
            <a href="#klien" onClick={() => setIsMobileMenuOpen(false)} className="text-lg text-white">Klien</a>
            <a href="#kontak" onClick={() => setIsMobileMenuOpen(false)} className="text-lg text-white">Kontak</a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 px-6 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-white/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-accent-gold text-xs font-medium mb-6">
            <TrendingUp size={14} />
            Executive Digital Strategy
          </div>
          <h1 className="text-5xl md:text-8xl font-black tracking-tight mb-8 leading-[1.05]">
            Elevate Your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-accent-gold/50">
              Business Logic.
            </span>
          </h1>
          <p className="text-lg md:text-xl text-white/50 mb-10 max-w-lg leading-relaxed font-light">
            Adrian Dewantara membantu founders menavigasi kompleksitas digital melalui presisi strategis dan coaching eksklusif untuk skala global.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button className="group px-8">
              Jadwalkan Konsultasi
              <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="outline">Case Studies</Button>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative aspect-[3/4] md:h-[650px] w-full"
        >
          <div className="w-full h-full rounded-2xl border border-white/5 relative overflow-hidden group shadow-2xl bg-dark-900">
            {/* Using relative path from public directory */}
            <img 
                src="/adrian.png" 
                alt="Adrian Dewantara - Professional Profile"
                className="w-full h-full object-cover object-center grayscale hover:grayscale-0 transition-all duration-700"
                onError={(e) => {
                    // Fallback to high-end SVG if image fails
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.parentElement!.classList.add('flex', 'items-center', 'justify-center');
                }}
            />
            {/* Fallback pattern in case image fails or to add as overlay */}
            <div className="absolute inset-0 pointer-events-none opacity-20 transition-opacity group-hover:opacity-40">
                <StrategySVG />
            </div>

            {/* Subtle overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
            
            {/* Status card */}
            <div className="absolute bottom-10 left-10 p-6 glass rounded-2xl border border-white/10 max-w-[220px]">
                <p className="text-[10px] uppercase tracking-widest text-accent-gold mb-2 font-bold">Current Status</p>
                <p className="text-base font-medium text-white">Advising 3 Unicorn Startups in SE-Asia</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Stats = () => {
    const stats = [
        { label: "Client Retentions", value: "98%" },
        { label: "Capital Managed", value: "$420M+" },
        { label: "Successful Rounds", value: "14+" },
        { label: "Executive Coached", value: "500+" },
    ];

    return (
        <section className="py-20 px-6 border-b border-white/5">
            <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
                {stats.map((stat, i) => (
                    <div key={i}>
                        <p className="text-4xl md:text-5xl font-bold mb-2 text-white">{stat.value}</p>
                        <p className="text-xs uppercase tracking-widest text-white/40 font-medium">{stat.label}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

const SocialProof = () => {
  const partners = [
    { icon: Building2, name: "Venture Capital" },
    { icon: Globe, name: "Global Holdings" },
    { icon: Briefcase, name: "Tech Corporate" },
    { icon: Users, name: "Founder Collective" },
  ];

  return (
    <section id="klien" className="py-24 bg-dark-900/50">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-xs uppercase tracking-[0.4em] text-center text-white/20 mb-12">Trusted by visionary leaders from:</p>
        <div className="flex flex-wrap justify-center items-center gap-16 md:gap-32 opacity-30">
          {partners.map((Partner, idx) => (
            <div key={idx} className="flex items-center gap-3 grayscale brightness-200">
              <Partner.icon size={32} strokeWidth={1.5} />
              <span className="font-bold text-xl tracking-tighter uppercase">{Partner.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: "Executive Coaching",
      desc: "Pendampingan personal bagi C-level untuk mempertajam leadership, visi strategis, dan pengambilan keputusan di bawah tekanan.",
      icon: Users,
      accent: "gold"
    },
    {
      title: "Digital Transformation",
      desc: "Menyusun peta jalan modernisasi bisnis untuk efisiensi operasional dan pertumbuhan pendapatan yang eksponensial.",
      icon: TrendingUp,
      accent: "white"
    },
    {
      title: "Keynote Speaking",
      desc: "Menyampaikan wawasan mendalam tentang tren digital, AI, dan ekonomi masa depan di panggung konferensi global.",
      icon: Mic2,
      accent: "gold"
    }
  ];

  return (
    <section id="layanan" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="max-w-xl">
                <p className="text-accent-gold font-bold text-sm mb-4 uppercase tracking-widest">Core Expertise</p>
                <h2 className="text-5xl md:text-7xl font-bold tracking-tight">Layanan Strategis Utama.</h2>
            </div>
            <p className="text-white/40 max-w-xs text-sm italic border-l border-white/10 pl-6">
                Menghubungkan titik-titik antara teknologi dan bisnis untuk menciptakan keunggulan kompetitif yang berkelanjutan.
            </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          {services.map((item, idx) => (
            <Card key={idx} className="flex flex-col h-full hover:bg-white/[0.02]">
              <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-accent-gold mb-8 group-hover:scale-110 transition-transform">
                <item.icon size={28} />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white leading-tight">{item.title}</h3>
              <p className="text-white/40 leading-relaxed mb-8 text-sm md:text-base flex-grow font-light">
                {item.desc}
              </p>
              <div className="pt-6 border-t border-white/5">
                <a href="#" className="inline-flex items-center gap-2 text-xs text-white/60 font-bold uppercase tracking-widest group">
                    View Details
                    <ArrowUpRight size={12} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

const Process = () => {
    const steps = [
        { title: "Audit & Analisis", id: "01", icon: Search, color: "text-white/20" },
        { title: "Design Strategi", id: "02", icon: PenTool, color: "text-accent-gold" },
        { title: "Eksekusi & Skala", id: "03", icon: Rocket, color: "text-white/20" },
    ];

    return (
        <section id="metode" className="py-32 px-6 bg-dark-800/80">
            <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">
                <div className="relative rounded-3xl overflow-hidden border border-white/5 aspect-square md:aspect-auto">
                    {/* Public asset image */}
                    <img 
                        src="/strategy.png" 
                        alt="Strategy Pattern Visualization"
                        className="w-full h-full object-cover opacity-80 rounded-3xl"
                        onError={(e) => {
                            e.currentTarget.style.display = 'none';
                            e.currentTarget.parentElement!.classList.add('bg-white/5', 'flex', 'items-center', 'justify-center');
                        }}
                    />
                    <div className="absolute inset-0">
                        <StrategySVG />
                    </div>
                </div>
                <div>
                    <h2 className="text-5xl font-bold mb-12">The Precision <br /><span className="text-accent-gold">Framework.</span></h2>
                    <div className="space-y-12">
                        {steps.map((step, i) => (
                            <div key={i} className="flex gap-8 group">
                                <span className={cn("text-5xl font-black transition-colors", step.color)}>{step.id}</span>
                                <div>
                                    <h4 className="text-xl font-bold mb-2 flex items-center gap-2">
                                        <step.icon size={20} className="text-accent-gold" />
                                        {step.title}
                                    </h4>
                                    <p className="text-white/40 max-w-sm text-sm">Proses yang terstruktur dan teruji untuk memastikan setiap keputusan didasari oleh data dan visi jangka panjang.</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

const Testimonials = () => {
  return (
    <section className="py-32 px-6 bg-dark-900/30">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">Klien Terpercaya.</h2>
          <p className="text-white/50 italic opacity-80">Catatan dari mereka yang telah mengambil langkah besar bersama kami.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <motion.div 
            whileHover={{ scale: 1.01 }}
            className="md:col-span-2 bg-white/5 border border-white/10 rounded-3xl p-10 md:p-14 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-8 opacity-5">
                <CheckCircle2 size={180} />
            </div>
            <p className="text-2xl md:text-3xl font-medium mb-12 text-white leading-snug relative z-10">
              "Adrian membantu kami mentransformasi proses internal yang manual menjadi sistem digital terintegrasi hanya dalam 6 bulan. ROI naik 40% dan scalability kami meningkat 3x lipat."
            </p>
            <div className="flex items-center gap-4 relative z-10">
              <div className="w-14 h-14 rounded-full bg-dark-700 border border-white/10 shrink-0" />
              <div>
                <p className="font-bold text-white text-lg">Budi Santoso</p>
                <p className="text-sm text-white/40 uppercase tracking-widest font-bold">CEO, FinTech Innovations</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            whileHover={{ scale: 1.01 }}
            className="bg-accent-gold text-black rounded-3xl p-10 flex flex-col justify-between"
          >
            <div>
              <Zap size={40} className="mb-10 opacity-60" />
              <p className="text-xl font-black leading-tight">
                "Strategi digital yang diberikan Adrian sangat presisi. Tidak ada omong kosong, hanya hasil nyata."
              </p>
            </div>
            <div className="mt-8">
              <p className="font-bold text-lg">Lina Wijaya</p>
              <p className="text-sm opacity-60 font-medium">Operations Director, Retail Co.</p>
            </div>
          </motion.div>

          <motion.div 
            whileHover={{ scale: 1.01 }}
            className="bg-dark-800 border border-white/5 rounded-3xl p-10 flex flex-col justify-between"
          >
            <p className="text-lg text-white/70 italic leading-relaxed">
              "Seorang executive coach yang mampu mendengar dengan tajam dan memberi saran yang mengubah cara pandang saya terhadap bisnis."
            </p>
            <div className="flex items-center gap-4 mt-12">
              <div className="w-12 h-12 rounded-full bg-white/5" />
              <div>
                <p className="font-bold text-white">Rian Pratama</p>
                <p className="text-xs text-white/40 uppercase tracking-[0.2em] font-bold">Founder, Edutech Start</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Philosophy = () => {
    return (
        <section className="py-40 px-6 relative">
            <div className="max-w-4xl mx-auto text-center">
                <ShieldCheck size={48} className="mx-auto text-accent-gold mb-12 opacity-50" />
                <h3 className="text-3xl md:text-5xl font-light italic text-white/80 leading-relaxed tracking-tight">
                    "Dalam dunia digital yang bising, <span className="text-white font-bold not-italic underline decoration-accent-gold/40">keheningan strategi</span> adalah senjata paling mematikan. Kita tidak mengejar tren, kita mengejar hasil yang terukur."
                </h3>
            </div>
        </section>
    );
};

const CTA = () => {
  return (
    <section id="kontak" className="py-40 px-6 text-center relative overflow-hidden bg-white/5 border-t border-white/5">
      <div className="absolute inset-0 bg-accent-gold/5 blur-[180px] rounded-full w-[800px] h-[800px] -top-1/2 -left-1/4" />
      
      <div className="max-w-3xl mx-auto relative z-10">
        <h2 className="text-6xl md:text-8xl font-black mb-12 tracking-tighter leading-none text-white">
          Ready to Scale <br /> 
          <span className="text-accent-gold">Beyond?</span>
        </h2>
        <p className="text-xl text-white/50 mb-16 font-light max-w-lg mx-auto">
          Mari diskusikan visi Anda. Kami hanya menerima 3 klien baru per kuartal untuk menjaga kualitas pendampingan.
        </p>
        <Button className="mx-auto text-xl py-6 px-12 h-auto rounded-3xl group">
          <MessageSquare size={26} />
          Konsultasi via WhatsApp
        </Button>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-20 border-t border-white/5 px-6 bg-black">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="text-2xl font-black text-white tracking-widest uppercase">
          ADRIAN<span className="text-accent-gold">.</span>
        </div>
        
        <div className="flex gap-12 text-xs uppercase tracking-[0.3em] font-bold text-white/30 transition-all">
            <a href="#" className="hover:text-accent-gold transition-colors">Layanan</a>
            <a href="#" className="hover:text-accent-gold transition-colors">Studi Kasus</a>
            <a href="#" className="hover:text-accent-gold transition-colors">Kontak</a>
        </div>

        <div className="flex gap-6">
          <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-white transition-all cursor-pointer">
              <Target size={18} />
          </div>
          <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-white transition-all cursor-pointer">
              <Globe size={18} />
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-20 pt-10 border-t border-white/5 text-center md:text-left">
         <p className="text-[10px] text-white/20 uppercase tracking-widest font-mono">
          © {new Date().getFullYear()} ADRIAN DEWANTARA. BUILT FOR THE DIGITAL ELITE.
        </p>
      </div>
    </footer>
  );
};

// --- Main Page ---

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-accent-gold selection:text-black">
        {/* Grain Overlay */}
        <div className="fixed inset-0 pointer-events-none z-[100] opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
        
      <Header />
      <Hero />
      <Stats />
      <SocialProof />
      <Philosophy />
      <Services />
      <Process />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}
