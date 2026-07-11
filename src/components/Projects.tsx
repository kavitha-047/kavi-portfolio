"use client";

import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, ArrowRight } from "lucide-react";
import { Github } from "@/components/icons";
import { projectsData, ProjectItem } from "@/data/portfolioData";

interface ProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
}

export default function Projects({ onSelectProject }: ProjectsProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  } as const;

  const cardVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 80, damping: 20 },
    },
  } as const;

  return (
    <section id="projects" className="relative py-28 bg-black">
      {/* Background ambient glow */}
      <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-neonGreen/5 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-[450px] h-[450px] bg-emerald-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 lg:px-10 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <span className="text-xs font-mono font-bold tracking-[0.2em] text-neonGreen uppercase">
            Portfolio
          </span>
          <h2 className="text-4xl lg:text-6xl font-black text-white tracking-tight mt-2 mb-4">
            Featured <span className="text-neon-gradient">Works</span>
          </h2>
          <p className="text-gray-500 text-sm max-w-lg mx-auto font-mono uppercase tracking-widest">
            A selective exhibition of engineering and design
          </p>
        </div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 gap-8 lg:gap-12"
        >
          {projectsData.map((project) => (
            <motion.div
              key={project.id}
              variants={cardVariants}
              className="glass-card rounded-[2rem] overflow-hidden group hover:border-neonGreen/30 hover:shadow-neon transition-all duration-500 flex flex-col h-full cursor-pointer"
              onClick={() => onSelectProject(project)}
            >
              {/* Aspect Ratio Image Container */}
              <div className="relative aspect-video w-full overflow-hidden bg-black/40 border-b border-white/5">
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent z-10 transition-opacity duration-300" />
                
                {/* Fallback support for project images */}
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 select-none"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800";
                  }}
                />

                {/* Floating Tags */}
                <div className="absolute top-6 left-6 z-20 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-black/60 backdrop-blur-md text-white text-[10px] font-mono uppercase tracking-wider rounded-lg border border-white/10"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action Indicator Overlay */}
                <div className="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40 backdrop-blur-[2px]">
                  <span className="px-5 py-2.5 rounded-full bg-neonGreen text-black text-xs font-bold uppercase tracking-wider shadow-neon">
                    View Case Study
                  </span>
                </div>
              </div>

              {/* Text Card Content */}
              <div className="p-8 flex flex-col flex-1">
                <h3 className="text-2xl font-black text-white group-hover:text-neonGreen transition-colors duration-300 mb-3 uppercase tracking-tight">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-8 flex-1 font-sans">
                  {project.description}
                </p>

                {/* Links / Case Study button */}
                <div className="flex gap-4 items-center pt-4 border-t border-white/5" onClick={(e) => e.stopPropagation()}>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-3 px-4 rounded-xl bg-neonGreen/10 border border-neonGreen/20 text-neonGreen hover:bg-neonGreen hover:text-black transition-all duration-300 text-center text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2"
                  >
                    <span>Live Demo</span>
                    <ExternalLink size={14} />
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3 px-4 rounded-xl bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:border-white/20 transition-all duration-300 text-center text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2"
                    aria-label="View Source on GitHub"
                  >
                    <Github size={16} />
                  </a>
                  <button
                    onClick={() => onSelectProject(project)}
                    className="py-3 px-3 rounded-xl bg-white/5 border border-white/10 text-neonGreen hover:bg-neonGreen/10 transition-all duration-300"
                    aria-label="View Project Details"
                  >
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
