"use client";

import { motion } from "framer-motion";
import ParticleAnimation from "./ParticleAnimation";

// Staggered entrance for the overlaid text. Kept subtle and quick so it
// reads as "premium" rather than "flashy" — one orchestrated moment on load.
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
} as const;

const item = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
} as const;

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-black text-white">
      {/* Particle portal now covers the entire hero, centered, instead of
          sitting in a right-hand column. It scroll-morphs on its own — see
          ParticleAnimation.tsx. */}
      <ParticleAnimation />

      {/* Content is overlaid on top. The portal's camera looks down at an
          angle, so its visual mass sits in the lower half of the frame —
          headline content lives in the upper half, CTAs sit just above the
          densest part of the disc so they stay legible without needing a
          heavy scrim behind the whole section. */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 flex h-full w-full flex-col items-center justify-start px-6 pt-[14vh] text-center sm:pt-[16vh]"
      >
        <motion.span
          variants={item}
          className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-4 py-1.5 font-mono text-xs tracking-wide text-[#7CFF9E] backdrop-blur-sm"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#7CFF9E]" />
          Web Developer
        </motion.span>

        <motion.h1
          variants={item}
          className="text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
        >
          Kavi
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-5 max-w-md text-base leading-relaxed text-white/60 sm:text-lg"
        >
          Building modern and interactive web experiences.
        </motion.p>

        <motion.div variants={item} className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#projects"
            className="rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition-transform duration-200 hover:scale-[1.03] hover:bg-white/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7CFF9E]"
          >
            View Projects
          </a>

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-white/20 px-6 py-3 text-sm font-medium text-white transition-colors duration-200 hover:border-white/40 hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7CFF9E]"
          >
            Resume
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll cue: fades out early since the portal itself starts
          dispersing the moment scrolling begins. */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="pointer-events-none absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-xs font-mono tracking-wide text-white/40"
      >
        scroll
      </motion.div>
    </section>
  );
}
