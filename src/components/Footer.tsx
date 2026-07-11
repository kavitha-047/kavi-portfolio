"use client";

import React from "react";
import { ArrowUp, Mail } from "lucide-react";
import { Github, Linkedin } from "@/components/icons";
import { personalInfo } from "@/data/portfolioData";

export default function Footer() {
  const handleScrollToTop = () => {
    const element = document.getElementById("home");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative py-12 bg-black border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6 lg:px-10 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
        
        {/* Left Column: Logo & Copyright */}
        <div className="flex flex-col items-center md:items-start gap-2">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleScrollToTop();
            }}
            className="text-xl font-bold tracking-tighter text-white flex items-center gap-1 focus:outline-none"
          >
            <span>Kavi</span>
            <span className="text-neonGreen animate-pulse font-extrabold">.</span>
          </a>
          <p className="text-gray-500 text-xs font-mono">
            &copy; {currentYear} {personalInfo.name}. All rights reserved.
          </p>
        </div>

        {/* Middle Column: Social direct shortcuts */}
        <div className="flex gap-6 items-center">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 hover:text-neonGreen transition-colors duration-300"
            aria-label="GitHub Profile"
          >
            <Github size={18} />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 hover:text-neonGreen transition-colors duration-300"
            aria-label="LinkedIn Profile"
          >
            <Linkedin size={18} />
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            className="text-gray-500 hover:text-neonGreen transition-colors duration-300"
            aria-label="Email Me"
          >
            <Mail size={18} />
          </a>
        </div>

        {/* Right Column: Back to Top Button */}
        <button
          onClick={handleScrollToTop}
          className="p-3 rounded-xl bg-white/5 border border-white/10 text-gray-400 hover:text-neonGreen hover:border-neonGreen/30 hover:-translate-y-1 transition-all duration-300 focus:outline-none group"
          aria-label="Back to Top"
        >
          <ArrowUp size={16} className="group-hover:animate-bounce" />
        </button>

      </div>
    </footer>
  );
}
