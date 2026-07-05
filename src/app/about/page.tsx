"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award, Clock, GitCommit } from "lucide-react";
import { useState, useEffect } from "react";

const skills = [
  "Python", "Java", "React", "FastAPI", "Node.js", 
  "OpenCV", "MediaPipe", "PyTorch", "TensorFlow", 
  "Three.js", "Tailwind CSS", "Git", "GitHub"
];

export default function About() {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString('en-US', { timeZone: 'Asia/Kolkata' }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
        
        {/* Bio Section */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white mb-8">
            About Me
          </h1>
          <div className="prose prose-invert prose-lg text-zinc-400">
            <p className="mb-6 leading-relaxed">
              I am a passionate Software Engineer specializing in Artificial Intelligence, Computer Vision, and Full Stack Development. I love building intelligent, scalable, and immersive applications that push the boundaries of what is possible on the web and beyond.
            </p>
            <p className="mb-6 leading-relaxed">
              With a strong foundation in both machine learning models and modern web technologies, I bridge the gap between complex algorithms and beautiful, intuitive user interfaces.
            </p>
            <p className="leading-relaxed">
              Whether it is detecting hand gestures in real-time or rendering an entire digital twin campus in 3D, I am driven by curiosity and the thrill of solving hard problems.
            </p>
          </div>

        </motion.div>

        {/* Skills Section */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-8">
            Skills & Technologies
          </h2>
          <div className="flex flex-wrap gap-3">
            {skills.map((skill, index) => (
              <motion.div
                key={skill}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.1 + index * 0.05 }}
                className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-zinc-300 font-medium hover:bg-white/10 hover:border-white/20 transition-all cursor-default"
              >
                {skill}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Education & Certifications Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 mt-16 lg:mt-24">
        
        {/* Education Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-white/10 rounded-lg text-white">
              <GraduationCap size={24} />
            </div>
            <h2 className="text-2xl font-bold text-white">Education</h2>
          </div>
          
          <div className="relative border-l border-white/10 ml-6 pl-8 py-2 space-y-8">
            <div className="relative">
              <div className="absolute -left-[41px] top-1 w-4 h-4 bg-black border-2 border-white/30 rounded-full" />
              <h3 className="text-xl font-bold text-white">B.Tech in Computer Science & Engineering (Data Analytics)</h3>
              <p className="text-zinc-400 font-mono text-sm mb-4">VIT-AP University •  Graduation: 2028</p>
              <div className="text-zinc-400 leading-relaxed space-y-2">
                <p><span className="font-semibold text-white">Name:</span> Katta Puneeth Rama Pavan</p>
                <p><span className="font-semibold text-white">CGPA:</span> 7.7/10</p>
                <p><span className="font-semibold text-white">Relevant Coursework:</span> Data Structures and algorithms , AI , Computer Vision, Oops (java),Data Warehousing & Data Mining</p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Certifications Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-white/10 rounded-lg text-white">
              <Award size={24} />
            </div>
            <h2 className="text-2xl font-bold text-white">Certifications</h2>
          </div>
          
          <div className="relative border-l border-white/10 ml-6 pl-8 py-2 space-y-12">
            <div className="relative">
              <div className="absolute -left-[41px] top-1 w-4 h-4 bg-black border-2 border-white/30 rounded-full" />
              <h3 className="text-lg font-bold text-white">Analog Circuit Design Challenge</h3>
              <p className="text-zinc-400 font-mono text-sm mb-2">IIT Madras • Shaastra 2025</p>
              <p className="text-zinc-400 leading-relaxed text-sm">
                Received a Certificate of Participation from the Indian Institute of Technology Madras during Shaastra 2025 for participating in the Analog Circuit Design Challenge.
              </p>
            </div>

            <div className="relative">
              <div className="absolute -left-[41px] top-1 w-4 h-4 bg-black border-2 border-white/30 rounded-full" />
              <h3 className="text-lg font-bold text-white">Global Goals Hackathon</h3>
              <p className="text-zinc-400 font-mono text-sm mb-2">AIESEC in Amaravathi</p>
              <p className="text-zinc-400 leading-relaxed text-sm">
                Awarded a participation certificate from the Global Goals Hackathon conducted by AIESEC in Amaravathi.
              </p>
            </div>
          </div>
        </motion.section>
        
      </div>

      {/* Live Widget Row */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="mt-16 lg:mt-24 p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm grid grid-cols-1 sm:grid-cols-2 gap-6"
      >
        <div className="flex items-center gap-4">
          <div className="p-3 bg-black/50 rounded-xl">
            <Clock className="text-zinc-400" size={24} />
          </div>
          <div>
            <p className="text-sm text-zinc-500 font-medium">Local Time in Amaravathi</p>
            <p className="text-xl font-mono text-white tracking-wider">{time || "Loading..."}</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="p-3 bg-black/50 rounded-xl">
            <GitCommit className="text-zinc-400" size={24} />
          </div>
          <div>
            <p className="text-sm text-zinc-500 font-medium">GitHub Status</p>
            <p className="text-xl font-mono text-white tracking-wider text-green-400">Coding daily.</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
