"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { GithubIcon } from "./Icons";
import { useState } from "react";
import ProjectImageGlitch from "../canvas/ProjectImageGlitch";

interface ProjectProps {
  title: string;
  description: string;
  github?: string;
  live?: string;
  tags: string[];
  delay?: number;
}

export default function ProjectCard({ title, description, github, live, tags, delay = 0 }: ProjectProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="glass rounded-2xl p-6 sm:p-8 flex flex-col h-full hover:bg-white/10 transition-colors group relative overflow-hidden"
    >
      <ProjectImageGlitch isHovered={isHovered} />
      
      <div className="flex-grow relative z-10">
        <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-zinc-200 transition-colors">
          {title}
        </h3>
        <p className="text-zinc-400 mb-6 leading-relaxed">
          {description}
        </p>
        <div className="flex flex-wrap gap-2 mb-8">
          {tags.map((tag) => (
            <span
              key={tag}
              className="text-xs font-mono px-3 py-1 bg-white/10 text-zinc-300 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
      
      <div className="flex gap-4 mt-auto pt-4 border-t border-white/10 relative z-10">
        {github && (
          <Link
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm font-semibold text-zinc-300 hover:text-white transition-colors"
          >
            <GithubIcon size={16} />
            <span>GitHub</span>
          </Link>
        )}
        {live && (
          <Link
            href={live}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm font-semibold text-zinc-300 hover:text-white transition-colors"
          >
            <ExternalLink size={16} />
            <span>Live Demo</span>
          </Link>
        )}
      </div>
    </motion.div>
  );
}
