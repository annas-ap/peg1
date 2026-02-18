import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { MessageSquare, Send, X, Sparkles, Bot, User, Trash2, Loader2, Minimize2, Server } from 'lucide-react';
import { Employee } from '../types';

interface AIChatWidgetProps {
  employees: Employee[];
}

interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

const AIChatWidget: React.FC<AIChatWidgetProps> = ({ employees }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'model',
      text: 'Halo! Saya asisten AI SiPeka. Data pegawai telah dimuat. Anda bisa meminta ringkasan, mencari pegawai, atau analisis statistik.',
      timestamp: new Date()
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [useBackend, setUseBackend] = useState(true); // Flag to track connection mode
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    try {
      // 1. Prepare Context (Lite version to save bandwidth)
      const dataContext = employees.map(e => ({
        nama: e.name,
        jabatan: e.position,
        unit: e.unit,
        status: e.status,
        pendidikan: `${e.educationLevel} ${e.educationMajor}`,
        umur: e.age,
        gender: e.gender
      }));

      let replyText = "";

      // 2. Try Backend First
      if (useBackend) {
        try {
          const res = await fetch('http://localhost:3001/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              message: userMessage.text,
              context: dataContext
            })
          });
          
          if (!res.ok) throw new Error("Backend connection failed");
          
          const data = await res.json();
          replyText = data.text;
        
        } catch (backendError) {
          console.warn("Switching to Client-Side AI due to backend error:", backendError);
          setUseBackend(false); // Switch mode for future calls
          
          // Fallback Logic
          const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
          const systemPrompt = `
            [CLIENT-SIDE FALLBACK MODE]
            Anda adalah asisten AI "SiPeka". Jawab berdasarkan data JSON ini:
            ${JSON.stringify(dataContext)}
          `;
          
          const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: [
              { role: 'user', parts: [{ text: systemPrompt + "\n\nUser: " + userMessage.text }] }
            ]
          });
          replyText = response.text || "No response generated.";
        }
      } else {
        // Direct Client Side (if backend already failed previously)
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const systemPrompt = `
           [CLIENT-SIDE FALLBACK MODE]
           Anda adalah asisten AI "SiPeka". Jawab berdasarkan data JSON ini:
           ${JSON.stringify(dataContext)}
        `;
        const response = await ai.models.generateContent({
           model: 'gemini-3-flash-preview',
           contents: [{ role: 'user', parts: [{ text: systemPrompt + "\n\nUser: " + userMessage.text }] }]
        });
        replyText = response.text || "No response generated.";
      }

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: replyText,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);

    } catch (error) {
      console.error("AI Fatal Error:", error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: "Maaf, sistem AI sedang tidak dapat diakses (Backend & Client gagal).",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const formatText = (text: string) => {
    return text.split('\n').map((line, i) => (
      <p key={i} className={`mb-1 ${line.startsWith('-') ? 'ml-4' : ''}`}>
        {line.split('**').map((part, j) => 
          j % 2 === 1 ? <strong key={j}>{part}</strong> : part
        )}
      </p>
    ));
  };

  return (
    <>
      {/* Trigger Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-50 p-4 bg-gradient-to-r from-emerald-600 to-teal-500 text-white rounded-full shadow-lg shadow-emerald-500/30 hover:scale-110 transition-transform duration-300 group flex items-center gap-2"
        >
          <Sparkles className="w-6 h-6 animate-pulse" />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-in-out font-medium whitespace-nowrap">
            Tanya AI
          </span>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-[90vw] md:w-[400px] h-[500px] bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden animate-in slide-in-from-bottom-10 fade-in duration-300">
          
          {/* Header */}
          <div className="bg-gradient-to-r from-emerald-600 to-teal-600 p-4 flex justify-between items-center text-white">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-white/20 rounded-lg">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-sm">SiPeka Assistant</h3>
                <p className="text-[10px] text-emerald-100 flex items-center gap-1">
                  {useBackend ? (
                     <><span className="w-1.5 h-1.5 bg-green-300 rounded-full animate-pulse"></span> Server Connected</>
                  ) : (
                     <><span className="w-1.5 h-1.5 bg-amber-400 rounded-full"></span> Client Mode</>
                  )}
                </p>
              </div>
            </div>
            <div className="flex gap-1">
               <button 
                onClick={() => setMessages([messages[0]])} 
                className="p-1.5 hover:bg-white/20 rounded-lg transition-colors text-emerald-100 hover:text-white"
                title="Hapus Chat"
              >
                <Trash2 className="w-4 h-4" />
              </button>
              <button 
                onClick={() => setIsOpen(false)} 
                className="p-1.5 hover:bg-white/20 rounded-lg transition-colors text-emerald-100 hover:text-white"
              >
                <Minimize2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50 scrollbar-thin scrollbar-thumb-slate-300">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                  msg.role === 'user' ? 'bg-slate-200' : 'bg-emerald-100'
                }`}>
                  {msg.role === 'user' ? <User className="w-5 h-5 text-slate-600" /> : <Bot className="w-5 h-5 text-emerald-600" />}
                </div>
                <div className={`max-w-[80%] rounded-2xl p-3 text-sm leading-relaxed shadow-sm ${
                  msg.role === 'user' 
                    ? 'bg-white text-slate-800 rounded-tr-none border border-slate-200' 
                    : 'bg-emerald-600 text-white rounded-tl-none'
                }`}>
                  <div className={msg.role === 'user' ? 'text-slate-800' : 'text-emerald-50'}>
                    {formatText(msg.text)}
                  </div>
                  <p className={`text-[10px] mt-1 text-right opacity-70`}>
                    {msg.timestamp.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                  </p>
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex gap-3">
                 <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center">
                    <Bot className="w-5 h-5 text-emerald-600" />
                 </div>
                 <div className="bg-white border border-slate-200 rounded-2xl rounded-tl-none p-3 shadow-sm flex items-center gap-2">
                    <Loader2 className="w-4 h-4 text-emerald-600 animate-spin" />
                    <span className="text-xs text-slate-500">
                        {useBackend ? 'AI Server sedang berpikir...' : 'Memproses lokal...'}
                    </span>
                 </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-3 bg-white border-t border-slate-200">
            <div className="relative flex items-end gap-2 bg-slate-100 rounded-xl p-2 border border-slate-200 focus-within:border-emerald-400 focus-within:ring-2 focus-within:ring-emerald-100 transition-all">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Tanya tentang data pegawai..."
                className="w-full bg-transparent border-none focus:ring-0 text-sm text-slate-700 resize-none max-h-24 py-2 pl-2"
                rows={1}
                style={{ minHeight: '40px' }}
              />
              <button
                onClick={handleSend}
                disabled={!input.trim() || isTyping}
                className="p-2 bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 text-white rounded-lg transition-colors flex-shrink-0 mb-0.5"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AIChatWidget;