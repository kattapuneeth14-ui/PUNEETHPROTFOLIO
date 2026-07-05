"use client";

import { motion } from "framer-motion";
import { Send, Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    
    const formData = new FormData(e.currentTarget);
    formData.append("access_key", "YOUR_WEB3FORMS_ACCESS_KEY"); // Replace with actual key later

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        setStatus("success");
        e.currentTarget.reset();
      } else {
        setStatus("idle");
      }
    } catch (error) {
      setStatus("idle");
    }

    setTimeout(() => setStatus("idle"), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mb-16"
      >
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
          Get in Touch
        </h1>
        <p className="text-xl text-zinc-400 max-w-2xl">
          Interested in collaborating or have a question? I'd love to hear from you.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
        
        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-8"
        >
          <div className="flex items-start gap-4">
            <div className="p-3 bg-white/5 border border-white/10 rounded-xl text-white">
              <Mail size={24} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white mb-1">Email</h3>
              <p className="text-zinc-400">kattapuneeth14@gmail.com</p>
              <p className="text-sm text-zinc-500 mt-1">I usually respond within 24 hours.</p>
            </div>
          </div>
          
          <div className="flex items-start gap-4">
            <div className="p-3 bg-white/5 border border-white/10 rounded-xl text-white">
              <Phone size={24} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white mb-1">Mobile</h3>
              <p className="text-zinc-400">8074934834</p>
              <p className="text-sm text-zinc-500 mt-1">Feel free to call or text me directly.</p>
            </div>
          </div>
          
          <div className="flex items-start gap-4">
            <div className="p-3 bg-white/5 border border-white/10 rounded-xl text-white">
              <MapPin size={24} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white mb-1">Location</h3>
              <p className="text-zinc-400">Vijayawada & Kakinada</p>
              <p className="text-sm text-zinc-500 mt-1">Available for freelance and full-time opportunities.</p>
            </div>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <form onSubmit={handleSubmit} className="glass p-6 sm:p-8 rounded-2xl space-y-6">
            <div className="space-y-2">
              <label htmlFor="name" className="block text-sm font-medium text-zinc-300">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                required
                className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-white/30 text-white transition-all placeholder:text-zinc-600"
                placeholder="John Doe"
              />
            </div>
            
            <div className="space-y-2">
              <label htmlFor="email" className="block text-sm font-medium text-zinc-300">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                required
                className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-white/30 text-white transition-all placeholder:text-zinc-600"
                placeholder="john@example.com"
              />
            </div>
            
            <div className="space-y-2">
              <label htmlFor="message" className="block text-sm font-medium text-zinc-300">Message</label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-white/30 text-white transition-all placeholder:text-zinc-600 resize-none"
                placeholder="How can I help you?"
              />
            </div>
            
            <button
              type="submit"
              disabled={status === "loading" || status === "success"}
              className="w-full py-4 bg-white text-black font-bold rounded-lg hover:bg-zinc-200 transition-colors flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {status === "idle" && (
                <>
                  <span>Send Message</span>
                  <Send size={18} />
                </>
              )}
              {status === "loading" && <span>Sending...</span>}
              {status === "success" && <span>Message Sent!</span>}
            </button>
          </form>
        </motion.div>
        
      </div>
    </div>
  );
}
