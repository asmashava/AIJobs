import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Sparkles, X, Lightbulb, Bot } from 'lucide-react';
import { useAI } from '../context/AIContext';

export const AIPopupTips = () => {
  const { isAIPopupsEnabled } = useAI();
  const location = useLocation();
  const [currentTip, setCurrentTip] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!isAIPopupsEnabled) {
      setIsVisible(false);
      return;
    }

    const generateTip = async () => {
      setIsLoading(true);
      try {
        const response = await fetch('/api/assistant/tip', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ pathname: location.pathname })
        });
        
        if (response.ok) {
          const data = await response.json();
          if (data.tip) {
            setCurrentTip(data.tip.replace(/^"|"$/g, '').trim());
            setIsVisible(true);
          }
        }
      } catch (error) {
        console.error("AI Tip Error:", error);
      } finally {
        setIsLoading(false);
      }
    };

    setIsVisible(false);
    
    const timer = setTimeout(() => {
      generateTip();
    }, 2000);

    return () => clearTimeout(timer);
  }, [location.pathname, isAIPopupsEnabled]);

  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        setIsVisible(false);
      }, 10000);
      return () => clearTimeout(timer);
    }
  }, [isVisible]);

  if (!isAIPopupsEnabled || (!isVisible && !isLoading)) return null;

  return (
    <div className={`fixed bottom-24 md:bottom-20 left-4 md:left-6 z-40 transition-all duration-500 ease-out max-w-xs sm:max-w-sm ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0 pointer-events-none'}`}>
      <div className="bg-white border border-yellow-400 shadow-xl rounded-2xl p-4 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-yellow-100/50 to-transparent rounded-bl-full pointer-events-none"></div>
        
        <button 
          onClick={() => setIsVisible(false)}
          className="absolute top-2 right-2 text-slate-400 hover:text-slate-700 bg-white/50 rounded-full p-1 transition-colors z-10"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-start gap-4">
          <div className="shrink-0 bg-yellow-50 p-2.5 rounded-full border border-yellow-200 relative">
            <Lightbulb className="w-5 h-5 text-[#D12B2E]" />
            <div className="absolute -bottom-1 -right-1 bg-white rounded-full">
              <Sparkles className="w-3.5 h-3.5 text-yellow-500 animate-pulse" />
            </div>
          </div>
          <div className="pt-0.5 pr-4">
            <h4 className="text-[10px] font-bold text-[#D12B2E] uppercase tracking-wider mb-1 flex items-center gap-1">
               <Bot className="w-3 h-3 text-slate-700" /> AIJobs Tip
            </h4>
            <p className="text-sm text-slate-700 font-medium leading-relaxed">
              {currentTip}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
