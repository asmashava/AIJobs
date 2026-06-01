import React, { useState, useRef, useEffect } from 'react';
import { Bot, Loader2, Maximize2, Minimize2, Send, Sparkles, X } from 'lucide-react';
import { useAI } from '../context/AIContext';

export const AIAssistantWidget = () => {
  const { isAIAssistantEnabled } = useAI();
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<{role: 'user' | 'assistant', content: string}[]>([
    { role: 'assistant', content: 'Hi there! I am your AIJobs Assistant. How can I help you navigate your career transformation today?' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen, isMinimized]);

  if (!isAIAssistantEnabled) {
    return null;
  }

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage = inputValue.trim();
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setInputValue('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/assistant/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: [...messages, { role: 'user', content: userMessage }] })
      });
      
      const data = await response.json();
      const responseText = data.text || "I'm sorry, I couldn't generate a response.";
      
      setMessages(prev => [...prev, { role: 'assistant', content: responseText }]);
    } catch (error) {
      console.error("AI Assistant Error:", error);
      setMessages(prev => [...prev, { role: 'assistant', content: "Sorry, I'm having trouble connecting right now. Please try again later." }]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-[110px] md:bottom-24 right-4 md:right-8 w-14 h-14 bg-[#D12B2E] hover:bg-black text-white rounded-full shadow-2xl flex items-center justify-center transition-transform hover:scale-110 z-50 group"
      >
        <Bot className="w-7 h-7 group-hover:scale-110 transition-transform" />
      </button>
    );
  }

  return (
    <div className={`fixed right-4 md:right-8 bottom-[110px] md:bottom-24 bg-white border border-slate-200 shadow-2xl rounded-2xl z-50 flex flex-col overflow-hidden transition-all duration-300 ${isMinimized ? "w-72 h-14" : "w-[calc(100vw-32px)] sm:w-96 h-[500px] max-h-[80vh]"}`}>
      {/* Header */}
      <div className="bg-slate-900 text-white px-4 py-3 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3 cursor-pointer select-none" onClick={() => setIsMinimized(!isMinimized)}>
          <div className="bg-white/20 p-1.5 rounded-lg border border-yellow-400">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="font-bold text-sm leading-tight text-white">AIJobs Assistant</h3>
            <p className="text-[10px] text-slate-300 leading-tight">Always here to help</p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button onClick={() => setIsMinimized(!isMinimized)} className="p-1.5 hover:bg-white/20 rounded-md transition-colors text-slate-300 hover:text-white">
            {isMinimized ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
          </button>
          <button onClick={() => setIsOpen(false)} className="p-1.5 hover:bg-red-500/80 rounded-md transition-colors text-slate-300 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {!isMinimized && (
        <>
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
            {messages.map((msg, i) => (
              <div key={i} className={`flex w-full ${msg.role === 'user' ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm ${msg.role === 'user' ? "bg-slate-800 text-white rounded-tr-sm" : "bg-white border border-slate-200 text-slate-700 shadow-sm rounded-tl-sm"}`}>
                  {msg.role === 'assistant' && (
                    <div className="flex items-center gap-1.5 mb-1.5 border-b border-slate-100 pb-1.5">
                      <Sparkles className="w-3 h-3 text-yellow-500" />
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">AI</span>
                    </div>
                  )}
                  <p className="whitespace-pre-wrap leading-relaxed">{msg.content}</p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex w-full justify-start">
                <div className="bg-white border border-slate-200 text-slate-700 shadow-sm rounded-2xl rounded-tl-sm px-4 py-3 flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin text-slate-600" />
                  <span className="text-xs font-medium text-slate-500 animate-pulse">Assistant is typing...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-3 border-t border-slate-200 bg-white shrink-0">
            <div className="relative flex items-center">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSendMessage();
                }}
                disabled={isLoading}
                placeholder="Ask something about AIJobs..."
                className="w-full bg-slate-100 border-transparent focus:bg-white focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/20 rounded-xl py-3 pl-4 pr-12 text-sm outline-none transition-all text-slate-800"
              />
              <button 
                onClick={handleSendMessage}
                disabled={!inputValue.trim() || isLoading}
                className="absolute right-2 p-1.5 bg-[#D12B2E] text-white rounded-lg disabled:opacity-50 disabled:bg-slate-300 transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
