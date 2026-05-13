import React, { useState, useEffect, useRef } from "react";
import { MessageSquare, X, Send, User, Bot, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { chatWithAgent } from "../lib/gemini";

interface Message {
  id: string;
  role: "user" | "model" | "system";
  text: string;
  createdAt: Date;
}

export function Widget({ 
  businessContext, 
  themeColor,
  onLeadCapture 
}: { 
  businessContext: string;
  themeColor: string;
  onLeadCapture: (email: string, notes: string) => void;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "model",
      text: "Hi there! How can I help you today?",
      createdAt: new Date(),
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!inputValue.trim()) return;

    const userText = inputValue;
    const newUserMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      text: userText,
      createdAt: new Date(),
    };

    setMessages((prev) => [...prev, newUserMsg]);
    setInputValue("");
    setIsLoading(true);

    // Simple email extraction heuristic
    const emailRegex = /([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9._-]+)/gi;
    const emails = userText.match(emailRegex);
    if (emails && emails.length > 0) {
      onLeadCapture(emails[0], userText);
    }

    try {
      // Format messages for gemini
      const apiMessages = messages.concat(newUserMsg).map(m => ({
        role: m.role as "user" | "model",
        parts: [{ text: m.text }]
      }));

      const responseText = await chatWithAgent(apiMessages, businessContext);
      
      if (responseText) {
        setMessages((prev) => [
          ...prev, 
          {
            id: Date.now().toString(),
            role: "model",
            text: responseText,
            createdAt: new Date()
          }
        ]);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="mb-4 w-[350px] shadow-2xl rounded-2xl overflow-hidden bg-white border border-gray-200 flex flex-col"
            style={{ height: "500px" }}
          >
            {/* Header */}
            <div 
              style={{ backgroundColor: themeColor }}
              className="p-4 text-white flex justify-between items-center"
            >
              <div className="flex items-center space-x-2">
                <div className="bg-white/20 p-2 rounded-full">
                  <Sparkles size={16} />
                </div>
                <div>
                  <h3 className="font-semibold text-sm">AI Assistant</h3>
                  <p className="text-xs opacity-80">We typically reply instantly</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-1 hover:bg-white/20 rounded-md transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/50">
              {messages.map((msg) => (
                <div 
                  key={msg.id} 
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex max-w-[80%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'} items-end gap-2`}>
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0
                      ${msg.role === 'user' ? 'bg-gray-200 text-gray-600' : 'text-white'}`}
                      style={msg.role === 'model' ? { backgroundColor: themeColor } : {}}
                    >
                      {msg.role === 'user' ? <User size={12} /> : <Bot size={12} />}
                    </div>
                    <div 
                      className={`p-3 rounded-2xl text-sm ${
                        msg.role === 'user' 
                          ? 'bg-gray-100 text-gray-800 rounded-br-sm' 
                          : 'bg-white border border-gray-200 text-gray-800 rounded-bl-sm shadow-sm'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                   <div className="flex max-w-[80%] flex-row items-end gap-2">
                    <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 text-white" style={{ backgroundColor: themeColor }}>
                      <Bot size={12} />
                    </div>
                    <div className="py-3 px-4 rounded-2xl bg-white border border-gray-200 rounded-bl-sm shadow-sm flex items-center space-x-1">
                      <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                      <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                      <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></span>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-3 bg-white border-t border-gray-100">
              <div className="relative flex items-center">
                <input 
                  type="text" 
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Type your message..."
                  className="w-full pl-4 pr-10 py-3 bg-gray-100 border-transparent rounded-full text-sm focus:bg-white focus:border-gray-300 focus:ring-0 outline-none transition-all"
                />
                <button 
                  onClick={handleSend}
                  disabled={!inputValue.trim() || isLoading}
                  className="absolute right-1.5 p-2 rounded-full text-white disabled:opacity-50 transition-opacity"
                  style={{ backgroundColor: themeColor }}
                >
                  <Send size={14} className="ml-0.5" />
                </button>
              </div>
              <div className="text-center mt-2">
                <span className="text-[10px] text-gray-400 font-medium">Powered by Sherpa OSS</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{ backgroundColor: themeColor }}
        className="w-14 h-14 rounded-full shadow-lg flex items-center justify-center text-white hover:scale-105 transition-transform"
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
      </button>
    </div>
  );
}
