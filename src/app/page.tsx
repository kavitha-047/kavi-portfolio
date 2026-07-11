"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import CustomCursor from "@/components/CustomCursor";
import CommandPalette from "@/components/CommandPalette";
import Hero from "@/components/Hero";
import NextSection from "@/components/NextSection";

export default function Home() {
  return (
    <>
      {/* Interactive premium page utilities */}
      <CustomCursor />
      <CommandPalette />
      
      {/* Navigation Header */}
      <Navbar />
      
      {/* Main Page Layout Sections - Isolated to Hero and NextSection placeholder */}
      <main className="relative z-10">
        <Hero />
        <div id="projects">
          <NextSection />
        </div>
      </main>
    </>
  );
}
