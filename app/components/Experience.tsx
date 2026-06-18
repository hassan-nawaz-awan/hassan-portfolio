"use client";

import { motion } from "framer-motion";
import { experience } from "../data/site";

export default function Experience() {
  return (
    <section id="experience" className="section-padding relative z-10">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-xs font-mono tracking-widest uppercase text-cyan-500 dark:text-cyan-400 mb-4">
            Experience
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-slate-900 dark:text-white">
            Research Experience
          </h2>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-6">
          {experience.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="glass border border-slate-200/50 dark:border-slate-700/30 rounded-2xl p-8 card-hover"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-4">
                <div>
                  <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
                    {exp.title}
                  </h3>
                  <p className="text-cyan-600 dark:text-cyan-400 font-medium mt-1">
                    {exp.organization}
                  </p>
                </div>
                <span className="font-mono text-sm text-slate-400 dark:text-slate-500 flex-shrink-0 pt-1">
                  {exp.period}
                </span>
              </div>

              <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-5">
                {exp.description}
              </p>

              <ul className="space-y-2">
                {exp.highlights.map((h, j) => (
                  <li key={j} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 flex-shrink-0" />
                    {h}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
