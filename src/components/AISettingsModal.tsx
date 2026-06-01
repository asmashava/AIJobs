import React from 'react';
import { X, Sparkles, Bot, MessageSquare } from 'lucide-react';
import { useAI } from '../context/AIContext';

interface AISettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AISettingsModal: React.FC<AISettingsModalProps> = ({ isOpen, onClose }) => {
  const { isAIAssistantEnabled, toggleAIAssistant, isAIPopupsEnabled, toggleAIPopups } = useAI();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden border border-slate-200" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between p-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-yellow-500" />
            <h2 className="text-lg font-bold text-slate-800">AI Features</h2>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-slate-100 rounded-full text-slate-500 transition-colors">
            <X size={20} />
          </button>
        </div>
        
        <div className="p-6 space-y-6">
          <div className="flex items-start justify-between gap-4">
            <div className="flex gap-3">
              <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center shrink-0">
                <Bot className="w-5 h-5 text-[#D12B2E]" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-800">AI Chat Assistant</h3>
                <p className="text-sm text-slate-500 mt-1">Enable the floating AI assistant for help and navigation.</p>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer shrink-0 mt-2">
              <input type="checkbox" className="sr-only peer" checked={isAIAssistantEnabled} onChange={toggleAIAssistant} />
              <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#D12B2E]"></div>
            </label>
          </div>

          <div className="flex items-start justify-between gap-4">
            <div className="flex gap-3">
              <div className="w-10 h-10 rounded-full bg-yellow-50 flex items-center justify-center shrink-0">
                <MessageSquare className="w-5 h-5 text-yellow-500" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-800">Smart Pop-up Tips</h3>
                <p className="text-sm text-slate-500 mt-1">Show contextual AI-driven tips while navigating the app.</p>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer shrink-0 mt-2">
              <input type="checkbox" className="sr-only peer" checked={isAIPopupsEnabled} onChange={toggleAIPopups} />
              <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-yellow-500"></div>
            </label>
          </div>
        </div>

        <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-end">
          <button onClick={onClose} className="px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors text-sm font-medium">
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
