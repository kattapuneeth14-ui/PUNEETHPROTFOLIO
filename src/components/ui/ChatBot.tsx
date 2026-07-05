"use client";

import { useChat } from "@ai-sdk/react";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Bot, User } from "lucide-react";

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const { messages, sendMessage, status, error } = useChat();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const isLoading = status === "submitted" || status === "streaming";

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedInput = input.trim();
    if (!trimmedInput || isLoading) return;

    void sendMessage({ text: trimmedInput });
    setInput("");
  };

  const getMessageText = (message: (typeof messages)[number]) =>
    message.parts
      .filter((part) => part.type === "text")
      .map((part) => part.text)
      .join("");

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-24 right-4 sm:right-8 w-[90vw] sm:w-[400px] h-[500px] max-h-[70vh] z-[90] glass border border-white/10 rounded-2xl overflow-hidden flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="px-4 py-3 border-b border-white/10 bg-white/5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Bot className="text-blue-400" size={20} />
                <div>
                  <h3 className="text-white font-semibold text-sm">Puneeth&apos;s AI</h3>
                  <p className="text-xs text-green-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                    Online
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-zinc-400 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-black/20">
              {messages.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center text-zinc-500">
                  <Bot size={40} className="mb-2 opacity-50" />
                  <p className="text-sm">Hi! I&apos;m Puneeth&apos;s AI assistant.</p>
                  <p className="text-xs mt-1">Ask me anything about his skills or projects.</p>
                </div>
              ) : (
                messages.map((m) => {
                  const messageText = getMessageText(m);

                  if (!messageText) return null;

                  return (
                    <div
                      key={m.id}
                      className={`flex items-start gap-2 max-w-[85%] ${
                        m.role === "user" ? "ml-auto flex-row-reverse" : ""
                      }`}
                    >
                      <div
                        className={`p-1.5 rounded-md shrink-0 ${
                          m.role === "user" ? "bg-white/10" : "bg-blue-500/20 text-blue-400"
                        }`}
                      >
                        {m.role === "user" ? <User size={14} /> : <Bot size={14} />}
                      </div>
                      <div
                        className={`text-sm px-3 py-2 rounded-2xl whitespace-pre-wrap ${
                          m.role === "user"
                            ? "bg-white text-black rounded-tr-sm"
                            : "bg-white/10 text-zinc-200 rounded-tl-sm"
                        }`}
                      >
                        {messageText}
                      </div>
                    </div>
                  );
                })
              )}
              {isLoading && (
                <div className="flex items-start gap-2">
                  <div className="p-1.5 rounded-md shrink-0 bg-blue-500/20 text-blue-400">
                    <Bot size={14} />
                  </div>
                  <div className="text-sm px-4 py-3 bg-white/10 text-zinc-200 rounded-2xl rounded-tl-sm flex gap-1 items-center">
                    <span className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}
              {error && (
                <div className="text-xs text-red-400 text-center p-2 bg-red-400/10 rounded-lg border border-red-400/20">
                  {error.message.includes("GOOGLE_GENERATIVE_AI_API_KEY") 
                    ? "Chatbot requires an API Key in .env.local to function." 
                    : "Something went wrong. Please try again."}
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form onSubmit={handleSubmit} className="p-3 bg-black/40 border-t border-white/10 flex gap-2">
              <input
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask a question..."
                className="flex-1 bg-white/5 border border-white/10 rounded-full px-4 py-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-white/30 placeholder:text-zinc-500"
              />
              <button
                type="submit"
                disabled={isLoading || !input?.trim()}
                className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-black hover:bg-zinc-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send size={16} className="ml-1" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-4 sm:right-8 w-14 h-14 bg-white rounded-full shadow-2xl flex items-center justify-center text-black z-[90] hover:bg-zinc-200 transition-colors"
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
      </motion.button>
    </>
  );
}
