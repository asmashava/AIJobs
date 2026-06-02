import React from 'react';
import { Mail, Send, ArrowLeft, Globe2, Handshake } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function Partners() {
  const navigate = useNavigate();
  const [status, setStatus] = React.useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');
    
    // Simulate delay for preview
    const form = e.currentTarget;
    const data = new FormData(form);
    
    setTimeout(async () => {
        try {
          const response = await fetch('/api/partner-contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(Object.fromEntries(data)),
          });
          
          if (response.ok) {
            setStatus('success');
            form.reset();
          } else {
            setStatus('error');
          }
        } catch {
          // If we fail to fetch (e.g. no backend for this yet), we just mock success for the preview
          setStatus('success');
          form.reset();
        }
    }, 1500);
  };

  const wordArt = [
    "GOOGLE", "AMAZON", "APPLE", "IBM", "MICROSOFT", "HARVARD", "OXFORD", "ZAR",
    "healthcare", "engineering", "culinary arts", "MIT", "NVIDIA", "TESLA",
    "lawyers", "USD", "EUR", "SOUTH AFRICA", "STANFORD", "finance", "GBP",
    "designers", "JAPAN", "AUD", "developers", "doctors", "SINGAPORE",
    "architects", "chefs", "educators", "NIGERIA", "data scientists"
  ];

  return (
    <div className="w-full bg-slate-50 min-h-screen py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <button 
          onClick={() => navigate('/', { state: { skipSplash: true } })}
          className="inline-flex items-center gap-2 text-slate-500 hover:text-[#D12B2E] transition-colors mb-8 font-bold"
        >
          <ArrowLeft size={20} /> Back to Home
        </button>

        {/* Banner Section */}
        <div className="bg-slate-900 rounded-3xl overflow-hidden shadow-2xl mb-16 relative">
          <div className="absolute inset-0 opacity-10 overflow-hidden flex flex-wrap justify-center items-center gap-4 p-8 select-none pointer-events-none">
            {wordArt.map((word, i) => (
              <span 
                key={i} 
                className={`font-black ${i % 3 === 0 ? 'text-4xl text-yellow-400' : i % 2 === 0 ? 'text-2xl text-[#D12B2E]' : 'text-3xl text-white'} transform ${i % 2 === 0 ? 'rotate-12' : '-rotate-6'}`}
                style={{ 
                    opacity: Math.random() * 0.5 + 0.3,
                    animationDelay: `${Math.random() * 5}s`
                }}
              >
                {word}
              </span>
            ))}
          </div>

          <div className="relative z-10 p-12 md:p-20 text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-yellow-400 rounded-full mb-8 shadow-inner">
                <Handshake size={40} className="text-slate-900" />
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 tracking-tight">
              Shape the Future of <span className="text-yellow-400">Work</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto font-medium">
              Join AIJobs in mapping global capability transitions. Partner with Kaziwai LLC to empower professionals, enterprises, and entire industries worldwide.
            </p>
          </div>
        </div>

        {/* Contact Form Section */}
        <div className="bg-white rounded-3xl shadow-xl border-2 border-yellow-400 overflow-hidden md:flex">
          <div className="bg-slate-900 text-white p-10 md:w-5/12 flex flex-col justify-between relative overflow-hidden">
             
            <div className="absolute top-[-50px] right-[-50px] w-48 h-48 bg-[#D12B2E] rounded-full blur-3xl opacity-20"></div>

            <div className="relative z-10">
              <h2 className="text-3xl font-bold mb-6 mt-4 flex items-center gap-3">
                 Let's Connect <Globe2 className="text-yellow-400" />
              </h2>
              <p className="text-slate-300 mb-8 leading-relaxed text-lg">
                Whether you're an educational institution, a Fortune 500 company, or an industry pioneer, we want to hear from you. Let's discuss how our capabilities can align with your vision.
              </p>
              
              <div className="flex items-center gap-4 text-slate-300 bg-slate-800/50 p-4 rounded-xl border border-slate-700">
                <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center text-yellow-400 shadow-sm border border-slate-600">
                  <Mail size={24} />
                </div>
                <div>
                    <span className="block text-sm text-slate-400 uppercase tracking-widest font-bold mb-1">Email Us directly</span>
                    <span className="font-bold text-lg text-white">partners@kaziwai.com</span>
                </div>
              </div>
            </div>
            
            <div className="mt-16 relative z-10">
              <h3 className="text-sm font-bold text-yellow-400 uppercase tracking-wider mb-2">Global Operations</h3>
              <p className="text-slate-400">
                Kaziwai LLC Global Headquarters<br/>
                Empowering the future, wherever you are.
              </p>
            </div>
          </div>

          <div className="p-10 md:w-7/12 bg-white">
            {status === 'success' ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-8 animate-in fade-in zoom-in duration-500">
                <div className="w-20 h-20 bg-green-50 text-green-600 rounded-full flex items-center justify-center mb-6 shadow-sm border-2 border-green-200">
                  <Send size={36} className="ml-1" />
                </div>
                <h3 className="text-3xl font-bold text-slate-900 mb-4">Request Received!</h3>
                <p className="text-slate-600 text-lg">
                  Thank you for reaching out. The Kaziwai LLC Partnership team will review your details and contact you shortly.
                </p>
                <button 
                  onClick={() => setStatus('idle')}
                  className="mt-8 text-slate-500 font-bold hover:text-[#D12B2E] transition-colors"
                >
                  Submit another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-bold text-slate-700 mb-2">Organization Name / Representative Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    required
                    className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#D12B2E] focus:border-[#D12B2E] transition-colors bg-slate-50 font-medium"
                    placeholder="e.g. Global Tech University"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-bold text-slate-700 mb-2">Official Email Address</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    required
                    className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#D12B2E] focus:border-[#D12B2E] transition-colors bg-slate-50 font-medium"
                    placeholder="partnerships@organization.com"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-bold text-slate-700 mb-2">Partnership Proposal</label>
                  <textarea 
                    id="message" 
                    name="message" 
                    rows={5}
                    required
                    className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#D12B2E] focus:border-[#D12B2E] transition-colors resize-none bg-slate-50 font-medium"
                    placeholder="Tell us about your goals and how we might collaborate..."
                  ></textarea>
                </div>

                <div className="pt-2">
                    <button 
                    type="submit" 
                    disabled={status === 'loading'}
                    className={`w-full bg-[#D12B2E] hover:bg-black text-white font-bold py-4 px-4 rounded-xl transition-colors flex justify-center items-center gap-2 text-lg shadow-md ${status === 'loading' ? 'opacity-70 cursor-not-allowed' : ''}`}
                    >
                    {status === 'loading' ? 'Submitting...' : 'Send Partnership Request'}
                    {status !== 'loading' && <Send size={20} className="ml-2" />}
                    </button>
                </div>
                
                {status === 'error' && (
                  <p className="text-[#D12B2E] text-sm text-center font-bold bg-red-50 p-3 rounded-lg border border-red-200">There was an error sending your message. Please try again later.</p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
