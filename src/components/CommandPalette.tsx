"use client";

import React, { useEffect, useState, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, ArrowRight, Mail, FileText, Globe, Sparkles, Brain, Layout, Award } from "lucide-react";
import { Github, Linkedin } from "@/components/icons";
import { personalInfo } from "@/data/portfolioData";

export default function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Toggle Command Palette
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      setSearch("");
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const items = [
    { name: "Go to Home / Hero", type: "navigation", target: "#home", icon: Layout },
    { name: "Go to About Me", type: "navigation", target: "#about", icon: Globe },
    { name: "Go to Skills", type: "navigation", target: "#skills", icon: Brain },
    { name: "Go to Tech Stack", type: "navigation", target: "#tech-stack", icon: Sparkles },
    { name: "Go to Featured Projects", type: "navigation", target: "#projects", icon: Layout },
    { name: "Go to Experience & Journey", type: "navigation", target: "#experience", icon: Award },
    { name: "Go to Certifications", type: "navigation", target: "#certifications", icon: FileText },
    { name: "Go to Services Offered", type: "navigation", target: "#services", icon: Sparkles },
    { name: "Go to Contact", type: "navigation", target: "#contact", icon: Mail },
    { 
      name: "Download Resume", 
      type: "action", 
      action: () => {
        window.open(personalInfo.resume, "_blank");
        setIsOpen(false);
      }, 
      icon: FileText 
    },
    { 
      name: "Copy Email Address", 
      type: "action", 
      action: () => {
        navigator.clipboard.writeText(personalInfo.email);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }, 
      icon: Mail 
    },
    { 
      name: "Open GitHub Profile", 
      type: "action", 
      action: () => {
        window.open(personalInfo.github, "_blank");
        setIsOpen(false);
      }, 
      icon: Github 
    },
    { 
      name: "Open LinkedIn Profile", 
      type: "action", 
      action: () => {
        window.open(personalInfo.linkedin, "_blank");
        setIsOpen(false);
      }, 
      icon: Linkedin 
    },
  ];

  const filteredItems = items.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleItemClick = (item: typeof items[0]) => {
    if (item.type === "navigation" && item.target) {
      setIsOpen(false);
      const element = document.querySelector(item.target);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else if (item.type === "action" && item.action) {
      item.action();
    }
  };

  return (
    <>
      {/* Floating ⌘K Reminder Pill */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2 px-4 py-2.5 rounded-full glass-card border-neonGreen/20 text-xs font-mono text-gray-400 hover:text-neonGreen hover:border-neonGreen/50 transition-all duration-300 shadow-[0_0_20px_rgba(0,0,0,0.8)] focus:outline-none"
      >
        <span>Nav Palette</span>
        <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-[10px]">⌘K</kbd>
      </button>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[999] flex items-center justify-center p-4 md:p-10">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />

            {/* Palette Container */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-white/10 bg-darkBg-card/90 shadow-2xl shadow-neonGreen/5 md:max-h-[600px] flex flex-col"
            >
              {/* Input Area */}
              <div className="flex items-center gap-3 border-b border-white/10 px-4 py-4">
                <Search className="h-5 w-5 text-gray-400" />
                <input
                  ref={inputRef}
                  type="text"
                  placeholder="Type a command or search..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full bg-transparent text-sm text-white placeholder-gray-500 focus:outline-none"
                />
                <button
                  onClick={() => setIsOpen(false)}
                  className="rounded px-2 py-1 text-xs bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white"
                >
                  ESC
                </button>
              </div>

              {/* Items List */}
              <div className="flex-1 overflow-y-auto max-h-[350px] p-2 space-y-1">
                {filteredItems.length > 0 ? (
                  filteredItems.map((item, index) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={index}
                        onClick={() => handleItemClick(item)}
                        className="w-full flex items-center justify-between px-3 py-3 rounded-xl text-left text-sm text-gray-300 hover:text-white hover:bg-neonGreen/10 border border-transparent hover:border-neonGreen/20 transition-all duration-200 group focus:outline-none"
                      >
                        <div className="flex items-center gap-3">
                          <Icon className="h-4 w-4 text-gray-400 group-hover:text-neonGreen transition-colors" />
                          <span>{item.name}</span>
                        </div>
                        {item.type === "navigation" ? (
                          <ArrowRight className="h-4 w-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all text-neonGreen" />
                        ) : (
                          item.name.includes("Copy") && copied ? (
                            <span className="text-xs text-neonGreen font-mono">Copied!</span>
                          ) : (
                            <span className="text-xs text-gray-500 group-hover:text-neonGreen/70 transition-colors uppercase font-mono">Action</span>
                          )
                        )}
                      </button>
                    );
                  })
                ) : (
                  <div className="py-8 text-center text-sm text-gray-500">
                    No commands found matching &quot;{search}&quot;
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="border-t border-white/5 bg-black/40 px-4 py-3 text-xs text-gray-500 flex justify-between items-center font-mono">
                <span>Use <kbd className="text-gray-400">↑↓</kbd> to navigate, <kbd className="text-gray-400">Enter</kbd> to select</span>
                <span className="text-[10px] text-neonGreen/50">Kavi Redesign v2.0</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
