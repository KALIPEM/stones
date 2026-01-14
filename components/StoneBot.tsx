
import React, { useState } from 'react';
import { Bot, Send, X, Loader2 } from 'lucide-react';
import { getAIRecommendation } from '../services/geminiService';

const StoneBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [chat, setChat] = useState<{ role: 'user' | 'bot', text: string }[]>([
    { role: 'bot', text: 'Hello! I am StoneBot. How can I help you choose the perfect material for your home today?' }
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    
    const userMsg = input;
    setInput('');
    setChat(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    const response = await getAIRecommendation(userMsg);
    setChat(prev => [...prev, { role: 'bot', text: response || 'Something went wrong.' }]);
    setIsLoading(false);
  };

  return (
    <div className="fixed bottom-28 right-8 z-40 hidden md:block">
      {isOpen ? (
        <div className="bg-white rounded-2xl shadow-2xl w-80 flex flex-col border border-slate-200 overflow-hidden animate-in fade-in slide-in-from-bottom-4">
          <div className="bg-slate-900 text-white p-4 flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <Bot className="w-5 h-5" />
              <span className="font-semibold text-sm">StoneBot AI</span>
            </div>
            <button onClick={() => setIsOpen(false)}><X className="w-4 h-4" /></button>
          </div>
          
          <div className="h-96 overflow-y-auto p-4 space-y-4 scrollbar-hide">
            {chat.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${
                  msg.role === 'user' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-800'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-slate-100 p-3 rounded-2xl">
                  <Loader2 className="w-4 h-4 animate-spin text-slate-400" />
                </div>
              </div>
            )}
          </div>

          <div className="p-4 border-t border-slate-100 flex space-x-2">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask me anything..." 
              className="flex-grow text-sm focus:outline-none"
            />
            <button 
              onClick={handleSend}
              className="p-2 text-slate-900 hover:text-slate-600 transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-white border border-slate-200 text-slate-900 p-4 rounded-full shadow-lg hover:shadow-xl transition-all flex items-center space-x-2 group"
        >
          <Bot className="w-6 h-6" />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 ease-in-out whitespace-nowrap font-medium text-sm">
            Ask StoneBot
          </span>
        </button>
      )}
    </div>
  );
};

export default StoneBot;
