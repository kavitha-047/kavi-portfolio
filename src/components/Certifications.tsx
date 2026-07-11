"use client";

import React, { useState } from "react";
import { Award, X, ZoomIn } from "lucide-react";
import { certificationsData, CertificationItem } from "@/data/portfolioData";
import { motion, AnimatePresence } from "framer-motion";

export default function Certifications() {
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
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
    <section id="certifications" className="relative py-28 bg-black">
      {/* Background ambient glow */}
      <div className="absolute bottom-1/3 left-1/3 w-[350px] h-[350px] bg-neonGreen/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 lg:px-10 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <span className="text-xs font-mono font-bold tracking-[0.2em] text-neonGreen uppercase">
            Credentials
          </span>
          <h2 className="text-4xl lg:text-6xl font-black text-white tracking-tight mt-2 mb-4">
            Certifications
          </h2>
          <p className="text-gray-500 text-sm max-w-lg mx-auto font-mono uppercase tracking-widest">
            Verified credentials of academic and professional courses
          </p>
        </div>

        {/* Certifications Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {certificationsData.map((cert) => (
            <motion.div
              key={cert.id}
              variants={itemVariants}
              onClick={() => setSelectedCert(cert)}
              className="glass-card p-6 rounded-3xl border-white/5 hover:border-neonGreen/20 hover:shadow-[0_0_20px_rgba(0,255,102,0.03)] cursor-pointer transition-all duration-300 relative group flex flex-col justify-between"
            >
              {/* Corner badge decoration */}
              <div className="absolute top-4 right-4 text-gray-600 group-hover:text-neonGreen transition-colors duration-300">
                <ZoomIn size={16} />
              </div>

              <div>
                {/* Icon & Year */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 rounded-2xl bg-white/5 border border-white/10 group-hover:border-neonGreen/20 transition-all duration-300">
                    <Award className="text-neonGreen" size={20} />
                  </div>
                  <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-gray-400 text-[10px] font-mono">
                    {cert.year}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-neonGreen transition-colors uppercase tracking-tight line-clamp-2">
                  {cert.title}
                </h3>
              </div>

              {/* Issuer */}
              <div className="border-t border-white/5 pt-4 mt-6 flex justify-between items-center text-xs text-gray-500">
                <span>{cert.issuer}</span>
                <span className="text-[10px] font-mono text-neonGreen/70 group-hover:underline">PREVIEW</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Lightbox certificate preview Modal */}
      <AnimatePresence>
        {selectedCert && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-10">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCert(null)}
              className="absolute inset-0 bg-black/95 backdrop-blur-md"
            />

            {/* Image container wrapper */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-3xl max-h-[80vh] overflow-hidden rounded-3xl border border-white/10 bg-darkBg-card p-2 flex flex-col z-10"
            >
              {/* Close button */}
              <button
                onClick={() => setSelectedCert(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-black/60 border border-white/10 text-white hover:text-neonGreen hover:border-neonGreen/30 transition-all duration-300 z-30 focus:outline-none"
                aria-label="Close preview"
              >
                <X size={18} />
              </button>

              <div className="w-full h-full overflow-auto flex items-center justify-center p-4">
                <img
                  src={selectedCert.image}
                  alt={selectedCert.title}
                  className="max-w-full max-h-[70vh] object-contain rounded-xl select-none"
                  onError={(e) => {
                    // Fallback to Unsplash certificate visual if asset file is missing
                    (e.target as HTMLImageElement).src =
                      "https://images.unsplash.com/photo-1496181130207-89941d25458f?auto=format&fit=crop&q=80&w=800";
                  }}
                />
              </div>

              {/* Title display */}
              <div className="px-6 py-4 bg-black/40 border-t border-white/5 flex justify-between items-center text-sm text-gray-300 font-mono">
                <span>{selectedCert.title} ({selectedCert.issuer})</span>
                <span className="text-xs text-neonGreen">{selectedCert.year}</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
