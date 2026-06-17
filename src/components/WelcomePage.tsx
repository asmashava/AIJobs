import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Menu, X, Star, Smartphone, Download, ShieldCheck, Clock, CreditCard,
  Facebook, Youtube, Instagram, MessageCircle, ChevronDown, CheckCircle,
  Globe, MapPin, Search, UserCheck, Activity, DollarSign, Briefcase, Wrench,
  Truck, Zap, PaintBucket, AlertCircle, Info, Handshake, Linkedin, Sparkles
} from 'lucide-react';
import type { ToastMessage } from '../types';
import { AISettingsModal } from "./AISettingsModal";

export type LegalType = 'privacy' | 'terms';
import { CookiePreferencesModal } from './CookiePreferencesModal';

export type Language = { code: string; dir: 'ltr' | 'rtl' };

const TikTokIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 448 512" fill="currentColor">
    <path d="M448,209.91a210.06,210.06,0,0,1-122.77-39.25V349.38A162.55,162.55,0,1,1,185,188.31V278.2a74.62,74.62,0,1,0,52.23,71.18V0l88,0a121.18,121.18,0,0,0,1.86,22.17h0A122.18,122.18,0,0,0,381,102.39a121.43,121.43,0,0,0,67,20.14Z"/>
  </svg>
);

const XIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} fill="currentColor" viewBox="0 0 24 24">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

const WhatsAppIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
  </svg>
);

import { useAI } from '../context/AIContext';

// Custom Colorful Rocket SVG Component
const ColorfulRocket = ({ size = 24 }: { size?: number }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
    className="shrink-0"
  >
    <g transform="rotate(45 12 12)">
      <path d="M12 22C12 22 14 19 14 17.5C14 16 12 16 12 16C12 16 10 16 10 17.5C10 19 12 22 12 22Z" fill="#FACC15" />
      <path d="M7 16L4 18V13L7 11V16Z" fill="#EF4444" />
      <path d="M17 16L20 18V13L17 11V16Z" fill="#EF4444" />
      <path d="M7 11C7 11 7 17 12 17C17 17 17 11 17 11V7L12 2L7 7V11Z" fill="#94A3B8" />
      <path d="M7 7L12 2L17 7H7Z" fill="#EF4444" />
      <circle cx="12" cy="10" r="1.5" fill="#000000" />
    </g>
  </svg>
);

const LanguageSelector = () => (
   <button className="flex items-center gap-1 text-sm font-bold text-slate-600 hover:text-emerald-700 transition-colors">
     <Globe size={16} /> EN
   </button>
);

export default function WelcomePage() {
  const navigate = useNavigate();
  const location = useLocation();
  const shouldSkip = location.state?.skipSplash;
  
  const [showSplash, setShowSplash] = useState(() => !shouldSkip);
  const [isSpinning, setIsSpinning] = useState(false);
  const [splashCompleted, setSplashCompleted] = useState(() => !!shouldSkip);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
  const [cookieModalOpen, setCookieModalOpen] = useState(false);
  const [isAISettingsOpen, setIsAISettingsOpen] = useState(false);
  const { isAIPopupsEnabled } = useAI();

  const heroCategories = [
    { label: "Administrative", src: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=1000&auto=format&fit=crop" },
    { label: "Software Eng.", src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1000&auto=format&fit=crop" },
    { label: "Manufacturing", src: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1000&auto=format&fit=crop" },
    { label: "Logistics", src: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1000&auto=format&fit=crop" },
    { label: "Copywriting", src: "/src/assets/images/skilled_copywriter_1781287948407.jpg" },
    { label: "Tech Repair", src: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?q=80&w=1000&auto=format&fit=crop" },
    { label: "Legal Aide", src: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=1000&auto=format&fit=crop" },
    { label: "Translation", src: "https://images.unsplash.com/photo-1451226428352-cf66bf8a0317?q=80&w=1000&auto=format&fit=crop" },
    { label: "Marketing", src: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1000&auto=format&fit=crop" },
    { label: "Call Center", src: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1000&auto=format&fit=crop" },
    { label: "Accounting", src: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=1000&auto=format&fit=crop" },
    { label: "Data Entry", src: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?q=80&w=1000&auto=format&fit=crop" }
  ];

  // Used for displaying the location/currency mocked values
  const detectedLocation = "Global";
  const detectedCurrency = "USD";
  const currentLang: Language = { code: 'en', dir: 'ltr' };

  useEffect(() => {
    if (splashCompleted) return;

    // Show splash for 5 seconds
    const timer = setTimeout(() => {
      setIsSpinning(true);
      
      setTimeout(() => {
        setShowSplash(false);
        setSplashCompleted(true);
        navigate('/', { replace: true });
        
        // Trigger toast message right after splash ends
        setTimeout(() => {
          setToasts([
            {
              id: Date.now().toString(),
              type: "info",
              title: "AI Jobs",
              message: "Welcome to AI jobs transformation.",
            },
          ]);
        }, 500);
      }, 1500);

    }, 5000);
    return () => clearTimeout(timer);
  }, [splashCompleted, navigate]);

  useEffect(() => {
    if (showSplash) return;
    
    const sliderInterval = setInterval(() => {
      setCurrentPhotoIndex((prev) => (prev + 1) % heroCategories.length);
    }, 3000);
    
    return () => clearInterval(sliderInterval);
  }, [showSplash, heroCategories.length]);

  const handleStartSplash = () => {
    if (splashCompleted || isSpinning) return;
    setIsSpinning(true);
    setTimeout(() => {
      setShowSplash(false);
      setSplashCompleted(true);
      navigate('/', { replace: true });
      
      setTimeout(() => {
        setToasts([
          {
            id: Date.now().toString(),
            type: "info",
            title: "AI Jobs",
            message: "Welcome to AI jobs transformation.",
          },
        ]);
      }, 500);
    }, 1500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const scrollToSection = (id: string) => {
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };
  
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (showSplash) {
    return (
      <div className="fixed inset-0 bg-slate-50 flex flex-col items-center justify-center z-[200]">
        <div 
          className="w-32 h-32 mb-8 bg-white border-4 border-yellow-400 rounded-full flex shrink-0 items-center justify-center p-4 shadow-xl overflow-hidden"
          style={isSpinning ? { animation: 'spin 500ms linear 3' } : {}}
        >
             <div className="w-full h-full bg-[#1A4D2E] text-[#A0D683] flex items-center justify-center rounded-full">
               <Handshake size="60%" />
             </div>
        </div>
        <h1 className="text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">AI Jobs</h1>
        <p className="text-xl text-emerald-800 font-bold border-2 border-yellow-400 px-8 py-3 rounded-full shadow-sm bg-emerald-50 mb-8">Transform with Kaziwai</p>
        <button 
           onClick={handleStartSplash}
           disabled={isSpinning}
           className="px-8 py-3 bg-red-600 text-white font-bold rounded-full shadow-md border-2 border-yellow-400 hover:bg-red-700 active:scale-95 transition-all text-lg disabled:opacity-50"
        >
          Start
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans" dir={currentLang.dir}>
      <ToastContainer toasts={toasts} onRemove={removeToast} />
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-b border-slate-100 z-50 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-2 cursor-pointer group" onClick={() => { scrollToTop(); navigate('/', { state: { skipSplash: true } }); setShowSplash(false); setSplashCompleted(true); }}>
              <div className="w-10 h-10 bg-white border-2 border-yellow-400 rounded-full flex shrink-0 items-center justify-center p-1 shadow-sm group-hover:scale-105 transition-transform overflow-hidden">
                  <div className="w-full h-full bg-[#1A4D2E] text-[#A0D683] flex items-center justify-center rounded-full">
                      <Handshake size="60%" />
                  </div>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-extrabold text-emerald-900 tracking-tight leading-none group-hover:text-red-600 transition-colors">AIJobs</span>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">BY KAZIWAI</span>
              </div>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-6">
               {/* Location / Currency Context */}
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500 border-r border-slate-200 pr-4">
                 <div className="flex items-center gap-1">
                    <MapPin size={12} className="text-emerald-600" />
                    <span className="truncate max-w-[120px]">{detectedLocation || 'Global'}</span>
                 </div>
                 <div className="bg-slate-100 px-2 py-0.5 rounded text-emerald-800 font-bold border border-yellow-400">
                    {detectedCurrency || 'USD'}
                 </div>
              </div>

              {/* Language Selector */}
              <LanguageSelector />

              <button onClick={() => scrollToSection('how-it-works')} className="text-slate-600 hover:text-red-600 font-medium transition-colors">How it works</button>
              <button onClick={() => scrollToSection('services')} className="text-slate-600 hover:text-red-600 font-medium transition-colors">Categories</button>
              <div className="h-6 w-px bg-slate-200 mx-2"></div>
              <button 
                onClick={() => setIsAISettingsOpen(true)} 
                className={`p-2 rounded-full border-2 transition-colors flex items-center justify-center ${isAIPopupsEnabled ? 'bg-yellow-100 border-yellow-400 text-yellow-600' : 'bg-slate-50 border-slate-200 text-slate-400 hover:bg-slate-100'}`}
                title="AI Settings"
              >
                <Sparkles size={18} />
              </button>
              <button onClick={() => navigate('/login')} className="px-4 py-2 text-slate-900 font-bold hover:bg-red-600 hover:text-white transition-colors border-2 border-yellow-400 rounded-full">Login</button>
              <button onClick={() => navigate('/signup')} className="bg-black text-white px-6 py-2.5 rounded-full font-bold hover:bg-red-600 hover:shadow-lg hover:-translate-y-0.5 transition-all border-2 border-yellow-400">
                Sign Up
              </button>
            </div>

            {/* Mobile Menu Button & Lang */}
            <div className="md:hidden flex items-center gap-2">
              <LanguageSelector />
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-slate-600 p-2 hover:bg-red-600 hover:text-white rounded-lg transition-colors border-2 border-yellow-400">
                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-100 absolute w-full shadow-xl animate-in slide-in-from-top-5 duration-200">
            <div className="px-4 pt-2 pb-6 space-y-2">
              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg mb-4 text-xs font-medium text-slate-600 border border-yellow-400">
                 <span className="flex items-center gap-1"><MapPin size={12} /> {detectedLocation || 'Global'}</span>
                 <span className="font-bold">{detectedCurrency || 'USD'}</span>
              </div>
              <button onClick={() => scrollToSection('how-it-works')} className="block w-full text-left px-4 py-3 text-slate-600 font-medium hover:bg-red-600 hover:text-white rounded-lg border-2 border-yellow-400 mb-2 transition-colors">How it works</button>
              <button onClick={() => scrollToSection('services')} className="block w-full text-left px-4 py-3 text-slate-600 font-medium hover:bg-red-600 hover:text-white rounded-lg border-2 border-yellow-400 transition-colors">Categories</button>
              <div className="pt-4 mt-2 border-t border-slate-100 flex flex-col gap-3">
                <button 
                  onClick={() => setIsAISettingsOpen(true)} 
                  className={`w-full py-3 flex items-center justify-center gap-2 rounded-xl font-bold border-2 transition-colors ${isAIPopupsEnabled ? 'bg-yellow-100 border-yellow-400 text-yellow-600' : 'bg-slate-50 border-slate-200 text-slate-500'}`}
                >
                  <Sparkles size={18} />
                  AI Settings
                </button>
                <button onClick={() => navigate('/login')} className="w-full py-3 border-2 border-yellow-400 rounded-xl font-bold text-slate-700 hover:bg-red-600 hover:text-white transition-colors">Login</button>
                <button onClick={() => navigate('/signup')} className="w-full py-3 bg-black text-white rounded-xl font-bold hover:bg-red-600 border-2 border-yellow-400 shadow-md transition-colors">Sign Up</button>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16 overflow-hidden">
        <div className="flex-1 text-center lg:text-left z-10">
          <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-emerald-50 text-emerald-800 rounded-full text-sm font-bold mb-6 border-2 border-yellow-400 animate-fade-in shadow-sm">
            <ColorfulRocket size={18} />
            Tailored for Future-Proofing Careers
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-slate-900 leading-[1.1] mb-8 tracking-tight">
            Calculate your job's AI replacement risk.
          </h1>
          <p className="text-lg sm:text-xl text-slate-600 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
            Find out how likely your current role will be automated. Get a personalized re-skilling path and discover your new AI-transformed job title with Kaziwai.
          </p>
          
          {/* Translation Hint */}
          <div className="mb-6 flex items-center justify-center lg:justify-start gap-2 text-sm text-slate-400">
             <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center border border-yellow-400"><Globe size={14} /></div>
             <p>Tip: Highlight any text on this page to translate it instantly.</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <button onClick={() => navigate('/profile')} className="px-8 py-4 bg-black text-white text-lg font-bold rounded-full shadow-xl hover:bg-red-600 border-2 border-yellow-400 transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2">
              Start Free Analysis
            </button>
            <button onClick={() => scrollToSection('how-it-works')} className="px-8 py-4 bg-white text-slate-900 border-2 border-yellow-400 text-lg font-bold rounded-full hover:bg-red-600 hover:text-white transition-colors active:scale-95 flex items-center justify-center gap-2">
              Learn More
            </button>
          </div>
          <div className="mt-8 flex items-center justify-center lg:justify-start gap-4 text-sm text-slate-500 font-medium">
             <div className="flex items-center gap-1"><CheckCircle size={16} className="text-emerald-600" /> Accurate Models</div>
             <div className="flex items-center gap-1"><CheckCircle size={16} className="text-emerald-600" /> Premium Insights</div>
             <div className="flex items-center gap-1"><CheckCircle size={16} className="text-emerald-600" /> Secure Payments</div>
          </div>
        </div>
        
        <div className="flex-1 w-full max-w-lg lg:max-w-xl relative">
           {/* Decorative Blobs */}
           <div className="absolute -top-20 -right-20 w-72 h-72 bg-emerald-200 rounded-full blur-3xl opacity-30 animate-pulse"></div>
           <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-blue-200 rounded-full blur-3xl opacity-30 animate-pulse delay-700"></div>
           
           <div className="relative z-10 aspect-square transform hover:scale-[1.02] transition-transform duration-500">
             <img 
               key={currentPhotoIndex}
               src={heroCategories[currentPhotoIndex].src} 
               alt={`Skilled Professional - ${heroCategories[currentPhotoIndex].label}`} 
               className="w-full h-full object-cover rounded-[2.5rem] shadow-2xl border-8 border-white animate-fade-in"
             />
             
             {/* Floating Category Tag */}
             <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full shadow-lg z-20 font-bold text-slate-800 border-2 border-yellow-400 text-sm animate-fade-in">
               {heroCategories[currentPhotoIndex].label}
             </div>
             
             {/* Floating Cards */}
             <div className="absolute top-10 -left-6 bg-white p-4 rounded-2xl shadow-xl z-20 flex items-center gap-3 animate-bounce duration-[3000ms] border-2 border-yellow-400">
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-700">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Status</p>
                  <p className="text-base font-bold text-slate-900">AI Analyzed</p>
                </div>
             </div>

             <div className="absolute bottom-10 -right-6 bg-white p-4 rounded-2xl shadow-xl z-20 flex items-center gap-3 animate-bounce duration-[4000ms] border-2 border-yellow-400">
                <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-600">
                  <Star size={24} className="fill-yellow-400 text-yellow-400" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Accuracy</p>
                  <p className="text-base font-bold text-slate-900">99.8% Perfect</p>
                </div>
             </div>
           </div>
        </div>
      </section>

      {/* HOW IT WORKS Section */}
      <section id="how-it-works" className="py-20 px-4 bg-white relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
             <h2 className="text-3xl font-bold mb-4 text-slate-900">How AIJobs Works</h2>
             <p className="text-slate-600 max-w-2xl mx-auto">We've simplified the process of understanding your career future and getting targeted training.</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 relative">
             {/* Connector Line (Desktop) */}
             <div className="hidden md:block absolute top-8 left-[10%] right-[10%] h-0.5 bg-emerald-100 z-0"></div>

             {/* Step 1 */}
             <div className="relative z-10 bg-white p-6 rounded-2xl hover:shadow-lg transition-shadow border-2 border-transparent hover:border-yellow-400 group">
                <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-6 text-emerald-800 border-2 border-yellow-400 group-hover:bg-red-600 group-hover:text-white transition-colors">
                   <Search size={28} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 text-center mb-2">1. Profile</h3>
                <p className="text-center text-slate-600 text-sm leading-relaxed">
                   Enter what you currently do. Build your job profile with your role, competencies, education, and experience.
                </p>
             </div>

             {/* Step 2 */}
             <div className="relative z-10 bg-white p-6 rounded-2xl hover:shadow-lg transition-shadow border-2 border-transparent hover:border-yellow-400 group">
                <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-6 text-emerald-800 border-2 border-yellow-400 group-hover:bg-red-600 group-hover:text-white transition-colors">
                   <Activity size={28} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 text-center mb-2">2. Analyze</h3>
                <p className="text-center text-slate-600 text-sm leading-relaxed">
                   Calculate the risk of your job being completely replaced or severely disrupted by rapidly advancing AI automation.
                </p>
             </div>

             {/* Step 3 */}
             <div className="relative z-10 bg-white p-6 rounded-2xl hover:shadow-lg transition-shadow border-2 border-transparent hover:border-yellow-400 group">
                <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-6 text-emerald-800 border-2 border-yellow-400 group-hover:bg-red-600 group-hover:text-white transition-colors">
                   <Wrench size={28} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 text-center mb-2">3. Transform</h3>
                <p className="text-center text-slate-600 text-sm leading-relaxed">
                   Unlock a premium, personalized AI job title mapped precisely to fit your current competencies and background.
                </p>
             </div>

             {/* Step 4 */}
             <div className="relative z-10 bg-white p-6 rounded-2xl hover:shadow-lg transition-shadow border-2 border-transparent hover:border-yellow-400 group">
                <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-6 text-emerald-800 border-2 border-yellow-400 group-hover:bg-red-600 group-hover:text-white transition-colors">
                   <DollarSign size={28} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 text-center mb-2">4. Learn</h3>
                <p className="text-center text-slate-600 text-sm leading-relaxed">
                   Get targeted Course & Tool recommendations for Institute of Technology / University. Equip yourself with generative AI expertise securely.
                </p>
             </div>
          </div>
        </div>
      </section>

      {/* POPULAR SERVICES Section */}
      <section id="services" className="py-20 px-4 bg-slate-50">
        <div className="max-w-7xl mx-auto">
           <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
              <div>
                 <h2 className="text-3xl font-bold mb-2 text-slate-900">High-Risk Categories</h2>
                 <p className="text-slate-600">Explore the job roles most requested for AI transformation paths</p>
              </div>
              <button onClick={() => navigate('/profile')} className="text-emerald-700 font-bold hover:underline flex items-center gap-1 hover:text-red-600">
                 Analyze my role <ChevronDown className="-rotate-90" size={16} />
              </button>
           </div>
           
           <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {[
                 { icon: <Briefcase size={20} />, label: "Administrative" },
                 { icon: <Zap size={20} />, label: "Software Eng." },
                 { icon: <Wrench size={20} />, label: "Manufacturing" },
                 { icon: <Truck size={20} />, label: "Logistics" },
                 { icon: <PaintBucket size={20} />, label: "Copywriting" },
                 { icon: <Smartphone size={20} />, label: "Tech Repair" },
                 { icon: <ShieldCheck size={20} />, label: "Legal Aide" },
                 { icon: <Globe size={20} />, label: "Translation" },
                 { icon: <Star size={20} />, label: "Marketing" },
                 { icon: <Activity size={20} />, label: "Call Center" },
                 { icon: <UserCheck size={20} />, label: "Accounting" },
                 { icon: <Clock size={20} />, label: "Data Entry" },
              ].map((service, idx) => (
                 <button 
                    key={idx} 
                    onClick={() => navigate('/profile')}
                    className="bg-white p-4 rounded-xl border-2 border-yellow-400 hover:bg-red-600 hover:text-white hover:shadow-md transition-all flex flex-col items-center gap-3 group"
                 >
                    <div className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center text-slate-500 group-hover:bg-slate-900 group-hover:text-white transition-colors border-2 border-transparent group-hover:border-white">
                       {service.icon}
                    </div>
                    <span className="font-bold text-sm text-slate-700 group-hover:text-white">{service.label}</span>
                 </button>
              ))}
           </div>
        </div>
      </section>

      {/* Value Proposition Ad Message */}
      <section className="bg-white py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-slate-900">Find out why professionals worldwide trust AIJobs</h2>
            <p className="text-xl text-slate-600">Secure your livelihood. Stay relevant and indispensable during the AI revolution.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-10">
            <div className="bg-slate-50 p-10 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-2 border-yellow-400 hover:bg-white">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-700 mb-8 border-2 border-yellow-400">
                <ShieldCheck size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-slate-900">Future Security</h3>
              <p className="text-slate-600 leading-relaxed">
                Know exactly when and how automation will affect your career. Prepare yourself intelligently by building new, irreplaceable AI foundations.
              </p>
            </div>
            
            <div className="bg-slate-50 p-10 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-2 border-yellow-400 hover:bg-white">
              <div className="w-16 h-16 bg-yellow-100 rounded-2xl flex items-center justify-center text-yellow-700 mb-8 border-2 border-yellow-400">
                <CreditCard size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-slate-900">Premium Paths</h3>
              <p className="text-slate-600 leading-relaxed">
                Our custom transformation reports offer exact College & Institute of Technology pathways worth thousands of dollars in career coaching—at a fraction of the cost.
              </p>
            </div>
            
            <div className="bg-slate-50 p-10 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-2 border-yellow-400 hover:bg-white">
              <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-700 mb-8 border-2 border-yellow-400">
                <Clock size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-slate-900">Instant Analysis</h3>
              <p className="text-slate-600 leading-relaxed">
                Real-time processing algorithms parse your background immediately. You get actionable intelligence in seconds, getting you on track instantly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Download App Section */}
      <section className="py-24 px-4 bg-slate-900 text-white overflow-hidden relative isolate">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-600 rounded-full blur-3xl opacity-20 transform translate-x-1/2 -translate-y-1/2"></div>

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-16 relative z-10">
          <div className="flex-1 text-center md:text-left">
             <div className="inline-block px-3 py-1 bg-white/10 rounded-full text-xs font-bold mb-6 backdrop-blur-sm border-2 border-yellow-400">
                Available on Mobile Devices
             </div>
             <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Transform on the go</h2>
             <p className="text-slate-300 text-lg mb-10 max-w-lg mx-auto md:mx-0">
               Download the AIJobs app to track your upskilling progress, access your transformation report, and securely enroll in premium courses directly from your mobile device.
             </p>
             <div className="flex flex-wrap justify-center md:justify-start gap-4">
                <a 
                  href="https://play.google.com/store/apps/details?id=com.kaziwai.aijobs" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-transform hover:scale-105 inline-block"
                >
                  <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Get it on Google Play" className="h-14" />
                </a>
                <a 
                  href="https://apps.apple.com/us/app/aijobs/id000000000" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-transform hover:scale-105 inline-block"
                >
                  <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" alt="Download on the App Store" className="h-14" />
                </a>
             </div>
          </div>
          <div className="flex-1 flex justify-center items-center gap-8">
             <div className="bg-white p-6 rounded-3xl shadow-2xl transform rotate-3 border-2 border-yellow-400">
               <img src="https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=https://kaziwai.com" alt="QR Code" className="w-40 h-40 mix-blend-multiply" />
               <p className="text-center text-slate-900 text-xs font-bold mt-4 uppercase tracking-widest">Scan to Download</p>
             </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4 text-slate-900">See how professionals are adapting</h2>
          <div className="flex justify-center items-center gap-2 mb-12 bg-slate-50 inline-flex px-6 py-2 rounded-full border-2 border-yellow-400">
             <div className="flex text-yellow-400">
               {[1,2,3,4,5].map(i => <Star key={i} size={20} className="fill-current" />)}
             </div>
             <span className="font-bold text-slate-900">4.9/5.0</span>
             <span className="text-slate-400 text-sm border-l border-slate-200 pl-2 ml-2">Based on 15k+ successful transitions</span>
          </div>

          <div className="grid md:grid-cols-3 gap-8 text-left">
            {[
              { text: "Discovered my data analyst role had an 80% risk. The recommended Institute of Technology GenAI course helped me transition to an AI Engineer in months.", name: "Sarah K.", loc: "Nairobi, KE" },
              { text: "The personalized competency mapping saved me so much time. I knew exactly which College certificates to pursue to stay relevant.", name: "David M.", loc: "Lagos, NG" },
              { text: "Payment for the premium transformation path was seamless. Worth every single penny to future-proof myself.", name: "Amanda T.", loc: "Cape Town, ZA" }
            ].map((review, i) => (
              <div key={i} className="border-2 border-yellow-400 p-8 rounded-2xl shadow-sm bg-slate-50 relative group hover:bg-white hover:shadow-lg transition-all">
                <div className="absolute top-6 right-8 text-6xl text-slate-200 font-serif leading-none group-hover:text-emerald-100">"</div>
                <p className="italic text-slate-600 mb-6 relative z-10 text-lg">{review.text}</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center font-bold text-slate-500 text-xs border border-yellow-400">
                     {review.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold text-slate-900">{review.name}</div>
                    <div className="text-xs text-slate-400 font-medium">{review.loc}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p className="text-xs text-slate-400 mt-12 max-w-2xl mx-auto leading-relaxed border-t border-slate-100 pt-6">
            The customer reviews displayed on this page are collected from independent review platforms and reflect individual experiences with our AI transformation reports. These reviews are provided for informational purposes only.
          </p>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 px-4 bg-slate-50 border-t border-slate-200">
         <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12 text-slate-900">Frequently Asked Questions</h2>
            <div className="space-y-4">
               {[
                 { q: "Is the risk analysis really free?", a: "Yes, our core engine will calculate your AI automation risk profile and timeline completely free of charge." },
                 { q: "How do I pay for the premium transformation path?", a: "We proudly support trusted online payment gateways for international payments (USD) and local platforms (ZAR) across South Africa and the SADC region." },
                 { q: "How is my data analyzed?", a: "We process your job title, competencies, and experience through cutting-edge Generative AI models updated with global market insights." },
                 { q: "Can I do the recommended courses immediately?", a: "Absolutely. Our reports map direct links to recognized providers like University and Institute of Technology so you can enroll the same day." }
               ].map((item, i) => (
                 <div key={i} className="bg-white rounded-xl border-2 border-yellow-400 overflow-hidden">
                    <button 
                      onClick={() => toggleFaq(i)}
                      className="w-full px-6 py-4 text-left font-bold text-slate-800 flex justify-between items-center hover:bg-red-600 hover:text-white transition-colors"
                    >
                      {item.q}
                      <ChevronDown size={20} className={`text-slate-400 transition-transform ${openFaq === i ? 'rotate-180 text-white' : ''}`} />
                    </button>
                    {openFaq === i && (
                      <div className="px-6 pb-6 text-slate-600 leading-relaxed animate-fade-in border-t border-slate-100 pt-4">
                        {item.a}
                      </div>
                    )}
                 </div>
               ))}
            </div>
         </div>
      </section>

      {/* Payment Methods */}
      <section className="py-16 px-4 bg-white border-t border-slate-100">
         <div className="max-w-7xl mx-auto text-center">
            <h2 className="text-xl font-bold mb-8 text-slate-900">Trusted Payment Gateways</h2>
            <div className="flex flex-wrap justify-center gap-8 md:gap-12 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
               <div className="flex flex-col items-center gap-2 group">
                 <Globe size={32} className="text-blue-500 mb-1" />
                 <span className="text-xs font-bold">International (USD)</span>
               </div>
               <div className="flex flex-col items-center gap-2 group">
                 <Smartphone size={32} className="text-emerald-600 mb-1" />
                 <span className="text-xs font-bold">Local Gateway (ZAR)</span>
               </div>
               <div className="flex flex-col items-center gap-2 group">
                 <CreditCard size={32} className="text-blue-600 mb-1" />
                 <span className="text-xs font-bold">Credit/Debit Card</span>
               </div>
               <div className="flex flex-col items-center gap-2 group">
                 <Download size={32} className="text-slate-600 mb-1" />
                 <span className="text-xs font-bold">Bank Deposit</span>
               </div>
            </div>
         </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 pt-20 pb-10 px-4 border-t border-slate-800">
         <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">
            <div>
               <h4 className="text-white font-bold mb-6 text-lg">Company</h4>
               <ul className="space-y-3 text-sm font-medium">
                 <li><button onClick={() => navigate('/about')} className="hover:text-red-500 transition-colors">About AIJobs</button></li>
                 <li><button onClick={() => navigate('/profile')} className="hover:text-red-500 transition-colors">Kaziwai Technology</button></li>
                 <li><button onClick={() => navigate('/partners')} className="hover:text-red-500 transition-colors">Partners</button></li>
               </ul>
            </div>
            <div>
               <h4 className="text-white font-bold mb-6 text-lg">Support</h4>
               <ul className="space-y-3 text-sm font-medium">
                 <li><button onClick={() => navigate('/help')} className="hover:text-red-500 transition-colors">Help Center</button></li>
                 <li><button onClick={() => navigate('/methodologies')} className="hover:text-red-500 transition-colors">Risk Methodologies</button></li>
                 <li><button onClick={() => navigate('/profile')} className="hover:text-red-500 transition-colors">Security</button></li>
               </ul>
            </div>
            <div>
               <h4 className="text-white font-bold mb-6 text-lg">Resources</h4>
               <ul className="space-y-3 text-sm font-medium">
                 <li><button onClick={() => navigate('/blog')} className="hover:text-red-500 transition-colors">Future Work Blog</button></li>
                 <li><button onClick={() => navigate('/profile')} className="hover:text-red-500 transition-colors">AI Skill Tracker</button></li>
               </ul>
            </div>
            <div>
               <h4 className="text-white font-bold mb-6 text-lg">Connect</h4>
               <div className="flex flex-wrap gap-2 sm:gap-4 justify-center md:justify-start">
                 {[
                    { href: "https://www.tiktok.com/@kaziwaitv", Icon: TikTokIcon, label: "TikTok" },
                    { href: "https://www.facebook.com/ab.mashava", Icon: Facebook, label: "Facebook" },
                    { href: "https://x.com/kaziwai", Icon: XIcon, label: "X" },
                    { href: "https://www.instagram.com/kaziwaitv/", Icon: Instagram, label: "Instagram" },
                    { href: "https://www.youtube.com/@Kaziwai", Icon: Youtube, label: "YouTube" },
                    { href: "https://api.whatsapp.com/#Kaziwai", Icon: WhatsAppIcon, label: "WhatsApp" },
                    { href: "https://www.linkedin.com/in/sokonzapi-mashava-1069341b2/", Icon: Linkedin, label: "LinkedIn" },
                 ].map((social, idx) => (
                   <a 
                     key={idx}
                     href={social.href}
                     target="_blank"
                     rel="noopener noreferrer"
                     aria-label={social.label}
                     className="w-8 h-8 sm:w-10 sm:h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-red-600 hover:text-white transition-all border-2 border-yellow-400 group"
                   >
                     <social.Icon size={20} />
                   </a>
                 ))}
               </div>
            </div>
         </div>
         <div className="max-w-7xl mx-auto pt-8 border-t border-slate-800 text-center flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
            <div>
                © 2026 Kaziwai LLC. AIJobs. All rights reserved.<br />
                <span className="text-[10px] text-slate-600">Developed by kaziwai.com</span>
            </div>
            <div className="flex flex-wrap justify-center md:justify-end gap-x-6 gap-y-2">
               <button onClick={() => navigate('/privacy')} className="hover:text-slate-300">Privacy Policy</button>
               <button onClick={() => navigate('/terms')} className="hover:text-slate-300">Terms of Service</button>
               <button onClick={() => setCookieModalOpen(true)} className="hover:text-slate-300">Cookie Preferences</button>
            </div>
         </div>
      </footer>
      <CookiePreferencesModal 
        isOpen={cookieModalOpen} 
        onClose={() => setCookieModalOpen(false)} 
      />
      <AISettingsModal 
        isOpen={isAISettingsOpen}
        onClose={() => setIsAISettingsOpen(false)}
      />
    </div>
  );
}

// Toast components integration
interface ToastProps {
  toasts: ToastMessage[];
  onRemove: (id: string) => void;
}

const ToastContainer: React.FC<ToastProps> = ({ toasts, onRemove }) => {
  return (
    <div className="fixed top-24 right-4 z-[100] flex flex-col gap-3 pointer-events-none">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onRemove={onRemove} />
      ))}
    </div>
  );
};

const ToastItem: React.FC<{ toast: ToastMessage; onRemove: (id: string) => void }> = ({ toast, onRemove }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onRemove(toast.id);
    }, 5000);
    return () => clearTimeout(timer);
  }, [toast.id, onRemove]);

  const bgColors = {
    success: 'bg-white border-emerald-500',
    error: 'bg-white border-red-500',
    info: 'bg-white border-blue-500'
  };

  const icons = {
    success: <CheckCircle className="text-emerald-500" size={20} />,
    error: <AlertCircle className="text-red-500" size={20} />,
    info: <Info className="text-blue-500" size={20} />
  };

  return (
    <div className={`pointer-events-auto w-80 p-4 rounded-xl shadow-lg border-l-4 flex gap-3 transform transition-all animate-in slide-in-from-right duration-300 ${bgColors[toast.type]}`}>
      <div className="shrink-0 pt-0.5">
        {icons[toast.type]}
      </div>
      <div className="flex-1">
        <h4 className="text-sm font-bold text-slate-900">{toast.title}</h4>
        <p className="text-xs text-slate-600 mt-1">{toast.message}</p>
      </div>
      <button onClick={() => onRemove(toast.id)} className="shrink-0 text-slate-400 hover:text-slate-600 self-start">
        <X size={16} />
      </button>
    </div>
  );
};
