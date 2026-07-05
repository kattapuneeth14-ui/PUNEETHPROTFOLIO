"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[70vh] flex flex-col justify-center items-center text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-8xl sm:text-9xl font-extrabold tracking-tighter text-white mb-4 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/40">
          404
        </h1>
        <h2 className="text-2xl sm:text-3xl font-bold text-zinc-300 mb-6">
          Lost in the void
        </h2>
        <p className="text-lg text-zinc-400 max-w-md mx-auto mb-10">
          The page you are looking for doesn't exist or has been moved to another dimension.
        </p>
        
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-8 py-4 bg-white text-black font-semibold rounded-full hover:bg-zinc-200 transition-colors"
        >
          <ArrowLeft size={18} />
          <span>Return Home</span>
        </Link>
      </motion.div>
    </div>
  );
}
