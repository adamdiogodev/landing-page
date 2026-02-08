
import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Search, 
  CheckCircle, 
  ChevronRight, 
  Globe, 
  ShieldCheck, 
  Rocket, 
  Zap, 
  Calendar, 
  ArrowRight,
  Menu,
  X,
  Linkedin,
  Instagram,
  Mail,
  Phone,
  MapPin,
  Target,
  Cpu,
  BarChart3,
  UserCheck,
  Heart
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- Animation Variants ---

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1
    }
  }
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" }
  }
};

const slideInLeft = {
  hidden: { opacity: 0, x: -60 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: { duration: 0.7, ease: "easeOut" }
  }
};

const slideInRight = {
  hidden: { opacity: 0, x: 60 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: { duration: 0.7, ease: "easeOut" }
  }
};

// --- Types & Constants ---

interface PlanProps {
  title: string;
  price?: string;
  description: string;
  features: string[];
  isPopular?: boolean;
}

const PROCESS_STEPS = [
  {
    id: 1,
    title: "Profile Understanding",
    description: "We deeply understand the technical and behavioral needs of your company, organizational culture and business objectives.",
    icon: <Search className="w-6 h-6" />
  },
  {
    id: 2,
    title: "Qualified Search",
    description: "We use our talent pool and advanced methodologies to find professionals who perfectly fit the defined requirements.",
    icon: <Users className="w-6 h-6" />
  },
  {
    id: 3,
    title: "Interviews and Selection",
    description: "We conduct technical and behavioral screenings to ensure candidate alignment with the position and company culture.",
    icon: <Zap className="w-6 h-6" />
  },
  {
    id: 4,
    title: "Presentation and Closing",
    description: "We present the best candidates with detailed reports and assist in the final selection process.",
    icon: <Calendar className="w-6 h-6" />
  }
];

const DIFFERENTIALS = [
  {
    title: "International Positions",
    description: "Talent search in Latin America for remote positions, including intensive Portuguese course for foreigners.",
    icon: <Globe className="w-6 h-6 text-indigo-400" />,
    color: "from-indigo-500/20 to-indigo-500/0"
  },
  {
    title: "Assisted Onboarding",
    description: "Specialized support in the first 30 days, with expectation adjustments and continuous feedback to ensure success.",
    icon: <UserCheck className="w-6 h-6 text-purple-400" />,
    color: "from-purple-500/20 to-purple-500/0"
  },
  {
    title: "90-day guarantee",
    description: "We offer a 90-day guarantee. If the hired professional leaves before this period, we find another one at no cost to your company.",
    icon: <Heart className="w-6 h-6 text-pink-400" />,
    color: "from-pink-500/20 to-pink-500/0"
  }
];

// --- Helper Components ---

const Logo: React.FC<{ className?: string }> = ({ className = "" }) => (
  <div className={`flex items-center gap-2 ${className}`}>
    <div className="relative w-10 h-10 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-xl flex items-center justify-center overflow-hidden shadow-lg shadow-indigo-500/20">
      <div className="absolute top-[-2px] left-[-2px] w-full h-full opacity-20 flex flex-wrap">
        {[...Array(9)].map((_, i) => (
          <div key={i} className="w-1/3 h-1/3 border-[0.5px] border-white/40" />
        ))}
      </div>
      <span className="text-2xl font-black text-white z-10">T</span>
      <div className="absolute bottom-1 right-1 w-2 h-2 bg-white rounded-full animate-pulse" />
    </div>
    <span className="text-2xl font-bold tracking-tight text-white">Talently</span>
  </div>
);

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'py-4 glass border-b border-white/10' : 'py-6 bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({top: 0, behavior: 'smooth'}); }}><Logo /></a>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
          <button onClick={() => scrollTo('headhunting')} className="hover:text-white transition-colors">Services</button>
          <button onClick={() => scrollTo('differentials')} className="hover:text-white transition-colors">Differentials</button>
          <button onClick={() => scrollTo('plans')} className="hover:text-white transition-colors">Plans</button>
          <button onClick={() => scrollTo('about')} className="hover:text-white transition-colors">About Us</button>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <button className="px-5 py-2 text-sm font-semibold text-white hover:text-indigo-400 transition-colors">Sign in</button>
          <button 
            onClick={() => scrollTo('contact-cta')}
            className="px-6 py-2.5 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-sm font-bold shadow-lg shadow-indigo-500/20 transition-all active:scale-95"
          >
            Contact Us
          </button>
        </div>

        <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(true)}>
          <Menu className="w-6 h-6" />
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            className="fixed inset-0 bg-gray-950 z-[60] flex flex-col p-8"
          >
            <div className="flex justify-between items-center mb-12">
              <Logo />
              <button onClick={() => setMobileMenuOpen(false)}><X className="w-8 h-8" /></button>
            </div>
            <div className="flex flex-col gap-8 text-2xl font-bold">
              <button className="text-left" onClick={() => scrollTo('headhunting')}>Services</button>
              <button className="text-left" onClick={() => scrollTo('differentials')}>Differentials</button>
              <button className="text-left" onClick={() => scrollTo('plans')}>Plans</button>
              <button className="text-left" onClick={() => scrollTo('about')}>About Us</button>
            </div>
            <div className="mt-auto flex flex-col gap-4">
              <button className="w-full py-4 rounded-2xl bg-white/5 font-bold">Sign In</button>
              <button onClick={() => scrollTo('contact-cta')} className="w-full py-4 rounded-2xl bg-indigo-600 font-bold">Contact Us</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const PlanCard: React.FC<PlanProps> = ({ title, price, description, features, isPopular }) => (
  <motion.div 
    variants={fadeInUp}
    className={`relative flex flex-col p-8 rounded-3xl border transition-all duration-300 group ${isPopular ? 'bg-indigo-600/10 border-indigo-500/50 scale-105 z-10' : 'bg-white/5 border-white/10 hover:border-white/20'}`}
  >
    {isPopular && (
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-4 py-1 bg-indigo-500 text-[10px] font-bold uppercase tracking-widest rounded-full">
        Most Popular
      </div>
    )}
    <h3 className="text-xl font-bold mb-2 group-hover:text-indigo-400 transition-colors">{title}</h3>
    <div className="mb-4">
      <span className="text-sm text-gray-400 font-medium">{description}</span>
    </div>
    {price && (
      <div className="mb-6">
        <span className="text-3xl font-black">{price}</span>
        <span className="text-sm text-gray-500 ml-2">/ position</span>
      </div>
    )}
    <div className="flex-grow space-y-4 mb-8">
      {features.map((f, i) => (
        <div key={i} className="flex items-start gap-3">
          <CheckCircle className={`w-5 h-5 flex-shrink-0 ${isPopular ? 'text-indigo-400' : 'text-emerald-400'}`} />
          <span className="text-sm text-gray-300">{f}</span>
        </div>
      ))}
    </div>
    <button className={`w-full py-3 rounded-xl font-bold transition-all ${isPopular ? 'bg-indigo-500 hover:bg-indigo-400 text-white shadow-xl shadow-indigo-500/30' : 'bg-white/10 hover:bg-white/20 text-white'}`}>
      Get Started
    </button>
  </motion.div>
);

// --- Main App Component ---

export default function App() {
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-mesh overflow-x-hidden">
      <Navbar />

      {/* Hero Section */}
      <header className="relative pt-40 pb-20 md:pt-56 md:pb-32 px-6 overflow-hidden">
        {/* Subtle Background Video */}
        <div className="absolute inset-0 w-full h-full -z-10 pointer-events-none overflow-hidden">
          <video 
            autoPlay 
            loop 
            muted 
            playsInline 
            className="absolute inset-0 w-full h-full object-cover opacity-25"
          >
            <source src="https://player.vimeo.com/external/494252666.sd.mp4?s=72ad1ad3bb118a3bc9980ee99222409749969634&profile_id=164&oauth2_token_id=57447761" type="video/mp4" />
          </video>
          {/* Vignette Overlay for readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-gray-950/20 via-transparent to-gray-950" />
        </div>

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold uppercase tracking-widest mb-6 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
              </span>
              Now Expanding in LATAM
            </div>
            <h1 className="text-5xl md:text-7xl font-black leading-[1.1] mb-8">
              Hire the right <span className="gradient-text">talent</span> to accelerate growth.
            </h1>
            <p className="text-lg md:text-xl text-gray-400 mb-10 leading-relaxed max-w-xl">
              We connect scale-ups with highly qualified professionals, focusing on agility and assertiveness in the hiring process.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => scrollTo('contact-cta')}
                className="px-8 py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-lg shadow-2xl shadow-indigo-600/20 transition-all flex items-center justify-center gap-2"
              >
                Schedule a meeting <ChevronRight className="w-5 h-5" />
              </button>
              <button 
                onClick={() => scrollTo('headhunting')}
                className="px-8 py-4 rounded-2xl glass hover:bg-white/10 text-white font-bold text-lg transition-all"
              >
                Our Services
              </button>
            </div>
            
            <div className="mt-12 flex items-center gap-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map(i => (
                  <img key={i} src={`https://picsum.photos/seed/${i + 10}/100/100`} className="w-10 h-10 rounded-full border-2 border-gray-950" alt="Client" />
                ))}
              </div>
              <p className="text-sm text-gray-400 font-medium">
                <span className="text-white font-bold">500+</span> companies trust Talently
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, type: "spring" }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-gradient-to-tr from-indigo-500/20 to-purple-500/20 blur-3xl rounded-full" />
            <div className="relative glass p-4 rounded-[40px] border border-white/10 shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1200" 
                className="rounded-[32px] w-full h-[500px] object-cover" 
                alt="Digital Hiring" 
              />
              <div className="absolute top-12 -left-8 glass p-4 rounded-2xl shadow-xl border border-white/20 animate-bounce">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-400 font-bold uppercase">Candidate Match</div>
                    <div className="text-sm font-bold">98% Fit Rate</div>
                  </div>
                </div>
              </div>
              <div className="absolute bottom-12 -right-8 glass p-6 rounded-2xl shadow-xl border border-white/20">
                <div className="flex flex-col gap-2">
                  <div className="text-xs text-gray-400 font-bold uppercase">Time to hire</div>
                  <div className="text-3xl font-black text-white">7 Days</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </header>

      {/* Specialized Headhunting Section */}
      <section id="headhunting" className="py-24 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            variants={slideInLeft}
          >
            <div className="inline-flex p-3 rounded-2xl bg-purple-500/10 text-purple-400 mb-6">
              <Target className="w-8 h-8" />
            </div>
            <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight">
              Specialized <span className="gradient-text">Headhunting</span>
            </h2>
            <p className="text-xl text-gray-400 mb-8 leading-relaxed">
              Active search for talent aligned with the behavioral and technical profile of your company, with perfect match for accelerated growth.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { icon: <Cpu className="w-5 h-5" />, text: "Tech-DNA Focus" },
                { icon: <BarChart3 className="w-5 h-5" />, text: "Growth-Ready Talents" },
                { icon: <Users className="w-5 h-5" />, text: "Culture-Fit Scoring" },
                { icon: <Zap className="w-5 h-5" />, text: "Rapid Pipelining" }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 p-3 glass rounded-xl border border-white/5">
                  <div className="text-indigo-400">{item.icon}</div>
                  <span className="text-sm font-semibold text-gray-300">{item.text}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            variants={scaleIn}
            className="relative"
          >
            {/* Animated Radar Visual */}
            <div className="relative w-full aspect-square max-w-[500px] mx-auto flex items-center justify-center">
              <div className="absolute inset-0 bg-indigo-500/5 rounded-full animate-pulse blur-3xl" />
              <div className="absolute w-[90%] h-[90%] border border-indigo-500/10 rounded-full" />
              <div className="absolute w-[70%] h-[70%] border border-indigo-500/15 rounded-full" />
              <div className="absolute w-[50%] h-[50%] border border-indigo-500/20 rounded-full" />
              
              {/* The "Scanner" line */}
              <motion.div 
                className="absolute top-1/2 left-1/2 w-1/2 h-1 bg-gradient-to-r from-indigo-500 to-transparent origin-left"
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              />

              {/* Floating "Candidate" Dots */}
              {[
                { top: '20%', left: '30%', delay: 0 },
                { top: '60%', left: '70%', delay: 1 },
                { top: '40%', left: '80%', delay: 2 },
                { top: '75%', left: '25%', delay: 0.5 },
              ].map((pos, i) => (
                <motion.div
                  key={i}
                  className="absolute w-3 h-3 bg-indigo-500 rounded-full shadow-[0_0_15px_rgba(99,102,241,0.8)]"
                  style={pos}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: [0, 1, 0], scale: [0.5, 1.2, 0.5] }}
                  transition={{ duration: 3, delay: pos.delay, repeat: Infinity }}
                />
              ))}

              <div className="glass p-8 rounded-[40px] border border-white/20 shadow-2xl relative z-10 text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl">
                  <Search className="w-10 h-10 text-white" />
                </div>
                <div className="text-2xl font-black mb-1">Active Search</div>
                <div className="text-indigo-400 text-sm font-bold uppercase tracking-widest">Scanning Global Talent</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How it works */}
      <section id="process" className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInUp}
          >
            <h2 className="text-4xl md:text-5xl font-black mb-6">Our Process <span className="gradient-text">Works</span>.</h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
              We combine specialized headhunting with behavioral science to deliver the perfect match for accelerated growth.
            </p>
          </motion.div>
          
          <motion.div 
            className="grid md:grid-cols-4 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={staggerContainer}
          >
            {PROCESS_STEPS.map((step) => (
              <motion.div
                key={step.id}
                variants={fadeInUp}
                className="group relative"
              >
                <div className="absolute top-10 left-1/2 w-full h-[2px] bg-gradient-to-r from-indigo-500/50 to-transparent hidden md:block" />
                <div className="relative glass p-8 rounded-3xl border border-white/10 hover:border-indigo-500/50 transition-all duration-300 flex flex-col items-center text-center h-full">
                  <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 mb-6 group-hover:bg-indigo-500 group-hover:text-white transition-all duration-300">
                    {step.icon}
                  </div>
                  <div className="text-3xl font-black text-white/10 mb-2">{step.id}</div>
                  <h3 className="text-xl font-bold mb-4">{step.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Our Differentials Section */}
      <section id="differentials" className="py-24 px-6 bg-white/5 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="text-center mb-20"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInUp}
          >
            <h2 className="text-4xl md:text-5xl font-black mb-6">Our <span className="gradient-text">Differentials</span></h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
              Innovations that transform the recruitment and selection process for growing startups.
            </p>
          </motion.div>

          <motion.div 
            className="grid md:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={staggerContainer}
          >
            {DIFFERENTIALS.map((diff, idx) => (
              <motion.div
                key={idx}
                variants={scaleIn}
                whileHover={{ y: -8 }}
                className="relative group h-full"
              >
                {/* Visual accent top border */}
                <div className={`absolute top-0 left-8 right-8 h-1 bg-gradient-to-r ${idx === 0 ? 'from-indigo-500' : idx === 1 ? 'from-purple-500' : 'from-pink-500'} to-transparent rounded-full opacity-50 group-hover:opacity-100 transition-opacity`} />
                
                <div className="glass p-10 pt-12 rounded-[40px] border border-white/10 hover:border-white/20 transition-all h-full flex flex-col">
                  <div className="flex items-start gap-5 mb-8">
                    <div className={`p-4 rounded-2xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform flex-shrink-0 shadow-lg`}>
                      {diff.icon}
                    </div>
                    <h3 className="text-2xl font-bold pt-2 group-hover:text-white transition-colors leading-tight">{diff.title}</h3>
                  </div>
                  <p className="text-gray-400 leading-relaxed text-base flex-grow">{diff.description}</p>
                  
                  {/* Subtle glowing orb inside card */}
                  <div className={`absolute -bottom-10 -right-10 w-32 h-32 bg-gradient-to-br ${diff.color} blur-[50px] rounded-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div 
            className="mt-20 flex justify-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <button 
              onClick={() => scrollTo('process')}
              className="flex items-center gap-3 font-bold text-gray-400 hover:text-indigo-400 transition-all group"
            >
              Learn more about our unique approach <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={slideInLeft}
            className="relative"
          >
            <div className="absolute -inset-10 bg-indigo-500/10 blur-[100px] rounded-full" />
            <motion.img 
              whileHover={{ scale: 1.02 }}
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1200" 
              className="rounded-[40px] shadow-2xl relative z-10 grayscale hover:grayscale-0 transition-all duration-700" 
              alt="Our Team" 
            />
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={slideInRight}
          >
            <h2 className="text-4xl md:text-6xl font-black mb-8">Who <span className="gradient-text">We Are</span>.</h2>
            <p className="text-lg text-gray-400 mb-8 leading-relaxed">
              Talently is a startup focused on serving startups in traction and scale-up phase — companies that are growing rapidly and need precision in hiring.
            </p>
            <div className="space-y-8">
              <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="flex gap-6">
                <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 flex-shrink-0 flex items-center justify-center">
                  <Rocket className="w-7 h-7 text-indigo-400" />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2">Precision</h4>
                  <p className="text-gray-400">For each position, we deliver up to 5 highly qualified candidates.</p>
                </div>
              </motion.div>
              <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="flex gap-6">
                <div className="w-14 h-14 rounded-2xl bg-purple-500/10 flex-shrink-0 flex items-center justify-center">
                  <Zap className="w-7 h-7 text-purple-400" />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2">Agility</h4>
                  <p className="text-gray-400">We deliver qualified candidates within 7 business days.</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Plans Section */}
      <section id="plans" className="py-24 px-6 bg-indigo-950/20">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInUp}
          >
            <h2 className="text-4xl md:text-5xl font-black mb-6">Simple <span className="gradient-text">Pricing</span>.</h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
              Choose the ideal plan for your startup's hiring needs. Flexible, transparent, and built for growth.
            </p>
          </motion.div>

          <motion.div 
            className="grid md:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={staggerContainer}
          >
            <PlanCard 
              title="One-time Hiring"
              price="£2,500"
              description="Ideal for specific hiring needs"
              features={[
                "Up to 5 qualified candidates",
                "Behavioral matching",
                "Free candidate training",
                "Payment after hiring"
              ]}
            />
            <PlanCard 
              title="Recurring Plan"
              price="Customized"
              description="Ideal for startups in growth phase"
              isPopular={true}
              features={[
                "Annual hiring packages",
                "Volume-based pricing",
                "Process priority",
                "Dedicated consultant",
                "Customized reporting"
              ]}
            />
            <PlanCard 
              title="Additional Services"
              description="Complement your strategy"
              features={[
                "Assisted Onboarding (30 days)",
                "Portuguese course for foreigners",
                "Culture fit workshops",
                "Recruitment training"
              ]}
            />
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h2 className="text-4xl font-black mb-4">What our clients say</h2>
            <p className="text-gray-400">Startups that grew with the right talent on the team.</p>
          </motion.div>

          <motion.div 
            className="grid md:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={staggerContainer}
          >
            {[
              { 
                name: "Suzanna", 
                role: "Co-founder of Zold Brasil", 
                text: "Talently transformed our hiring process. We found profiles that truly fit our culture and help us grow."
              },
              { 
                name: "Peter Godoi", 
                role: "Co-founder of Let's Vou", 
                text: "Talently provided us very quickly and efficiently with two SDRs that helped us a lot in validating our product ICP."
              },
              { 
                name: "Danilo Mendes", 
                role: "Partner at MartelloEF", 
                text: "Thanks to an excellent professional who came through Talently, I can produce content consistently and in line with my proposal."
              }
            ].map((t, idx) => (
              <motion.div 
                key={idx}
                variants={scaleIn}
                whileHover={{ y: -10 }}
                className="glass p-8 rounded-3xl border border-white/10"
              >
                <div className="text-indigo-400 mb-6 text-5xl font-serif">"</div>
                <p className="text-gray-300 italic mb-8 leading-relaxed">
                  {t.text}
                </p>
                <div className="flex items-center gap-4">
                  <img src={`https://picsum.photos/seed/${idx + 50}/100/100`} className="w-12 h-12 rounded-full" alt={t.name} />
                  <div>
                    <div className="font-bold">{t.name}</div>
                    <div className="text-xs text-gray-500 uppercase font-bold tracking-wider">{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section id="contact-cta" className="py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 to-gray-950 -z-10" />
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={scaleIn}
          className="max-w-5xl mx-auto glass p-12 md:p-20 rounded-[60px] border border-white/10 text-center relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />
          <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">
            Ready to accelerate your startup's growth with the <span className="gradient-text">right talent</span>?
          </h2>
          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
            Schedule a meeting with our consultants and discover how Talently can transform your recruitment process.
          </p>
          <button className="px-12 py-5 rounded-2xl bg-white text-gray-950 font-black text-xl hover:bg-gray-200 transition-all flex items-center justify-center gap-3 mx-auto shadow-2xl shadow-white/10">
            <Calendar className="w-6 h-6" /> Schedule a meeting
          </button>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2 md:col-span-1">
            <Logo className="mb-6" />
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              Connecting startups to the best talent in the market to accelerate their growth.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 rounded-lg glass border border-white/10 hover:border-indigo-500 transition-all">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 rounded-lg glass border border-white/10 hover:border-pink-500 transition-all">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-indigo-400">Services</h4>
            <ul className="space-y-4 text-gray-500 text-sm">
              <li><button onClick={() => scrollTo('headhunting')} className="hover:text-white transition-colors text-left">Headhunter</button></li>
              <li><button onClick={() => scrollTo('headhunting')} className="hover:text-white transition-colors text-left">Assisted Onboarding</button></li>
              <li><button onClick={() => scrollTo('headhunting')} className="hover:text-white transition-colors text-left">Staff Augmentation</button></li>
              <li><button onClick={() => scrollTo('headhunting')} className="hover:text-white transition-colors text-left">Culture Consulting</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-indigo-400">Company</h4>
            <ul className="space-y-4 text-gray-500 text-sm">
              <li><button onClick={() => scrollTo('about')} className="hover:text-white transition-colors text-left">Who We Are</button></li>
              <li><button onClick={() => scrollTo('differentials')} className="hover:text-white transition-colors text-left">Differentials</button></li>
              <li><button onClick={() => scrollTo('plans')} className="hover:text-white transition-colors text-left">Plans</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-indigo-400">Contact</h4>
            <ul className="space-y-4 text-gray-500 text-sm">
              <li className="flex items-center gap-3"><Mail className="w-4 h-4" /> contact@talently.tech</li>
              <li className="flex items-center gap-3"><Phone className="w-4 h-4" /> +44 7917 288150</li>
              <li className="flex items-center gap-3"><MapPin className="w-4 h-4" /> London, UK</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-600 font-medium">
          <p>© 2024 Talently Recruiter Ltd. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
