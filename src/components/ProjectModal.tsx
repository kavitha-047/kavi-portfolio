"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Check, AlertCircle } from "lucide-react";
import { Github } from "@/components/icons";
import { ProjectItem } from "@/data/portfolioData";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  // Disable body scroll when modal is active
  useEffect(() => {
    if (project) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [project]);

  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-10">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/90 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 30 }}
            transition={{ type: "spring", damping: 25, stiffness: 180 }}
            className="relative w-full max-w-4xl max-h-[85vh] overflow-y-auto rounded-3xl border border-white/10 bg-darkBg-card/95 shadow-2xl flex flex-col scrollbar-thin"
          >
            {/* Header Banner */}
            <div className="relative aspect-video md:aspect-[21/9] w-full overflow-hidden bg-black/40 border-b border-white/10">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover select-none"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-darkBg-card via-black/30 to-transparent" />

              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-6 right-6 p-2 rounded-full bg-black/60 border border-white/15 text-white hover:text-neonGreen hover:border-neonGreen/30 transition-all duration-300 z-30 focus:outline-none"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>

              {/* Title Overlay */}
              <div className="absolute bottom-6 left-6 right-6 z-20">
                <h3 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tight mb-2">
                  {project.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 rounded-md bg-neonGreen/10 border border-neonGreen/20 text-neonGreen text-[10px] font-mono uppercase tracking-wider"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Body Content */}
            <div className="p-8 md:p-10 grid md:grid-cols-12 gap-8 md:gap-12 relative z-10">
              {/* Left Main Column: Story */}
              <div className="md:col-span-8 space-y-8">
                {/* Description */}
                <div>
                  <h4 className="text-gray-500 font-mono text-[10px] uppercase tracking-widest mb-3">
                    Project Overview
                  </h4>
                  <p className="text-gray-300 text-base leading-relaxed font-sans">
                    {project.longDescription}
                  </p>
                </div>

                {/* Features List */}
                <div>
                  <h4 className="text-gray-500 font-mono text-[10px] uppercase tracking-widest mb-4">
                    Key Features
                  </h4>
                  <ul className="space-y-3.5">
                    {project.features.map((feature, i) => (
                      <li key={i} className="flex gap-3 text-sm text-gray-300 leading-relaxed font-sans">
                        <Check className="text-neonGreen shrink-0 mt-0.5" size={16} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right Side Info Box */}
              <div className="md:col-span-4 space-y-6">
                {/* Specs Box */}
                <div className="glass-card p-6 rounded-2xl border-white/5 space-y-4">
                  <h5 className="text-white text-sm font-bold uppercase tracking-wide border-b border-white/5 pb-2">
                    Case Specifications
                  </h5>
                  <div>
                    <span className="text-[10px] font-mono text-gray-500 block uppercase">Role</span>
                    <span className="text-xs text-gray-200">Frontend Developer</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-gray-500 block uppercase">Context</span>
                    <span className="text-xs text-gray-200">Personal & Internship Builds</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-gray-500 block uppercase">Deployment</span>
                    <span className="text-xs text-gray-200 font-mono">Netlify / Vercel</span>
                  </div>
                </div>

                {/* Challenges Block */}
                <div className="glass-card p-6 rounded-2xl border-neonGreen/10 bg-neonGreen/[0.01] relative overflow-hidden group">
                  <div className="flex gap-3 mb-3">
                    <AlertCircle className="text-neonGreen shrink-0" size={18} />
                    <h5 className="text-white text-sm font-bold uppercase tracking-wide">
                      Core Challenge
                    </h5>
                  </div>
                  <p className="text-gray-400 text-xs leading-relaxed font-sans">
                    {project.challenges}
                  </p>
                </div>

                {/* External Action Links */}
                <div className="space-y-3 pt-4">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 px-4 rounded-xl bg-neonGreen text-black font-bold text-xs uppercase tracking-wider transition-all duration-300 text-center flex items-center justify-center gap-2 hover:bg-white hover:shadow-neon"
                  >
                    <span>Launch Live App</span>
                    <ExternalLink size={14} />
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 px-4 rounded-xl bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:text-neonGreen hover:border-neonGreen/30 transition-all duration-300 text-center flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-wider"
                  >
                    <span>View Repository</span>
                    <Github size={16} />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
