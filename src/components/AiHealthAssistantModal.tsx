import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, MessageSquare, X, Send, Bot, ShieldCheck, HeartPulse, RefreshCw } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface AiHealthAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AiHealthAssistantModal: React.FC<AiHealthAssistantModalProps> = ({ isOpen, onClose }) => {
  const { showToast } = useApp();
  const [query, setQuery] = useState('');
  const [language, setLanguage] = useState<'english' | 'pidgin'>('english');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const [messages, setMessages] = useState<Array<{ sender: 'user' | 'bot'; text: string; time?: string }>>([
    {
      sender: 'bot',
      text: 'Hello! 👋 I am Dr. MediRun AI Health Concierge. How can I help you today with drug usage, side effects, dietary advice, or general health questions?',
      time: 'Just now'
    }
  ]);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  if (!isOpen) return null;

  const handleSend = async (e?: React.FormEvent, customQuery?: string) => {
    if (e) e.preventDefault();
    const textToSend = customQuery || query;
    if (!textToSend.trim() || loading) return;

    const userText = textToSend;
    const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    setMessages((prev) => [...prev, { sender: 'user', text: userText, time: nowStr }]);
    if (!customQuery) setQuery('');
    setLoading(true);

    try {
      const res = await fetch('/api/ai-health-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userQuery: userText, language })
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          sender: 'bot',
          text: data.answer || 'Take as instructed by your prescribing doctor or pharmacist.',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } catch (err) {
      showToast('Error connecting to Dr. MediRun AI Concierge');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setMessages([
      {
        sender: 'bot',
        text: 'Hello! 👋 I am Dr. MediRun AI Health Concierge. How can I help you today with drug usage, side effects, dietary advice, or general health questions?',
        time: 'Just now'
      }
    ]);
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-end sm:items-center justify-center p-3 pb-24 sm:p-4 animate-fadeIn">
      <div className="glass-card w-full max-w-md h-[82vh] sm:h-[580px] p-4 sm:p-5 rounded-3xl flex flex-col justify-between border border-[#00D37F]/40 bg-gradient-to-br from-[#0b1320] via-[#080812] to-[#0a1816] shadow-2xl relative overflow-hidden">
        {/* Glow ambient background element */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-[#00D37F]/10 rounded-full blur-3xl pointer-events-none" />

        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3 shrink-0">
          <div className="flex items-center space-x-2.5">
            <div className="relative">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#00D37F] to-emerald-400 text-black flex items-center justify-center font-black shadow-lg shadow-[#00D37F]/20">
                <Bot className="w-5 h-5" />
              </div>
              <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-400 border-2 border-[#080812] rounded-full animate-pulse" />
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <h3 className="font-extrabold text-sm text-white">AI Health Concierge</h3>
                <span className="text-[9px] bg-[#00D37F]/20 text-[#00D37F] font-black px-1.5 py-0.5 rounded-full border border-[#00D37F]/30">
                  Gemini 3.6
                </span>
              </div>
              <p className="text-[10px] text-slate-300 flex items-center space-x-1">
                <HeartPulse className="w-3 h-3 text-[#00D37F]" />
                <span>24/7 Medical & Dosage Guidance</span>
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-1.5">
            {/* Language Switcher */}
            <div className="flex p-0.5 bg-white/5 rounded-xl border border-white/10 text-[9px] font-extrabold">
              <button
                onClick={() => setLanguage('english')}
                className={`px-2 py-1 rounded-lg transition-all ${
                  language === 'english' ? 'bg-[#00D37F] text-black shadow-md font-black' : 'text-slate-400 hover:text-white'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLanguage('pidgin')}
                className={`px-2 py-1 rounded-lg transition-all ${
                  language === 'pidgin' ? 'bg-[#00D37F] text-black shadow-md font-black' : 'text-slate-400 hover:text-white'
                }`}
              >
                Pidgin
              </button>
            </div>

            <button
              onClick={handleReset}
              title="Clear chat"
              className="text-slate-400 hover:text-white p-1.5 rounded-xl hover:bg-white/5 transition-all"
            >
              <RefreshCw className="w-4 h-4" />
            </button>

            <button onClick={onClose} className="text-slate-400 hover:text-white p-1.5 rounded-xl hover:bg-white/5 transition-all">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Chat Messages Container */}
        <div className="flex-1 overflow-y-auto no-scrollbar space-y-3 my-3 pr-1 text-xs">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'} animate-fadeIn`}
            >
              <div
                className={`max-w-[88%] p-3.5 rounded-2xl leading-relaxed ${
                  m.sender === 'user'
                    ? 'bg-[#00D37F] text-black font-bold rounded-br-none shadow-lg shadow-[#00D37F]/15'
                    : 'bg-white/10 text-slate-100 border border-white/10 rounded-bl-none shadow-md backdrop-blur-md'
                }`}
              >
                <p className="text-xs">{m.text}</p>
                {m.time && (
                  <span
                    className={`text-[8px] mt-1.5 block font-medium ${
                      m.sender === 'user' ? 'text-black/60 text-right' : 'text-slate-400'
                    }`}
                  >
                    {m.time}
                  </span>
                )}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex justify-start animate-fadeIn">
              <div className="bg-white/10 text-[#00D37F] p-3 rounded-2xl text-xs font-bold animate-pulse flex items-center space-x-2 border border-[#00D37F]/20">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Dr. MediRun is analyzing clinical data...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Suggestion Pills */}
        <div className="flex space-x-1.5 overflow-x-auto no-scrollbar pb-2 text-[10px] shrink-0">
          <button
            onClick={() => handleSend(undefined, 'What food should I avoid when taking Amoxicillin?')}
            className="bg-white/5 hover:bg-white/10 border border-white/10 px-3 py-1.5 rounded-full text-slate-300 whitespace-nowrap active:scale-95 transition-all"
          >
            🍎 Amoxicillin & Food?
          </button>
          <button
            onClick={() => handleSend(undefined, 'What are the main side effects of Coartem ACT malaria drug?')}
            className="bg-white/5 hover:bg-white/10 border border-white/10 px-3 py-1.5 rounded-full text-slate-300 whitespace-nowrap active:scale-95 transition-all"
          >
            💊 Coartem Side Effects?
          </button>
          <button
            onClick={() => handleSend(undefined, 'How long does express cold-chain delivery take?')}
            className="bg-white/5 hover:bg-white/10 border border-white/10 px-3 py-1.5 rounded-full text-slate-300 whitespace-nowrap active:scale-95 transition-all"
          >
            🚀 Express Cold Delivery?
          </button>
        </div>

        {/* Input Bar */}
        <form onSubmit={handleSend} className="flex items-center space-x-2 shrink-0 pt-1">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              language === 'pidgin' ? 'Ask question in Nigerian Pidgin...' : 'Ask general medical or drug query...'
            }
            className="flex-1 glass-input text-white text-xs p-3.5 rounded-2xl focus:border-[#00D37F] placeholder:text-slate-500"
          />
          <button
            type="submit"
            disabled={loading || !query.trim()}
            className="bg-[#00D37F] hover:bg-[#00c073] text-black p-3.5 rounded-2xl shadow-lg shadow-[#00D37F]/25 disabled:opacity-40 active:scale-95 transition-all"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

        {/* Disclaimer Footer */}
        <p className="text-[9px] text-slate-500 text-center mt-2 font-medium">
          ⚠️ AI Concierge provides educational health guidance. For medical emergencies, visit a hospital.
        </p>
      </div>
    </div>
  );
};
