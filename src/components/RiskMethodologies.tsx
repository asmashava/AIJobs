import React from 'react';
import { Target, Activity, Shield, Database, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function RiskMethodologies() {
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
          <h1 className="text-4xl md:text-5xl font-extrabold text-[#D12B2E] mb-4">Risk Methodologies</h1>
          <div className="h-1 w-20 bg-yellow-400 mx-auto rounded-full mb-6 relative"></div>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto font-medium">
            Understanding how Kaziwai LLC assesses AI automation risk and calculates your career transition path.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl border-2 border-yellow-400 p-8 md:p-12 mb-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-slate-100 rounded-full blur-3xl opacity-50 transform translate-x-1/2 -translate-y-1/2"></div>
          
          <div className="relative z-10 space-y-12">
            <section>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-800 border border-yellow-400">
                  <Target size={24} />
                </div>
                <h2 className="text-2xl font-bold text-slate-900">1. Competency Mapping</h2>
              </div>
              <p className="text-slate-600 leading-relaxed text-lg pl-16">
                Our core engine breaks down your job profile into granular competencies and daily tasks. We then analyze each task against current capabilities of Large Language Models (LLMs), Generative AI tools, and specialized automation software to determine exact exposure percentages.
              </p>
            </section>

            <section>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-800 border border-yellow-400">
                  <Activity size={24} />
                </div>
                <h2 className="text-2xl font-bold text-slate-900">2. Automation Probability Scoring</h2>
              </div>
              <p className="text-slate-600 leading-relaxed text-lg pl-16">
                We utilize a dynamic scoring model that evaluates the routine vs. creative aspects of your role. Highly repetitive, data-processing tasks receive higher automation probability scores, while tasks requiring complex human empathy, physical world interaction, or unstructured problem-solving receive lower scores.
              </p>
            </section>

            <section>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-800 border border-yellow-400">
                  <Database size={24} />
                </div>
                <h2 className="text-2xl font-bold text-slate-900">3. Market Trend Analysis</h2>
              </div>
              <p className="text-slate-600 leading-relaxed text-lg pl-16">
                Risk is not calculated in a vacuum. We continuously ingest global market insights, job posting trends, and automation investment reports from leading industry analysts. This allows us to predict the likely timeline of AI adoption within your specific industry and region.
              </p>
            </section>

            <section>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-800 border border-yellow-400">
                  <Shield size={24} />
                </div>
                <h2 className="text-2xl font-bold text-slate-900">4. Transition Recommendations</h2>
              </div>
              <p className="text-slate-600 leading-relaxed text-lg pl-16">
                Based on your risk profile, the engine algorithmically computes the optimal transition paths. We identify adjacent roles that share your foundational skills but are augmented (rather than replaced) by AI. We then map direct Upskilling pathways to recognized providers to bridge the gap.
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
