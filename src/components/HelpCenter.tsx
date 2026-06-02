import React, { useEffect, useState } from 'react';
import { BookOpen, Server, Shield, Database, Code, Users, ArrowLeft, Lock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function HelpCenter() {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("userToken");
    if (token) {
      setIsAuthenticated(true);
    }
    setIsLoading(false);
  }, []);

  if (isLoading) {
    return <div className="min-h-screen bg-slate-50 flex items-center justify-center">Loading...</div>;
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-50 py-16 px-4 flex flex-col items-center justify-center text-center">
        <div className="w-24 h-24 bg-red-50 rounded-full flex items-center justify-center border-2 border-red-200 mb-6">
          <Lock size={40} className="text-[#D12B2E]" />
        </div>
        <h1 className="text-3xl font-black text-slate-800 mb-4">Access Restricted</h1>
        <p className="text-slate-600 font-medium max-w-md mx-auto mb-8">
          The Help Center is a premium resource containing detailed transition methodologies, API endpoints, and guides. Please sign in or create an account to access this content.
        </p>
        <div className="flex gap-4">
          <button 
            onClick={() => navigate('/login')}
            className="px-8 py-3 bg-white text-slate-800 border-2 border-yellow-400 font-bold rounded-xl hover:bg-yellow-400 hover:text-white transition-colors shadow-sm"
          >
            Log In
          </button>
          <button 
            onClick={() => navigate('/signup')}
            className="px-8 py-3 bg-black text-white font-bold rounded-xl hover:bg-[#D12B2E] transition-colors border-2 border-yellow-400 shadow-md"
          >
            Sign Up
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-slate-50 min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <button 
          onClick={() => navigate('/', { state: { skipSplash: true } })}
          className="inline-flex items-center gap-2 text-slate-500 hover:text-[#D12B2E] transition-colors mb-8 font-bold"
        >
          <ArrowLeft size={20} /> Back to Home
        </button>

        <div className="space-y-8">
          <div className="flex items-center gap-4 border-b-2 border-yellow-400 pb-6 mb-8">
            <div className="w-16 h-16 bg-white rounded-2xl shadow-sm border border-slate-200 flex items-center justify-center shrink-0">
              <Server className="w-8 h-8 text-[#D12B2E]" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-extrabold text-[#D12B2E] tracking-tight">Help Center & Technical Guide</h1>
              <p className="text-slate-600 font-medium text-lg mt-1">Administrator and User Documentation ToC</p>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            {/* Sections for ToC */}
            <div className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all border-2 border-slate-200 hover:border-yellow-400 p-6 flex flex-col cursor-pointer group">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center group-hover:bg-emerald-100 transition-colors">
                  <Shield className="w-5 h-5 text-emerald-600" />
                </div>
                <h2 className="text-xl font-bold text-slate-800">Role-Based Access Control</h2>
              </div>
              <p className="text-sm text-slate-600 mb-4 leading-relaxed flex-grow">Understand how roles (kadmin, User, Organization Admin) are structured and granted access to modules.</p>
              <ul className="text-sm text-blue-600 space-y-2 list-none">
                <li><a href="#rbac-overview" className="hover:text-[#D12B2E] hover:underline font-medium transition-colors flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-yellow-400"></div> Overview of Permissions</a></li>
                <li><a href="#rbac-assign" className="hover:text-[#D12B2E] hover:underline font-medium transition-colors flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-yellow-400"></div> Assigning Roles</a></li>
                <li><a href="#rbac-custom" className="hover:text-[#D12B2E] hover:underline font-medium transition-colors flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-yellow-400"></div> Custom Roles & Overrides</a></li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all border-2 border-slate-200 hover:border-yellow-400 p-6 flex flex-col cursor-pointer group">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center group-hover:bg-blue-100 transition-colors">
                  <Database className="w-5 h-5 text-blue-600" />
                </div>
                <h2 className="text-xl font-bold text-slate-800">Data Management</h2>
              </div>
              <p className="text-sm text-slate-600 mb-4 leading-relaxed flex-grow">Detailed analysis strategies, profile syncs, and how your capability transitions are processed securely.</p>
              <ul className="text-sm text-blue-600 space-y-2 list-none">
                <li><a href="#db-schema" className="hover:text-[#D12B2E] hover:underline font-medium transition-colors flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-yellow-400"></div> Competency Map Data</a></li>
                <li><a href="#db-backups" className="hover:text-[#D12B2E] hover:underline font-medium transition-colors flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-yellow-400"></div> Report Retention</a></li>
                <li><a href="#db-recovery" className="hover:text-[#D12B2E] hover:underline font-medium transition-colors flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-yellow-400"></div> Data Portability Procedures</a></li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all border-2 border-slate-200 hover:border-yellow-400 p-6 flex flex-col cursor-pointer group">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center group-hover:bg-amber-100 transition-colors">
                  <Code className="w-5 h-5 text-amber-600" />
                </div>
                <h2 className="text-xl font-bold text-slate-800">API Integrations</h2>
              </div>
              <p className="text-sm text-slate-600 mb-4 leading-relaxed flex-grow">Integrate customized assessment data, HR tools, and tracking systems via our REST endpoints.</p>
              <ul className="text-sm text-blue-600 space-y-2 list-none">
                <li><a href="#api-auth" className="hover:text-[#D12B2E] hover:underline font-medium transition-colors flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-yellow-400"></div> Authentication & Tokens</a></li>
                <li><a href="#api-webhooks" className="hover:text-[#D12B2E] hover:underline font-medium transition-colors flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-yellow-400"></div> Webhook Configurations</a></li>
                <li><a href="#api-ratelimits" className="hover:text-[#D12B2E] hover:underline font-medium transition-colors flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-yellow-400"></div> Rate Limits & SLAs</a></li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all border-2 border-slate-200 hover:border-yellow-400 p-6 flex flex-col cursor-pointer group">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center group-hover:bg-purple-100 transition-colors">
                  <Users className="w-5 h-5 text-purple-600" />
                </div>
                <h2 className="text-xl font-bold text-slate-800">System Troubleshooting</h2>
              </div>
              <p className="text-sm text-slate-600 mb-4 leading-relaxed flex-grow">Resolving profile lockouts, transition path generation errors, and API timeouts under heavy load.</p>
              <ul className="text-sm text-blue-600 space-y-2 list-none">
                <li><a href="#ts-app-logs" className="hover:text-[#D12B2E] hover:underline font-medium transition-colors flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-yellow-400"></div> Reading Analysis Error Codes</a></li>
                <li><a href="#ts-alerts" className="hover:text-[#D12B2E] hover:underline font-medium transition-colors flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-yellow-400"></div> Setting Up Progress Alerts</a></li>
                <li><a href="#ts-network" className="hover:text-[#D12B2E] hover:underline font-medium transition-colors flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-yellow-400"></div> Generation Failure Fallbacks</a></li>
              </ul>
            </div>
          </div>
          
          {/* Detailed Technical Text Section */}
          <div className="bg-white mt-12 rounded-3xl shadow-lg border-2 border-yellow-400 overflow-hidden">
            <div className="bg-slate-900 border-b border-slate-800 px-8 py-5">
               <h2 className="flex items-center gap-3 text-2xl font-black text-white">
                 <BookOpen className="w-6 h-6 text-yellow-400" />
                 Detailed Architecture Notes
               </h2>
            </div>
            
            <div className="p-8 space-y-8">
               <div className="border-l-4 border-emerald-500 pl-6 bg-slate-50 py-4 pr-4 rounded-r-xl">
                 <h3 className="font-bold text-slate-900 text-lg mb-2" id="rbac-overview">Role-Based Access Control Architecture</h3>
                 <p className="text-slate-600 text-base leading-relaxed">
                   The AIJobs platform uses a hierarchical RBAC implementation. The context evaluates the claims stored within the user's JWT. <code className="text-red-500 bg-red-50 px-1 py-0.5 rounded text-sm">kadmin</code> users possess a global wildcard scope, allowing them to bypass tenant-level restrictions. <code className="text-blue-500 bg-blue-50 px-1 py-0.5 rounded text-sm">Organization Admin</code> users receive domain-isolated tenant constraints, so queries are strictly appended with <code className="text-slate-700 bg-slate-200 px-1 py-0.5 rounded text-sm">WHERE org_id = '?'</code>. Any adjustments to schema permissions must be explicitly permitted in the rules definitions.
                 </p>
               </div>
               
               <div className="border-l-4 border-blue-500 pl-6 bg-slate-50 py-4 pr-4 rounded-r-xl">
                 <h3 className="font-bold text-slate-900 text-lg mb-2" id="ts-network">Report Caching Strategy</h3>
                 <p className="text-slate-600 text-base leading-relaxed">
                   In the event of network latency or service disruption, the AI engine caches generated vulnerability reports in browser IndexedDB. Upon network restoration, our background sync worker initiates the uplink process to store your transition paths securely on our servers. Operations engineers monitor background tasks to ensure successful serialization.
                 </p>
               </div>
               
               <div className="border-l-4 border-amber-500 pl-6 bg-slate-50 py-4 pr-4 rounded-r-xl">
                 <h3 className="font-bold text-slate-900 text-lg mb-2" id="api-webhooks">Enterprise Assessment API</h3>
                 <p className="text-slate-600 text-base leading-relaxed">
                   For organizational leaders mapping entire workforce transitions, use the <code className="text-purple-600 bg-purple-50 px-1 py-0.5 rounded text-sm">/api/v1/assessments/batch</code> endpoint. It aggregates macro-level AI risk data across your employees. Note this is strictly accessible via Server-to-Server bearer tokens generated in the Enterprise Settings tab.
                 </p>
               </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
