import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export const TermsOfService = () => {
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
          <h2 className="text-3xl font-extrabold text-[#D12B2E]">Terms & Conditions</h2>
          <p className="text-slate-500 mt-2 text-sm">Last updated: {new Date().toLocaleDateString()}</p>
        </div>
        <div className="p-8 space-y-6 text-slate-700 leading-relaxed text-sm">
          <section className="space-y-4">
            <h3 className="font-bold text-lg mb-2 text-slate-900 border-b pb-2">Your Use of This Website is Governed By These Terms & Conditions</h3>
            <p className="uppercase text-xs font-bold text-slate-500">LAST UPDATED: April 25, 2026</p>
            <p>Welcome to kaziwai.com. These Terms & Conditions apply to the Kaziwai website located at www.kaziwai.com and all other sites, mobile sites, services, applications, platforms and tools where these Terms & Conditions appear or are linked (collectively, the "Site"). As used in these Terms & Conditions, "Kaziwai", "us" or "we" refers to Kaziwai LLC and its subsidiaries and affiliates.</p>
            <p className="font-medium bg-slate-50 p-4 rounded-lg border border-slate-100 text-slate-800">Please read the following Terms & Conditions carefully as they affect your legal rights. These Terms & Conditions include a <strong>“Dispute Resolution”</strong> section that contains an arbitration agreement, class action waiver, and jury trial waiver. As set forth below, the arbitration agreement requires that most disputes and claims that arise between us be resolved in individual arbitration instead of in court. In arbitration there is less discovery and appellate review than in court.</p>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
            <section>
              <h3 className="font-bold text-lg mb-3 text-slate-900 border-b pb-2">Introduction</h3>
              <ul className="space-y-2 list-disc list-inside marker:text-[#D12B2E]/50">
                <li><a href="#introduction" className="text-blue-600 hover:underline">Introduction</a></li>
                <li><a href="#content" className="text-blue-600 hover:underline">Content</a></li>
                <li><a href="#license" className="text-blue-600 hover:underline">License & Access</a></li>
                <li><a href="#agentic-commerce" className="text-blue-600 hover:underline">Agentic Commerce and Delegated Access</a></li>
                <li><a href="#unlawful-uses" className="text-blue-600 hover:underline">Unlawful or Prohibited Uses</a></li>
              </ul>
            </section>
            
            <section>
              <h3 className="font-bold text-lg mb-3 text-slate-900 border-b pb-2">Your Account</h3>
              <ul className="space-y-2 list-disc list-inside marker:text-[#D12B2E]/50">
                <li><a href="#your-account" className="text-blue-600 hover:underline">Your Account</a></li>
                <li><a href="#modification" className="text-blue-600 hover:underline">Modification & Termination</a></li>
                <li><a href="#user-reviews" className="text-blue-600 hover:underline">User Reviews, Comments & Submissions</a></li>
              </ul>
            </section>

            <section>
              <h3 className="font-bold text-lg mb-3 text-slate-900 border-b pb-2">Kaziwai Services/Programs</h3>
              <ul className="space-y-2 list-disc list-inside marker:text-[#D12B2E]/50">
                <li><a href="#kaziwai-circle" className="text-blue-600 hover:underline">Kaziwai Circle™ Loyalty Program</a></li>
                <li><a href="#e-sign" className="text-blue-600 hover:underline">E-Sign Terms</a></li>
              </ul>
            </section>

            <section>
              <h3 className="font-bold text-lg mb-3 text-slate-900 border-b pb-2">Transactions</h3>
              <ul className="space-y-2 list-disc list-inside marker:text-[#D12B2E]/50">
                <li><a href="#user-transactions" className="text-blue-600 hover:underline">User Transactions</a></li>
                <li><a href="#returns" className="text-blue-600 hover:underline">Returns</a></li>
              </ul>
            </section>
          </div>

          <section className="pt-4">
            <h3 className="font-bold text-lg mb-3 text-slate-900 border-b pb-2">Miscellaneous</h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 list-disc list-inside marker:text-[#D12B2E]/50">
              <li><a href="#mobile-app-users" className="text-blue-600 hover:underline">Mobile Application Users</a></li>
              <li><a href="#links" className="text-blue-600 hover:underline">Links to Third-Parties' Websites</a></li>
              <li><a href="#risk" className="text-blue-600 hover:underline">Risk of Loss</a></li>
              <li><a href="#disclaimers" className="text-blue-600 hover:underline">Disclaimers of Warranties</a></li>
              <li><a href="#limitation" className="text-blue-600 hover:underline">Limitation of Liability</a></li>
              <li><a href="#indemnification" className="text-blue-600 hover:underline">Indemnification & Defense</a></li>
              <li><a href="#california" className="text-blue-600 hover:underline">Notice for California Residents</a></li>
              <li><a href="#dispute" className="text-blue-600 hover:underline">Dispute Resolution</a></li>
              <li><a href="#choice-law" className="text-blue-600 hover:underline">Choice of Law & Forum Selection</a></li>
              <li><a href="#contact" className="text-blue-600 hover:underline">Contact Us</a></li>
            </ul>
          </section>

          <hr className="my-8 border-slate-200" />
          
          <div className="space-y-8">
            <div id="introduction">
              <h4 className="font-bold text-lg text-slate-800">Introduction</h4>
              <p>Welcome to Kaziwai! This section outlines the basic agreements for your use of the platform and the overall ecosystem.</p>
            </div>
            
            <div id="content">
              <h4 className="font-bold text-lg text-slate-800">Content</h4>
              <p>Content found on the AIJobs platform, including text, graphics, logos, images, and software, is the property of Kaziwai or its licensors and is protected by intellectual property laws.</p>
            </div>

            <div id="license">
              <h4 className="font-bold text-lg text-slate-800">License & Access</h4>
              <p>We grant you a limited, conditionally revocable, non-exclusive license to access and make personal, non-commercial use of the Kaziwai services.</p>
            </div>

            <div id="agentic-commerce">
              <h4 className="font-bold text-lg text-slate-800">Agentic Commerce and Delegated Access</h4>
              <p>You may authorize AI agents and other third-party integrations to transact on your behalf. You remain fully liable for any purchases or actions undertaken by your delegated agents.</p>
            </div>

            <div id="unlawful-uses">
              <h4 className="font-bold text-lg text-slate-800">Unlawful or Prohibited Uses</h4>
              <p>You must not use the site for any unlawful purpose, to solicit others to perform unlawful acts, or to violate any international, federal, provincial, or state regulations, rules, or local ordinances.</p>
            </div>

            <div id="your-account">
              <h4 className="font-bold text-lg text-slate-800">Your Account</h4>
              <p>If you create an account on AIJobs, you are responsible for maintaining the confidentiality of your account information and password, and for restricting access to your computer.</p>
            </div>

            <div id="modification">
              <h4 className="font-bold text-lg text-slate-800">Modification & Termination</h4>
              <p>We reserve the right to modify these terms at any time or terminate your account and access to the services if you violate our guidelines or act contrary to the scope of these terms.</p>
            </div>

            <div id="user-reviews">
              <h4 className="font-bold text-lg text-slate-800">User Reviews, Comments & Submissions</h4>
              <p>Any content you submit will be treated as non-confidential and non-proprietary. We have the right to use, copy, distribute, and disclose to third parties any such material.</p>
            </div>

            <div id="disclaimers">
              <h4 className="font-bold text-lg text-slate-800">Disclaimers of Warranties</h4>
              <p>The Site and its services are provided on an "as is" and "as available" basis without any warranties of any kind, whether express, implied, or statutory.</p>
            </div>

            <div id="limitation">
              <h4 className="font-bold text-lg text-slate-800">Limitation of Liability</h4>
              <p>In no event shall Kaziwai be liable for any indirect, incidental, special, consequential, or punitive damages arising out of or related to your use of the website or the services.</p>
            </div>

            <div id="dispute">
              <h4 className="font-bold text-lg text-slate-800">Dispute Resolution (Including Arbitration Agreement, Class Action Waiver & Jury Trial Waiver)</h4>
              <p>Disputes shall be settled through binding individual arbitration instead of in a court of law. Class actions and jury trials are explicitly waived by users participating on this platform.</p>
            </div>

            <div id="misc">
              <h4 className="font-bold text-lg text-slate-800">Miscellaneous</h4>
              <p>If any part of these Terms is deemed unlawful, void, or unenforceable, that part will be deemed severable and will not affect the validity of the remaining provisions.</p>
            </div>

            <div id="contact">
              <h4 className="font-bold text-lg text-slate-800">Contact Us</h4>
              <p>If you have any questions or concerns regarding these Terms of Use, please reach out to our legal department via our designated support channels.</p>
            </div>
          </div>
          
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
