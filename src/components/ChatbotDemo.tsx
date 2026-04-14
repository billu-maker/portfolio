import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, User, Bot, Sparkles } from 'lucide-react';

const initialMessages = [
  { role: 'bot', text: "Hi! I'm Ahamed's AI assistant. How can I help you today?" },
];

const responses = [
  "Ahamed specializes in React, Next.js, and AI automation workflows.",
  "He has over 5 years of experience in building scalable web applications.",
  "Would you like to see his recent projects or schedule a call?",
  "He uses tools like OpenAI, LangChain, and Make.com for automation.",
];

export default function ChatbotDemo() {
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const botMsg = { role: 'bot', text: responses[Math.floor(Math.random() * responses.length)] };
      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <section className="py-24 px-6 bg-white/[0.01]">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-neon-blue/10 border border-neon-blue/20 text-neon-blue text-xs font-bold uppercase tracking-widest mb-4">
            <Sparkles size={14} /> Interactive Demo
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Experience <span className="text-neon-blue">AI Automation</span></h2>
          <p className="text-white/50">Try out a mini version of the custom AI chatbots I build for businesses.</p>
        </div>

        <div className="rounded-3xl glass border-white/10 overflow-hidden shadow-2xl">
          {/* Chat Header */}
          <div className="p-6 bg-white/5 border-b border-white/10 flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-neon-blue to-neon-purple flex items-center justify-center">
              <Bot size={20} className="text-black" />
            </div>
            <div>
              <h4 className="font-bold">Bilal AI Assistant</h4>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-[10px] text-white/40 uppercase font-bold tracking-wider">Online</span>
              </div>
            </div>
          </div>

          {/* Chat Messages */}
          <div className="h-[400px] overflow-y-auto p-6 space-y-4 scroll-smooth">
            <AnimatePresence initial={false}>
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[80%] p-4 rounded-2xl text-sm ${
                    msg.role === 'user' 
                      ? 'bg-neon-blue text-black font-medium rounded-tr-none' 
                      : 'bg-white/5 border border-white/10 text-white/80 rounded-tl-none'
                  }`}>
                    {msg.text}
                  </div>
                </motion.div>
              ))}
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="bg-white/5 border border-white/10 p-4 rounded-2xl rounded-tl-none flex gap-1">
                    <span className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce" />
                    <span className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce [animation-delay:0.2s]" />
                    <span className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Chat Input */}
          <form onSubmit={handleSend} className="p-6 bg-white/5 border-t border-white/10 flex gap-4">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask me about Ahamed's skills..."
              className="flex-1 bg-white/5 border border-white/10 rounded-xl px-6 py-3 outline-none focus:border-neon-blue/50 transition-all text-sm"
            />
            <button 
              type="submit"
              className="p-3 rounded-xl bg-neon-blue text-black hover:scale-105 transition-transform active:scale-95"
            >
              <Send size={20} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
