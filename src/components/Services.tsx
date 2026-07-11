"use client";

import React from "react";
import { motion } from "framer-motion";
import { Layout, Sparkles, Globe, Brain } from "lucide-react";
import { servicesData, ServiceItem } from "@/data/portfolioData";

const getServiceIcon = (iconName: ServiceItem["iconName"]) => {
  switch (iconName) {
    case "Layout":
      return <Layout className="text-neonGreen" size={24} />;
    case "Sparkles":
      return <Sparkles className="text-neonGreen" size={24} />;
    case "Globe":
      return <Globe className="text-neonGreen" size={24} />;
    case "Brain":
      return <Brain className="text-neonGreen" size={24} />;
    default:
      return <Sparkles className="text-neonGreen" size={24} />;
  }
};

export default function Services() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  } as const;

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 100, damping: 20 },
    },
  } as const;

  return (
    <section id="services" className="relative py-28 bg-black">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-neonGreen/5 rounded-full blur-[140px] pointer-events-none animate-pulse-slow" />

      <div className="max-w-6xl mx-auto px-6 lg:px-10 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <span className="text-xs font-mono font-bold tracking-[0.2em] text-neonGreen uppercase">
            Solutions
          </span>
          <h2 className="text-4xl lg:text-6xl font-black text-white tracking-tight mt-2 mb-4">
            Services <span className="text-neon-gradient">Offered</span>
          </h2>
          <p className="text-gray-500 text-sm max-w-lg mx-auto font-mono uppercase tracking-widest">
            Fostering digital growth through engineering excellence
          </p>
        </div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
        >
          {servicesData.map((service) => (
            <motion.div
              key={service.id}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="glass-card p-8 rounded-3xl border-white/5 hover:border-neonGreen/20 hover:shadow-neon transition-all duration-300 relative group flex flex-col justify-between overflow-hidden"
            >
              {/* Card Hover back glow */}
              <div className="absolute inset-0 bg-gradient-to-tr from-neonGreen/0 via-neonGreen/[0.005] to-neonGreen/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div>
                {/* Icon box */}
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 group-hover:border-neonGreen/30 transition-all duration-300 w-fit mb-8 shadow-inner">
                  {getServiceIcon(service.iconName)}
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-white mb-4 uppercase tracking-tight group-hover:text-neonGreen transition-colors duration-300">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 text-sm leading-relaxed font-sans">
                  {service.description}
                </p>
              </div>

              {/* Glowing Corner Accents */}
              <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-neonGreen/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-neonGreen/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
