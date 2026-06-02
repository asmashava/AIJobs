import React from 'react';
import { Target, Lightbulb, Users, Globe, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function AboutAIJobs() {
  const navigate = useNavigate();
  return (
    <div className="w-full bg-slate-50 min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <button 
          onClick={() => navigate('/', { state: { skipSplash: true } })}
          className="inline-flex items-center gap-2 text-slate-500 hover:text-[#D12B2E] transition-colors mb-8 font-bold"
        >
          <ArrowLeft size={20} /> Back to Home
        </button>

        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-[#D12B2E] mb-4">About AIJobs</h1>
          <div className="h-1 w-20 bg-yellow-400 mx-auto rounded-full mb-6 relative"></div>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto font-medium">
            Empowering professionals to navigate the AI revolution with confidence, foresight, and strategic upskilling.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl border-2 border-yellow-400 p-8 md:p-12 mb-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-slate-100 rounded-full blur-3xl opacity-50 transform translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-yellow-50 rounded-full blur-3xl opacity-50 transform -translate-x-1/2 translate-y-1/2"></div>
          
          <div className="relative z-10 space-y-12">
            <section>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-800 border border-yellow-400">
                  <Target size={24} />
                </div>
                <h2 className="text-2xl font-bold text-slate-900">Our Mission</h2>
              </div>
              <p className="text-slate-600 leading-relaxed text-lg pl-16">
                AIJobs was founded with a singular, vital purpose: to help individuals and enterprises understand their exposure to automation and proactively build resilience. We leverage advanced Generative AI to map the future of work and provide actionable, verifiable transition pathways.
              </p>
            </section>

            <section>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-800 border border-yellow-400">
                  <Lightbulb size={24} />
                </div>
                <h2 className="text-2xl font-bold text-slate-900">What We Do</h2>
              </div>
              <p className="text-slate-600 leading-relaxed text-lg pl-16">
                We believe that AI shouldn't be feared—it should be mastered. By analyzing job competencies against the accelerating capabilities of AI models, we deliver personalized competency maps, risk timelines, and upskilling strategies designed to keep our users at the forefront of their industries.
              </p>
            </section>

            <section>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-800 border border-yellow-400">
                  <Globe size={24} />
                </div>
                <h2 className="text-2xl font-bold text-slate-900">Global Reach, Local Impact</h2>
              </div>
              <p className="text-slate-600 leading-relaxed text-lg pl-16">
                Operating internationally with a deep footprint across the SADC region and worldwide, our systems integrate global market intelligence. From international payment gateways like PayPal to local platforms like iKhoKha, our goal is to deliver accessible insights across all markets.
              </p>
            </section>

            <section>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-800 border border-yellow-400">
                  <Users size={24} />
                </div>
                <h2 className="text-2xl font-bold text-slate-900">Built by Kaziwai LLC</h2>
              </div>
              <p className="text-slate-600 leading-relaxed text-lg pl-16">
                AIJobs is powered by the rigorous engineering and market intelligence of Kaziwai LLC. We combine engineering excellence, data science, and a deep understanding of organizational psychology to build tools that truly impact careers.
              </p>
            </section>
          </div>
        </div>
        
        <div className="text-center">
            <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Powered by Kaziwai LLC Engine</p>
        </div>

      </div>
    </div>
  );
}
