"use client";

import React, { useState } from "react";
import { Mail, MapPin, Send, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { personalInfo } from "@/data/portfolioData";
import confetti from "canvas-confetti";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<{ type: "" | "loading" | "success" | "error"; message: string }>({
    type: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!form.name || !form.email || !form.message) {
      setStatus({ type: "error", message: "Please fill in all fields." });
      return;
    }

    setStatus({ type: "loading", message: "Sending message..." });

    try {
      // Send message using direct EmailJS REST API to avoid SDK dependency overhead
      const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          service_id: "default_service", // EmailJS default service routing
          template_id: "template_jigx1rj",
          user_id: "m9f-k4xwOBkjBaARA", // EmailJS public key
          template_params: {
            from_name: form.name,
            from_email: form.email,
            message: form.message,
            to_email: personalInfo.email,
          },
        }),
      });

      if (response.ok) {
        setStatus({ type: "success", message: "Message sent successfully!" });
        setForm({ name: "", email: "", message: "" });
        
        // Trigger premium victory confetti blast!
        confetti({
          particleCount: 80,
          spread: 60,
          origin: { y: 0.8 },
          colors: ["#00FF66", "#10B981", "#ffffff"],
        });

        // Reset status alert after 5 seconds
        setTimeout(() => {
          setStatus({ type: "", message: "" });
        }, 5000);
      } else {
        const errorText = await response.text();
        console.error("EmailJS Error details:", errorText);
        throw new Error(errorText || "Server responded with an error status.");
      }
    } catch (error) {
      console.error("Contact Form error:", error);
      setStatus({
        type: "error",
        message: "Failed to send message. Please try again or email directly.",
      });
    }
  };

  return (
    <section id="contact" className="relative py-28 bg-black">
      {/* Background ambient glow spot */}
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-neonGreen/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 lg:px-10 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <span className="text-xs font-mono font-bold tracking-[0.2em] text-neonGreen uppercase">
            Let&apos;s Connect
          </span>
          <h2 className="text-4xl lg:text-6xl font-black text-white tracking-tight mt-2 mb-4">
            Get In <span className="text-neon-gradient">Touch</span>
          </h2>
          <p className="text-gray-500 text-sm max-w-lg mx-auto font-mono uppercase tracking-widest">
            Have a project or opportunity? Reach out.
          </p>
        </div>

        {/* Contact Layout Grid */}
        <div className="grid md:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Direct info cards */}
          <div className="md:col-span-5 space-y-6">
            
            {/* Info Card */}
            <div className="glass-card p-8 rounded-[2rem] border-white/5 space-y-8 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-neonGreen/[0.005] blur-2xl pointer-events-none" />
              <h3 className="text-xl font-bold text-white uppercase tracking-tight mb-4 pb-3 border-b border-white/5">
                Contact Details
              </h3>

              {/* Email */}
              <div className="flex items-center gap-4 group/item">
                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 group-hover/item:border-neonGreen/30 text-gray-400 group-hover/item:text-neonGreen transition-all duration-300">
                  <Mail size={22} />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-gray-500 block uppercase">Email Me</span>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="text-sm font-medium text-gray-200 hover:text-neonGreen transition-colors"
                  >
                    {personalInfo.email}
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center gap-4 group/item">
                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 group-hover/item:border-neonGreen/30 text-gray-400 group-hover/item:text-neonGreen transition-all duration-300">
                  <MapPin size={22} />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-gray-500 block uppercase">Location</span>
                  <span className="text-sm font-medium text-gray-200">
                    {personalInfo.location}
                  </span>
                </div>
              </div>
            </div>

            {/* Direct Connect Link Cards */}
            <div className="glass-card p-6 rounded-[2rem] border-white/5 flex items-center justify-between">
              <span className="text-sm font-bold text-white uppercase font-mono tracking-wider pl-2">Social Hubs</span>
              <div className="flex gap-3">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-white/5 border border-white/10 text-gray-400 hover:text-neonGreen hover:border-neonGreen/30 transition-all duration-300 text-xs font-bold uppercase tracking-wider"
                >
                  GitHub
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-white/5 border border-white/10 text-gray-400 hover:text-neonGreen hover:border-neonGreen/30 transition-all duration-300 text-xs font-bold uppercase tracking-wider"
                >
                  LinkedIn
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Form */}
          <div className="md:col-span-7">
            <div className="glass-card p-8 md:p-10 rounded-[2rem] border-white/5 relative overflow-hidden">
              <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                
                {/* Name */}
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs font-mono font-bold tracking-wider text-gray-400 uppercase pl-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="E.g., John Doe"
                    className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-600 focus:border-neonGreen/40 focus:outline-none transition-all duration-300 font-sans text-sm"
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs font-mono font-bold tracking-wider text-gray-400 uppercase pl-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="E.g., johndoe@example.com"
                    className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-600 focus:border-neonGreen/40 focus:outline-none transition-all duration-300 font-sans text-sm"
                  />
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label htmlFor="message" className="text-xs font-mono font-bold tracking-wider text-gray-400 uppercase pl-1">
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    required
                    placeholder="Tell me about your project, idea, or questions..."
                    className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-600 focus:border-neonGreen/40 focus:outline-none transition-all duration-300 font-sans text-sm resize-none"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={status.type === "loading"}
                  className="w-full py-4 px-6 rounded-xl bg-neonGreen text-black font-bold uppercase tracking-wider text-xs transition-all duration-300 flex items-center justify-center gap-2 hover:bg-white hover:shadow-neon disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none"
                >
                  {status.type === "loading" ? (
                    <>
                      <Loader2 className="animate-spin" size={16} />
                      <span>Sending Message</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send size={14} />
                    </>
                  )}
                </button>

                {/* Alert feedback message */}
                {status.message && (
                  <div
                    className={`p-4 rounded-xl flex items-center gap-3 text-xs font-sans border ${
                      status.type === "success"
                        ? "bg-neonGreen/10 border-neonGreen/20 text-neonGreen"
                        : status.type === "error"
                        ? "bg-red-500/10 border-red-500/20 text-red-400"
                        : "bg-white/5 border-white/10 text-gray-400"
                    }`}
                  >
                    {status.type === "success" ? (
                      <CheckCircle size={16} className="shrink-0" />
                    ) : (
                      <AlertCircle size={16} className="shrink-0" />
                    )}
                    <span>{status.message}</span>
                  </div>
                )}

              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
