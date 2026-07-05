"use client";

import { motion } from "framer-motion";
import ProjectCard from "@/components/ui/ProjectCard";

const projects = [
  {
    title: "GestureCAD",
    description: "Real-time gesture-controlled graphics editor using Python, OpenCV and MediaPipe.",
    github: "https://github.com/kattapuneeth14-ui/GestureCAD",
    tags: ["Python", "OpenCV", "MediaPipe", "Computer Vision"],
  },
  {
    title: "Digital TwinCity",
    description: "Interactive 3D digital twin built with React, Three.js and React Three Fiber.",
    live: "https://twin-city-black.vercel.app/",
    tags: ["React", "Three.js", "React Three Fiber", "Web3D"],
  },
  {
    title: "Heart Disease Prediction",
    description: "Machine Learning application for heart disease prediction using Python and Scikit-learn.",
    github: "https://github.com/kattapuneeth14-ui/heart-disease-prediction-ml",
    tags: ["Python", "Machine Learning", "Scikit-learn"],
  }
];

export default function Projects() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="mb-16"
      >
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
          Featured Projects
        </h1>
        <p className="text-xl text-zinc-400 max-w-2xl">
          A selection of my recent work in Artificial Intelligence, Computer Vision, and Full Stack Development.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
          >
            <ProjectCard {...project} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
