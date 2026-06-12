import React from 'react';
import { Calendar, User, ArrowLeft, Clock, Presentation, Code, Globe2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export function BlogGlobalITSummit() {
  return (
    <div className="w-full bg-slate-50 min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <Link to="/blog" className="inline-flex items-center gap-2 text-slate-500 hover:text-[#D12B2E] transition-colors font-medium mb-8">
          <ArrowLeft size={18} /> Back to Publications
        </Link>

        <article className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="h-[400px] overflow-hidden relative">
            <img 
              src="/src/assets/images/kaziwai_presenter_banner_1781284280494.jpg" 
              alt="Global IT Summit Expo" 
              className="w-full h-full object-cover" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <span className="bg-yellow-400 text-slate-900 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4 inline-block">
                Events
              </span>
              <h1 className="text-3xl md:text-5xl font-extrabold text-white leading-tight mb-4 shadow-sm">
                Kaziwai LLC at Global IT Summit Expo 2026
              </h1>
              <div className="flex flex-wrap items-center gap-6 text-slate-200 text-sm font-medium">
                <div className="flex items-center gap-2"><Calendar size={16} className="text-yellow-400"/> March 28, 2026</div>
                <div className="flex items-center gap-2"><User size={16} className="text-yellow-400"/> PR Department</div>
                <div className="flex items-center gap-2"><Clock size={16} className="text-yellow-400"/> 3 min read</div>
              </div>
            </div>
          </div>

          <div className="p-8 md:p-12">
            <div className="prose prose-slate prose-lg max-w-none">
              
              <p className="text-xl text-slate-600 font-medium leading-relaxed mb-6 border-l-4 border-[#D12B2E] pl-6 italic">
                We were thrilled to showcase kJobs at the recent Global IT Summit. Our keynote covered the monumental shift from traditional hiring paradigms to algorithmic recruitment, powered by verifiable credentials and AI-driven skill matching.
              </p>
              <p className="text-slate-600 leading-relaxed mb-10">
                Our presenter delivered an engaging session breaking down how AI is reshaping the job market.
              </p>

              <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                <Presentation className="text-yellow-500" /> Keynote Highlights
              </h2>
              
              <p className="mb-6 text-slate-600 leading-relaxed">
                The highlight of our exhibition was a live demonstration of our proprietary algorithm parsing traditional resumes and restructuring them into verifiable, risk-assessed "AI-First" professional profiles. We demonstrated how kJobs evaluates not just past experience, but the *adaptability quotient* of candidates facing AI automation.
              </p>

              <div className="grid md:grid-cols-2 gap-8 mb-10">
                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                  <h3 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
                    <Code size={20} className="text-[#D12B2E]" /> Algorithmic Matching
                  </h3>
                  <p className="text-slate-600 text-sm">
                    Showed how we move beyond simple keyword matching to contextual semantic understanding of a candidate's actual capability to integrate into modern, AI-augmented workflows.
                  </p>
                </div>
                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                  <h3 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
                    <Globe2 size={20} className="text-[#D12B2E]" /> Verifiable Credentials
                  </h3>
                  <p className="text-slate-600 text-sm">
                    Discussed our framework for immutable credential verification, significantly reducing "resume fraud" and increasing employer trust.
                  </p>
                </div>
              </div>

              <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                <Globe2 className="text-yellow-500" /> Looking Ahead
              </h2>
              
              <p className="mb-6 text-slate-600 leading-relaxed">
                The feedback from industry leaders was phenomenal. As companies increasingly automate their internal processes, the need for a hiring platform that understands this specific context becomes paramount. Kaziwai LLC through kJobs is perfectly positioned to capture this shift. We look forward to seeing many of you at our upcoming specialized workshops later this year.
              </p>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
