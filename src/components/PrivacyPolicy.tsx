import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export const PrivacyPolicy = () => {
  const navigate = useNavigate();

  return (
    <div className="w-full max-w-3xl mx-auto my-12 px-4">
      <button 
        onClick={() => navigate('/', { state: { skipSplash: true } })}
        className="inline-flex items-center gap-2 text-slate-500 hover:text-[#D12B2E] transition-colors mb-8 font-bold"
      >
        <ArrowLeft size={20} /> Back to Home
      </button>

      <div className="bg-white border-2 border-slate-200 shadow-xl rounded-2xl overflow-hidden">
        <div className="text-center p-8 border-b border-slate-100">
          <h2 className="text-3xl font-extrabold text-[#D12B2E]">Privacy Policy</h2>
          <p className="text-slate-500 mt-2 text-sm">Last updated: {new Date().toLocaleDateString()}</p>
        </div>
        <div className="p-8 space-y-6 text-slate-700 leading-relaxed text-sm">
          <section>
            <h3 className="font-bold text-lg mb-2 text-slate-900 border-b pb-2">1. Information Collection & PII</h3>
            <p>We collect information you provide directly to us, such as your professional details, email address, password, and transaction records handled through our AIJobs services. We handle all Personally Identifiable Information (PII) with the utmost care, in adherence with global data minimization, access control, and encryption standards to prevent unauthorized disclosure, modification, or access.</p>
          </section>
          
          <section>
            <h3 className="font-bold text-lg mb-2 text-slate-900 border-b pb-2">2. Data Usage & GDPR Compliance</h3>
            <p>The information collected is strictly used to provide, maintain, and improve the AIJobs services. In accordance with the General Data Protection Regulation (GDPR), users within applicable jurisdictions possess the right to access, rectify, or erase their personal data (the "Right to be Forgotten"), and have the right to data portability and to restrict or object to certain processing activities.</p>
          </section>
          
          <section>
            <h3 className="font-bold text-lg mb-2 text-slate-900 border-b pb-2">3. Payment Security & PCI DSS</h3>
            <p>While conducting transactions, AIJobs adheres to the Payment Card Industry Data Security Standard (PCI DSS). We do not store full raw magnetic stripe, card validation code, or PIN block data. Payment data is securely transmitted, tokenized, and processed by compliant third-party payment gateways.</p>
          </section>

          <section>
            <h3 className="font-bold text-lg mb-2 text-slate-900 border-b pb-2">4. Data Security, NIST & FIPS Regulatory Alignment</h3>
            <p>Our security architecture is guided by the National Institute of Standards and Technology (NIST) Cybersecurity Framework. We utilize robust encryption protocols that are aligned with Federal Information Processing Standards (FIPS), including AES-256 for data at rest and TLS 1.2+ for data in transit, ensuring comprehensive cryptographic protection for your career data.</p>
          </section>
          
          <div className="flex justify-end pt-8">
            <button onClick={() => navigate(-1)} className="px-6 py-2.5 rounded-lg font-bold bg-[#D12B2E] hover:bg-black text-white transition-colors duration-300">
              Accept & Continue
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
