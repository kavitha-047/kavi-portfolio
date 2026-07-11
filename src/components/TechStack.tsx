"use client";

import React from "react";
import { techStackLogos } from "@/data/portfolioData";

export default function TechStack() {
  // Duplicate list to ensure seamless looping in the marquee
  const doubleLogos = [...techStackLogos, ...techStackLogos, ...techStackLogos];

  return (
    <section id="tech-stack" className="relative py-20 overflow-hidden bg-black border-y border-white/5">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[150px] bg-neonGreen/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="w-full relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12 px-6">
          <span className="text-xs font-mono font-bold tracking-[0.2em] text-neonGreen uppercase">
            Core Engine
          </span>
          <h3 className="text-2xl lg:text-3xl font-black text-white mt-1 uppercase tracking-wider">
            Technology Stack
          </h3>
        </div>

        {/* Marquee Row */}
        <div className="flex overflow-x-hidden relative w-full py-4 mask-marquee">
          {/* Shadow Gradients to fade edges */}
          <div className="absolute top-0 bottom-0 left-0 w-24 bg-gradient-to-r from-black to-transparent z-20 pointer-events-none" />
          <div className="absolute top-0 bottom-0 right-0 w-24 bg-gradient-to-l from-black to-transparent z-20 pointer-events-none" />

          {/* Marquee Inner Track */}
          <div className="flex gap-6 animate-marquee whitespace-nowrap min-w-full">
            {doubleLogos.map((tech, index) => (
              <div
                key={`${tech.name}-${index}`}
                className="inline-flex items-center gap-4 px-6 py-4 rounded-2xl glass-card border-white/5 hover:border-neonGreen/30 hover:bg-neonGreen/[0.02] hover:-translate-y-1 transition-all duration-300 cursor-pointer group shadow-[0_0_15px_rgba(0,0,0,0.5)] select-none shrink-0"
              >
                {/* Logo Frame */}
                <div className="w-10 h-10 relative flex items-center justify-center">
                  <div className="absolute inset-0 bg-neonGreen/10 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full" />
                  <img
                    src={tech.icon}
                    alt={tech.name}
                    className="w-8 h-8 object-contain relative z-10 filter grayscale group-hover:grayscale-0 transition-all duration-500"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = "none";
                    }}
                  />
                </div>
                {/* Tech Name */}
                <span className="text-gray-400 group-hover:text-white font-mono text-sm uppercase tracking-wider transition-colors duration-300">
                  {tech.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* CSS overlay support for faded edges */}
      <style jsx global>{`
        .mask-marquee {
          mask-image: linear-gradient(to right, transparent, black 15%, black 85%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, black 15%, black 85%, transparent);
        }
      `}</style>
    </section>
  );
}
