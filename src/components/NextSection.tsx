"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";

export default function NextSection() {
  const dummyProjects = [
    {
      title: "I love PDF",
      description: "A web-based PDF utility application that allows users to merge and split documents seamlessly.",
      tags: ["React", "Tailwind", "Firebase"],
    },
    {
      title: "Plantee",
      description: "A responsive plant care web app that helps users explore plant species and watering tips.",
      tags: ["Supabase", "JavaScript", "Framer Motion"],
    },
    {
      title: "Client-Portfolio",
      description: "A modern and responsive portfolio website created for client branding and assets showcase.",
      tags: ["Netlify", "React", "Framer Motion"],
    },
  ];

  return (
    <section className="relative py-32 bg-black z-10 border-t border-white/5">
      {/* Background glow spot */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-neonGreen/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 lg:px-10 relative z-10">
        {/* Header */}
        <div className="mb-16">
          <span className="text-xs font-mono font-bold tracking-[0.2em] text-neonGreen uppercase block mb-3">
            Hand-off Section
          </span>
          <h3 className="text-3xl lg:text-5xl font-black text-white tracking-tight uppercase">
            Featured <span className="text-neon-gradient">Projects</span>
          </h3>
        </div>

        {/* 3-Card Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {dummyProjects.map((project, index) => (
            <div
              key={index}
              className="glass-card p-8 rounded-3xl border-white/5 hover:border-neonGreen/20 transition-all duration-300 relative group flex flex-col justify-between cursor-pointer"
            >
              <div>
                {/* Title */}
                <div className="flex justify-between items-start gap-4 mb-4">
                  <h4 className="text-xl font-bold text-white uppercase tracking-tight group-hover:text-neonGreen transition-colors duration-300">
                    {project.title}
                  </h4>
                  <ArrowUpRight className="text-gray-500 group-hover:text-neonGreen group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" size={18} />
                </div>
                {/* Description */}
                <p className="text-gray-400 text-sm leading-relaxed mb-8">
                  {project.description}
                </p>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-0.5 rounded-md bg-white/5 border border-white/10 text-gray-400 text-[10px] font-mono"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
