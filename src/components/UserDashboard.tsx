import React from 'react';
import { User, FileText, Lock, ArrowRight, ExternalLink } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function UserDashboard() {
  const navigate = useNavigate();

  return (
    <div className="w-full bg-slate-50 min-h-screen py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
          <div>
            <h1 className="text-3xl font-black text-slate-800">My Dashboard</h1>
            <p className="text-slate-500 font-medium">Manage your Personal AI Transition profile and saved reports.</p>
          </div>
          <button 
            onClick={() => navigate('/profile')}
            className="px-6 py-3 bg-white text-slate-800 border-2 border-yellow-400 font-bold rounded-xl hover:bg-yellow-400 hover:text-white transition-colors"
          >
            Update Profile
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-white p-6 rounded-3xl shadow-sm border-2 border-slate-100 flex flex-col items-center text-center">
              <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center border-2 border-yellow-400 mb-4">
                <User size={40} className="text-slate-400" />
              </div>
              <h2 className="text-xl font-bold text-slate-900">User Profile</h2>
              <p className="text-sm text-slate-500 mb-6">Standard Member</p>
              
              <div className="w-full text-left space-y-3 mb-6 bg-slate-50 p-4 rounded-xl text-sm font-medium">
                <div className="flex justify-between border-b border-slate-200 pb-2">
                  <span className="text-slate-500">Name</span>
                  <span className="text-slate-900">{localStorage.getItem("userName") || "Guest User"}</span>
                </div>
                <div className="flex justify-between border-b border-slate-200 pb-2">
                  <span className="text-slate-500">Account ID</span>
                  <span className="text-slate-900">AI-8294</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Status</span>
                  <span className="text-emerald-600 font-bold">Active</span>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-slate-900 to-black p-6 rounded-3xl shadow-lg border-2 border-yellow-400 text-white">
              <h3 className="text-xl font-bold mb-2">Need a new analysis?</h3>
              <p className="text-slate-300 text-sm mb-6">Run our powerful AI engine to get your latest automation risk profile.</p>
              <button 
                onClick={() => navigate('/', { state: { skipSplash: true } })}
                className="w-full py-3 bg-[#D12B2E] text-white font-bold rounded-xl hover:bg-white hover:text-[#D12B2E] transition-colors"
              >
                Scan New Role
              </button>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-white p-8 rounded-3xl shadow-md border-2 border-yellow-400">
              <h2 className="text-2xl font-black text-slate-800 mb-6">Saved Reports</h2>
              
              <div className="space-y-4">
                {/* Mock Report 1 */}
                <div className="bg-slate-50 border-2 border-slate-200 p-6 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-slate-200 flex items-center justify-center shrink-0">
                      <FileText className="text-[#D12B2E]" size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-lg">Data Analyst Path</h4>
                      <p className="text-sm text-slate-500 font-medium">Generated: May 12, 2026</p>
                      <div className="flex items-center gap-2 mt-2">
                         <span className="inline-block px-2 py-1 bg-red-100 text-red-800 text-xs font-bold rounded-md">80% Risk</span>
                         <span className="inline-block px-2 py-1 bg-slate-200 text-slate-600 text-xs font-bold rounded-md">Locked</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="shrink-0 flex flex-col gap-2">
                    <button onClick={() => navigate('/pay')} className="w-full md:w-auto px-6 py-2 bg-black text-white font-bold rounded-xl hover:bg-[#D12B2E] transition-colors flex items-center justify-center gap-2">
                      <Lock size={16} /> Pay to Unlock
                    </button>
                  </div>
                </div>

                {/* Mock Report 2 */}
                <div className="bg-slate-50 border-2 border-slate-200 p-6 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-slate-200 flex items-center justify-center shrink-0">
                      <FileText className="text-[#D12B2E]" size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-lg">Marketing Specialist Path</h4>
                      <p className="text-sm text-slate-500 font-medium">Generated: June 1, 2026</p>
                      <div className="flex items-center gap-2 mt-2">
                         <span className="inline-block px-2 py-1 bg-yellow-100 text-yellow-800 text-xs font-bold rounded-md">45% Risk</span>
                         <span className="inline-block px-2 py-1 bg-slate-200 text-slate-600 text-xs font-bold rounded-md">Locked</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="shrink-0 flex flex-col gap-2">
                    <button onClick={() => navigate('/pay')} className="w-full md:w-auto px-6 py-2 bg-black text-white font-bold rounded-xl hover:bg-[#D12B2E] transition-colors flex items-center justify-center gap-2">
                      <Lock size={16} /> Pay to Unlock
                    </button>
                  </div>
                </div>

              </div>
              
              <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-xl">
                 <h4 className="font-bold text-yellow-800 mb-2 flex items-center gap-2">Retrieval Pricing</h4>
                 <p className="text-sm text-yellow-900">
                   Retrieving each comprehensive report is a paid service. We support international payments via <strong>PayPal</strong> and local Gateway payments via <strong>iKhoKha</strong>.
                 </p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
