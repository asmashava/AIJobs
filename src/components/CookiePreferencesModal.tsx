import React, { useState, useEffect } from 'react';

interface CookiePreferencesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CookiePreferencesModal: React.FC<CookiePreferencesModalProps> = ({ isOpen, onClose }) => {
  const [preferences, setPreferences] = useState({
    essential: true, // Always true
    analytics: false,
    marketing: false,
  });

  useEffect(() => {
    const saved = localStorage.getItem('kaziwai_cookie_prefs');
    if (saved) {
      setPreferences(JSON.parse(saved));
    }
  }, []);

  if (!isOpen) return null;

  const handleSave = () => {
    localStorage.setItem('kaziwai_cookie_prefs', JSON.stringify(preferences));
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black/60 flex items-center justify-center p-4 backdrop-blur-sm transition-all">
      <div className="bg-white max-w-lg w-full rounded-2xl p-6 shadow-2xl relative animate-in fade-in zoom-in duration-300">
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Cookie Preferences</h2>
        <p className="text-sm text-slate-600 mb-6">
          We use cookies to enhance your browsing experience, serve personalized ads or content, and analyze our traffic. Please choose which categories you permit.
        </p>

        <div className="space-y-4 mb-8">
          <div className="flex items-start justify-between border-b pb-4">
            <div>
              <h4 className="font-semibold text-slate-800">Essential Cookies</h4>
              <p className="text-xs text-slate-500 mt-1">Required for the Kaziwai app to function properly. Cannot be disabled.</p>
            </div>
            <div className="bg-gray-200 w-11 h-6 rounded-full relative flex items-center shrink-0 cursor-not-allowed opacity-60 px-0.5">
               <div className="w-5 h-5 bg-slate-400 rounded-full right-0.5 absolute shadow-sm" />
            </div>
          </div>

          <div className="flex items-start justify-between border-b pb-4">
            <div>
              <h4 className="font-semibold text-slate-800">Analytics Cookies</h4>
              <p className="text-xs text-slate-500 mt-1">Help us understand how visitors interact with the application.</p>
            </div>
            <button 
              type="button"
              onClick={() => setPreferences(prev => ({ ...prev, analytics: !prev.analytics }))}
              className={`w-11 h-6 rounded-full relative flex items-center shrink-0 transition-colors px-0.5 ${preferences.analytics ? 'bg-[#D12B2E]' : 'bg-slate-300'}`}
            >
               <div className={`w-5 h-5 bg-white rounded-full shadow-sm transition-all absolute ${preferences.analytics ? 'right-0.5' : 'left-0.5'}`} />
            </button>
          </div>

          <div className="flex items-start justify-between">
             <div>
              <h4 className="font-semibold text-slate-800">Marketing Cookies</h4>
              <p className="text-xs text-slate-500 mt-1">Used to track visitors and display relevant advertisements.</p>
            </div>
            <button 
              type="button"
              onClick={() => setPreferences(prev => ({ ...prev, marketing: !prev.marketing }))}
              className={`w-11 h-6 rounded-full relative flex items-center shrink-0 transition-colors px-0.5 ${preferences.marketing ? 'bg-[#D12B2E]' : 'bg-slate-300'}`}
            >
               <div className={`w-5 h-5 bg-white rounded-full shadow-sm transition-all absolute ${preferences.marketing ? 'right-0.5' : 'left-0.5'}`} />
            </button>
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <button onClick={onClose} className="px-4 py-2 font-medium rounded-lg text-slate-600 hover:bg-slate-100 transition-colors">
            Cancel
          </button>
          <button onClick={handleSave} className="px-4 py-2 font-medium rounded-lg bg-[#D12B2E] hover:bg-black text-white transition-colors">
            Save Preferences
          </button>
        </div>
      </div>
    </div>
  );
};
