"use client";

import React from "react";
import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Calendar, ArrowUpRight } from "lucide-react";
import { journeyData, JourneyItem } from "@/data/portfolioData";

export default function Experience() {
  const getIcon = (type: JourneyItem["type"]) => {
    switch (type) {
      case "Internship":
        return <Briefcase className="text-neonGreen" size={18} />;
      case "Education":
        return <GraduationCap className="text-neonGreen" size={18} />;
      default:
        return <Calendar className="text-neonGreen" size={18} />;
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  } as const;

  const itemVariants = {
    hidden: { x: -30, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 80, damping: 20 },
    },
  } as const;

  return (
    <section id="experience" className="relative py-28 bg-black">
      {/* Ambient background glows */}
      <div className="absolute top-1/2 left-0 w-[350px] h-[350px] bg-neonGreen/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <span className="text-xs font-mono font-bold tracking-[0.2em] text-neonGreen uppercase">
            Milestones
          </span>
          <h2 className="text-4xl lg:text-6xl font-black text-white tracking-tight mt-2 mb-4">
            Learning <span className="text-neon-gradient">& Journey</span>
          </h2>
          <p className="text-gray-500 text-sm font-mono uppercase tracking-widest">
            A timeline of my professional growth
          </p>
        </div>

        {/* Timeline Path */}
        <div className="relative border-l border-white/10 pl-6 md:pl-10 ml-4 md:ml-6 space-y-12">
          {/* Vertical Glowing Light Tube */}
          <div className="absolute top-0 bottom-0 left-0 w-[1px] bg-gradient-to-b from-neonGreen via-emerald-500 to-transparent shadow-[0_0_10px_#00FF66]" />

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-12"
          >
            {journeyData.map((item) => (
              <motion.div
                key={item.id}
                variants={itemVariants}
                className="relative group"
              >
                {/* Timeline circular node */}
                <div className="absolute -left-[31px] md:-left-[47px] top-1.5 w-6 h-6 rounded-full bg-black border border-white/10 flex items-center justify-center z-10 group-hover:border-neonGreen group-hover:shadow-[0_0_10px_#00FF66] transition-all duration-300">
                  <div className="w-2.5 h-2.5 rounded-full bg-white/20 group-hover:bg-neonGreen transition-colors" />
                </div>

                {/* Card Container */}
                <div className="glass-card p-6 md:p-8 rounded-3xl border-white/5 hover:border-neonGreen/10 hover:shadow-[0_0_20px_rgba(0,255,102,0.03)] transition-all duration-300 relative overflow-hidden">
                  {/* Subtle Ambient Card glow */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-neonGreen/[0.01] blur-2xl pointer-events-none" />

                  {/* Header Details */}
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                        {getIcon(item.type)}
                      </div>
                      <div>
                        <span className="text-xs font-mono font-bold tracking-wider text-neonGreen uppercase block">
                          {item.type}
                        </span>
                        <span className="text-[10px] text-gray-500 font-mono">
                          {item.year}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Title & Organization */}
                  <h3 className="text-xl md:text-2xl font-black text-white mb-1 uppercase tracking-tight">
                    {item.title}
                  </h3>
                  <h4 className="text-gray-400 font-bold text-sm mb-4">
                    {item.company}
                  </h4>

                  {/* Description */}
                  <p className="text-gray-400 text-sm leading-relaxed mb-6 font-sans">
                    {item.description}
                  </p>

                  {/* View Credential Action button */}
                  {item.credentialLink && item.credentialLink !== "#" && (
                    <a
                      href={item.credentialLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-bold text-neonGreen hover:text-white uppercase tracking-wider transition-colors duration-300 focus:outline-none"
                    >
                      <span>View Credential</span>
                      <ArrowUpRight size={14} />
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
