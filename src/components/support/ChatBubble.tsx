'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, User, CheckCircle2, Image as ImageIcon, Paperclip } from 'lucide-react';

const INITIAL_MESSAGES = [
  { id: 1, type: 'bot', text: 'Hello! 👋 Welcome to TechPoint Kenya.', time: 'Just now' },
  { id: 2, type: 'bot', text: 'Our certified technicians are online. How can I help you with your repair today?', time: 'Just now' }
];

export default function ChatBubble() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [chatHistory, setChatHistory] = useState(INITIAL_MESSAGES);
  const [isUploading, setIsUploading] = useState(false);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    
    // Simulate upload delay
    setTimeout(() => {
      const newUserMsg = { 
        id: Date.now(), 
        type: 'user', 
        text: `📷 [Photo Uploaded: ${file.name}]`, 
        time: 'Just now',
        isImage: true 
      };
      setChatHistory(prev => [...prev, newUserMsg]);
      setIsUploading(false);

      // Bot response to image
      setTimeout(() => {
        const botResponse = { 
          id: Date.now() + 1, 
          type: 'bot', 
          text: "I've received your photo. I'm showing this to our lead technician now to give you a more accurate diagnosis. Please tell us a bit more about what happened.", 
          time: 'Just now' 
        };
        setChatHistory(prev => [...prev, botResponse]);
      }, 1000);
    }, 1500);
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    const newUserMsg = { id: Date.now(), type: 'user', text: message, time: 'Just now' };
    setChatHistory([...chatHistory, newUserMsg]);
    setMessage('');

    // Mock bot response
    setTimeout(() => {
      const botResponse = { 
        id: Date.now() + 1, 
        type: 'bot', 
        text: "Thanks for reaching out! A human technician from your nearest service point will be with you in less than 2 minutes. Feel free to leave your name and number.", 
        time: 'Just now' 
      };
      setChatHistory(prev => [...prev, botResponse]);
    }, 1000);
  };

  return (
    <>
      <div className="fixed bottom-8 right-8 z-[100]">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsOpen(!isOpen)}
          className="w-16 h-16 bg-primary text-white rounded-full shadow-2xl flex items-center justify-center relative hover:bg-[#E55B00] transition-colors"
        >
          {isOpen ? <X className="w-8 h-8" /> : <MessageSquare className="w-8 h-8" />}
          {!isOpen && (
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-green-500 border-2 border-white rounded-full animate-bounce" />
          )}
        </motion.button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 100, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 100, scale: 0.8 }}
              className="absolute bottom-20 right-0 w-[350px] sm:w-[400px] h-[550px] bg-white rounded-3xl shadow-2xl border border-gray-100 flex flex-col overflow-hidden"
            >
              {/* Header */}
              <div className="bg-secondary p-6 text-white flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center relative">
                    <User className="text-primary w-6 h-6" />
                    <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-secondary rounded-full" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg leading-none mb-1">TechPoint Support</h4>
                    <div className="flex items-center gap-1 text-[10px] text-green-400 font-bold uppercase tracking-widest">
                       <div className="w-1 h-1 rounded-full bg-green-400 animate-pulse" />
                       Online • Avg 2 min response
                    </div>
                  </div>
                </div>
                <button onClick={() => setIsOpen(false)} className="text-white/40 hover:text-white transition-colors">
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Chat Area */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50/50 custom-scrollbar">
                {chatHistory.map((msg: any) => (
                  <div key={msg.id} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[80%] p-4 rounded-2xl text-sm leading-relaxed ${
                      msg.type === 'user' 
                        ? 'bg-primary text-white font-medium rounded-tr-none' 
                        : 'bg-white border border-gray-100 text-secondary shadow-sm rounded-tl-none'
                    }`}>
                      {msg.isImage ? (
                        <div className="flex items-center gap-2">
                          <ImageIcon className="w-4 h-4" />
                          <span>{msg.text}</span>
                        </div>
                      ) : msg.text}
                      <p className={`text-[10px] mt-1 ${msg.type === 'user' ? 'text-white/60' : 'text-gray-400'}`}>
                        {msg.time}
                      </p>
                    </div>
                  </div>
                ))}
                {isUploading && (
                  <div className="flex justify-end">
                    <div className="bg-primary/10 text-primary p-3 rounded-xl text-xs font-bold animate-pulse">
                      Uploading Photo...
                    </div>
                  </div>
                )}
              </div>

              {/* Input Area */}
              <form onSubmit={handleSend} className="p-4 bg-white border-t border-gray-100 flex flex-col gap-3">
                <div className="flex items-center gap-2">
                  <label className="cursor-pointer transition-transform hover:scale-110 active:scale-95">
                    <input type="file" accept="image/*" className="hidden" onChange={handleFileUpload} />
                    <div className="w-10 h-10 bg-gray-50 text-gray-400 rounded-xl flex items-center justify-center hover:bg-primary/10 hover:text-primary transition-colors border border-gray-100">
                      <ImageIcon className="w-5 h-5" />
                    </div>
                  </label>
                  <button type="button" className="w-10 h-10 bg-gray-50 text-gray-400 rounded-xl flex items-center justify-center hover:bg-gray-100 transition-colors border border-gray-100">
                    <Paperclip className="w-5 h-5" />
                  </button>
                  <input
                    type="text"
                    placeholder="Type your message..."
                    className="flex-1 bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                  <button 
                    type="submit"
                    disabled={!message.trim()}
                    className="w-12 h-10 bg-primary text-white rounded-xl flex items-center justify-center hover:bg-[#E55B00] transition-all shadow-lg shadow-primary/20 disabled:opacity-50"
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </div>
                <p className="text-[10px] text-gray-400 text-center font-bold uppercase tracking-tighter">
                  Pro-Tip: Upload a clear photo of your device for a 50% faster quote
                </p>
              </form>

              {/* Trust Footer */}
              <div className="px-6 py-2 bg-gray-50 border-t border-gray-100 flex items-center justify-center gap-4 text-[9px] font-bold text-gray-400 uppercase tracking-widest">
                 <span className="flex items-center gap-1"><CheckCircle2 className="w-3 h-3 text-green-500" /> SECURE CHAT</span>
                 <span className="flex items-center gap-1"><CheckCircle2 className="w-3 h-3 text-green-500" /> KENYA SUPPORT</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
