"use client";

import React from "react";
import { motion } from "framer-motion";
import { Terminal, Code, Lightbulb } from "lucide-react";
import { personalInfo } from "@/data/portfolioData";

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  } as const;

  const itemVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 80, damping: 20 },
    },
  } as const;

  return (
    <section
      id="about"
      className="relative py-28 overflow-hidden bg-black border-y border-white/5"
    >
      {/* Glow effect */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[350px] h-[350px] bg-neonGreen/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 lg:px-10 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-12 gap-12 lg:gap-20 items-center"
        >
          {/* Left Column: Image Card */}
          <motion.div
            variants={itemVariants}
            className="md:col-span-5 flex justify-center md:justify-start"
          >
            <div className="relative w-full max-w-[340px] aspect-[4/5] rounded-[2.5rem] group cursor-pointer">
              {/* Spinning Accent Border */}
              <div className="absolute inset-0 border border-neonGreen/20 rounded-[2.5rem] scale-105 pointer-events-none group-hover:scale-110 group-hover:border-neonGreen/50 transition-all duration-500" />
              <div className="absolute inset-0 border border-dashed border-white/10 rounded-[2.5rem] scale-110 pointer-events-none group-hover:-rotate-3 transition-transform duration-700" />

              {/* Photo Box Container */}
              <div className="w-full h-full rounded-[2.5rem] overflow-hidden bg-darkBg-card border border-white/10 p-1.5 relative z-10 shadow-2xl group-hover:shadow-[0_0_30px_rgba(0,255,102,0.15)] transition-all duration-500">
                {/* Overlay reflection glow */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent z-20" />
                
                {/* Fallback image handle */}
                <img
                  src={personalInfo.photo}
                  alt={personalInfo.name}
                  className="w-full h-full object-cover rounded-[2.2rem] group-hover:scale-105 transition-transform duration-700 select-none"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600";
                  }}
                />

                {/* Floating details inside photo container */}
                <div className="absolute bottom-6 left-6 right-6 z-30 flex flex-col gap-1">
                  <span className="text-white text-xl font-bold tracking-tight">{personalInfo.name}</span>
                  <span className="text-neonGreen text-xs font-mono uppercase tracking-widest">{personalInfo.subtitle}</span>
                </div>
              </div>

              {/* Glowing Ambient Dot */}
              <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-neonGreen blur-md opacity-30 group-hover:opacity-70 group-hover:scale-125 transition-all duration-500" />
            </div>
          </motion.div>

          {/* Right Column: Bio Details */}
          <motion.div
            variants={itemVariants}
            className="md:col-span-7 flex flex-col justify-center"
          >
            <span className="text-xs font-mono font-bold tracking-[0.2em] text-neonGreen uppercase mb-3">
              About Me
            </span>
            <h3 className="text-3xl lg:text-5xl font-black text-white tracking-tight mb-8">
              Bridging Aesthetics <br />
              <span className="text-neon-gradient">With Technical Logic</span>
            </h3>

            <p className="text-gray-400 text-base md:text-lg leading-relaxed mb-8 font-sans">
              {personalInfo.aboutText}
            </p>

            {/* Focus Quote Box */}
            <div className="glass-card p-6 rounded-2xl border-l-2 border-neonGreen mb-10 relative overflow-hidden group">
              {/* Background Glow */}
              <div className="absolute inset-0 bg-neonGreen/[0.01] pointer-events-none" />
              <div className="flex gap-4">
                <Terminal className="text-neonGreen shrink-0 mt-1" size={20} />
                <p className="text-gray-200 italic font-mono text-sm leading-relaxed">
                  &quot;{personalInfo.focusQuote}&quot;
                </p>
              </div>
            </div>

            {/* Metrics Blocks */}
            <div className="grid grid-cols-2 gap-4">
              <div className="glass-card p-5 rounded-2xl border-white/5 hover:border-neonGreen/10 hover:bg-white/[0.01] transition-all duration-300">
                <Code className="text-neonGreen mb-3" size={20} />
                <h4 className="text-white text-base font-bold mb-1">Modern Codebases</h4>
                <p className="text-gray-500 text-xs leading-relaxed">Implementing React / Next.js SPA architectures and state systems.</p>
              </div>
              <div className="glass-card p-5 rounded-2xl border-white/5 hover:border-neonGreen/10 hover:bg-white/[0.01] transition-all duration-300">
                <Lightbulb className="text-neonGreen mb-3" size={20} />
                <h4 className="text-white text-base font-bold mb-1">Intuitive UI/UX</h4>
                <p className="text-gray-500 text-xs leading-relaxed">Focusing on responsiveness, smooth scroll dynamics, and micro-animations.</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
