"use client";

import { motion } from "framer-motion";
import { ArrowDown, Mail, GitFork, ExternalLink } from "lucide-react";
import { siteConfig } from "../data/site";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Radial gradient backdrop */}
      <div className="absolute inset-0 bg-gradient-radial from-cyan-950/20 via-transparent to-transparent dark:from-cyan-900/10 pointer-events-none" />

      {/* Decorative blobs */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full bg-cyan-500/5 dark:bg-cyan-500/8 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-64 h-64 rounded-full bg-violet-500/5 dark:bg-violet-500/8 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-24 pb-16 text-center">
        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center mb-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-cyan-400/20 text-xs font-medium text-cyan-600 dark:text-cyan-400">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500" />
            </span>
            Incoming PhD Student at HKUST • AI & Computational Chemistry
          </div>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display text-6xl md:text-8xl font-bold tracking-tight mb-4 leading-none"
        >
          <span className="text-slate-900 dark:text-white">Hassan</span>
          <br />
          <span className="gradient-text">Ahmed</span>
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="text-sm md:text-base font-mono tracking-widest uppercase text-slate-500 dark:text-slate-400 mb-6 letter-spacing-wide"
        >
          {siteConfig.tagline}
        </motion.p>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          {siteConfig.description}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="flex flex-wrap gap-4 justify-center mb-12"
        >
          <a
            href="#research"
            className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-cyan-500 hover:bg-cyan-400 text-white font-medium transition-all shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40"
          >
            View Research
            <ExternalLink size={16} className="group-hover:translate-x-0.5 transition-transform" />
          </a>
          <a
            href="/cv.pdf"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 font-medium hover:border-cyan-400 dark:hover:border-cyan-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all"
          >
            Download CV
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 font-medium hover:border-cyan-400 dark:hover:border-cyan-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all"
          >
            <Mail size={16} />
            Contact
          </a>
        </motion.div>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex justify-center gap-6 mb-16"
        >
          {[
            { label: "GitHub", href: siteConfig.github },
            { label: "Scholar", href: siteConfig.scholar },
            { label: "ORCID", href: siteConfig.orcid },
            { label: "LinkedIn", href: siteConfig.linkedin },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-xs font-medium text-slate-400 hover:text-cyan-500 dark:hover:text-cyan-400 transition-colors hover-underline"
            >
              {link.label}
            </a>
          ))}
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="flex flex-col items-center gap-2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown size={20} className="text-slate-400 dark:text-slate-600" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
