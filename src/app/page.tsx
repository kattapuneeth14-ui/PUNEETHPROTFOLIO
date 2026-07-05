"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";
import MagneticButton from "@/components/ui/MagneticButton";

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[80vh] flex flex-col justify-center items-start">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full flex flex-col-reverse lg:flex-row items-start lg:items-center justify-between gap-12 lg:gap-8"
      >
        <div className="max-w-3xl flex-1">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-zinc-400 font-mono text-sm sm:text-base mb-4 tracking-wider uppercase"
          >
            Hi, I am
          </motion.p>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-5xl sm:text-7xl md:text-8xl font-extrabold tracking-tight text-white mb-6"
          >
            Katta Puneeth <br className="hidden sm:block" /> Rama Pavan.
          </motion.h1>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-2xl sm:text-3xl md:text-4xl font-bold text-zinc-300 mb-8"
          >
            AI • Computer Vision • Full Stack Developer
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-lg sm:text-xl text-zinc-400 leading-relaxed max-w-2xl mb-12"
          >
            Building intelligent software using Artificial Intelligence, Machine Learning, Computer Vision and immersive 3D web technologies.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex flex-wrap gap-4"
          >
            <MagneticButton>
              <Link
                href="/projects"
                className="group relative inline-flex items-center gap-2 px-8 py-4 bg-white text-black font-semibold rounded-full overflow-hidden transition-all hover:scale-105"
              >
                <span className="relative z-10">View Projects</span>
                <ArrowRight size={18} className="relative z-10 group-hover:translate-x-1 transition-transform" />
                <div className="absolute inset-0 bg-gradient-to-r from-zinc-200 to-white opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
            </MagneticButton>
            
            <MagneticButton>
              <Link
                href="https://github.com/kattapuneeth14-ui"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white/5 text-white font-semibold rounded-full border border-white/10 hover:bg-white/10 transition-colors"
              >
                <GithubIcon size={18} />
                <span>GitHub</span>
              </Link>
            </MagneticButton>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 shrink-0 lg:ml-8"
        >
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-white/20 to-white/5 blur-3xl opacity-50 animate-pulse" />
          <div className="relative w-full h-full rounded-3xl border border-white/10 overflow-hidden shadow-2xl">
            <Image 
              src="/puneeth.jpg" 
              alt="Puneeth Rama Pavan" 
              fill
              className="object-cover transition-transform duration-700 hover:scale-105"
              priority
            />
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
