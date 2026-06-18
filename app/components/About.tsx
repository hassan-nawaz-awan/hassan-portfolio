"use client";

import { motion } from "framer-motion";
import { aboutText } from "../data/site";

export default function About() {
  return (
    <section id="about" className="section-padding relative z-10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left — text */}
          <div>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-xs font-mono tracking-widest uppercase text-cyan-500 dark:text-cyan-400 mb-4"
            >
              About Me
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-display text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6 leading-tight"
            >
              At the frontier of{" "}
              <span className="gradient-text">AI and chemistry</span>
            </motion.h2>

            <div className="space-y-4">
              {aboutText.paragraphs.map((p, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="text-slate-600 dark:text-slate-400 leading-relaxed"
                >
                  {p}
                </motion.p>
              ))}
            </div>
          </div>

          {/* Right — interests */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-6">
              Research Interests
            </h3>
            <div className="flex flex-wrap gap-3">
              {aboutText.interests.map((interest, i) => (
                <motion.span
                  key={interest}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.05 }}
                  className="px-4 py-2 rounded-full glass border border-slate-200 dark:border-slate-700/50 text-sm font-medium text-slate-700 dark:text-slate-300 hover:border-cyan-400/50 dark:hover:border-cyan-500/50 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all cursor-default"
                >
                  {interest}
                </motion.span>
              ))}
            </div>

            {/* Identity cards */}
            <div className="grid grid-cols-3 gap-3 mt-10">
              {[
                { icon: "⚛️", label: "Scientist" },
                { icon: "🤖", label: "AI Researcher" },
                { icon: "🚀", label: "Builder" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="glass border border-slate-200 dark:border-slate-700/50 rounded-2xl p-4 text-center card-hover"
                >
                  <div className="text-2xl mb-2">{item.icon}</div>
                  <div className="text-xs font-medium text-slate-600 dark:text-slate-400">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
