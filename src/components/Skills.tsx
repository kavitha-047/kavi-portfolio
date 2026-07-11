"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion, useAnimation } from "framer-motion";
import { skillCategories } from "@/data/portfolioData";
import { Cpu, Database, Settings, Sparkles } from "lucide-react";

// Map icons to categories
const getCategoryIcon = (title: string) => {
  const lowercaseTitle = title.toLowerCase();
  if (lowercaseTitle.includes("front")) return <Cpu className="text-neonGreen" size={22} />;
  if (lowercaseTitle.includes("back") || lowercaseTitle.includes("db") || lowercaseTitle.includes("data")) 
    return <Database className="text-neonGreen" size={22} />;
  if (lowercaseTitle.includes("ai") || lowercaseTitle.includes("work")) 
    return <Sparkles className="text-neonGreen" size={22} />;
  return <Settings className="text-neonGreen" size={22} />;
};

function SkillBar({ name, level }: { name: string; level: number }) {
  const controls = useAnimation();
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const currentRef = ref.current;
    if (!currentRef) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(currentRef);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(currentRef);

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  useEffect(() => {
    if (inView) {
      controls.start({
        width: `${level}%`,
        transition: { duration: 1.5, ease: "easeOut" },
      });

      // Count animation
      let start = 0;
      const end = level;
      if (start === end) return;

      const duration = 1500; // ms
      const incrementTime = Math.abs(Math.floor(duration / end));

      const timer = setInterval(() => {
        start += 1;
        setCount(start);
        if (start >= end) {
          clearInterval(timer);
        }
      }, incrementTime);

      return () => clearInterval(timer);
    }
  }, [inView, controls, level]);

  return (
    <div ref={ref} className="space-y-2">
      <div className="flex justify-between items-center text-sm">
        <span className="text-gray-300 font-medium">{name}</span>
        <span className="text-neonGreen font-mono text-xs font-bold">{count}%</span>
      </div>
      <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden border border-white/5">
        <motion.div
          initial={{ width: 0 }}
          animate={controls}
          className="h-full bg-gradient-to-r from-neonGreen to-emerald-400 rounded-full shadow-[0_0_8px_#00FF66]"
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  } as const;

  const cardVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 100, damping: 20 },
    },
  } as const;

  return (
    <section id="skills" className="relative py-28 bg-black">
      {/* Background Glow Accent */}
      <div className="absolute bottom-1/4 right-0 w-[450px] h-[450px] bg-neonGreen/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 lg:px-10 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-mono font-bold tracking-[0.2em] text-neonGreen uppercase">
            Capability
          </span>
          <h2 className="text-4xl lg:text-6xl font-black text-white tracking-tight mt-2 mb-4">
            Technical <span className="text-neon-gradient">Skills</span>
          </h2>
          <p className="text-gray-500 text-sm max-w-lg mx-auto font-mono uppercase tracking-widest">
            A breakdown of my professional tools and expertise
          </p>
        </div>

        {/* Categories Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 gap-8"
        >
          {skillCategories.map((category) => (
            <motion.div
              key={category.title}
              variants={cardVariants}
              className="glass-card p-8 rounded-3xl border-white/5 hover:border-neonGreen/10 transition-all duration-300 relative group"
            >
              {/* Corner Glowing hover detail */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-neonGreen/[0.02] blur-[40px] pointer-events-none rounded-full group-hover:bg-neonGreen/[0.05] transition-all duration-500" />

              {/* Title & Icon Header */}
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 rounded-2xl bg-white/5 border border-white/10 group-hover:border-neonGreen/20 transition-all duration-300">
                  {getCategoryIcon(category.title)}
                </div>
                <h3 className="text-xl font-bold text-white tracking-tight">
                  {category.title}
                </h3>
              </div>

              {/* Skills Progress Lines */}
              <div className="space-y-6">
                {category.skills.map((skill) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
