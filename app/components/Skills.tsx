"use client";

import { motion } from "framer-motion";
import { skills } from "../data/site";

const categories = Array.from(new Set(skills.map((s) => s.category)));

export default function Skills() {
  return (
    <section id="skills" className="section-padding relative z-10 bg-slate-50/50 dark:bg-navy-900/30">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-xs font-mono tracking-widest uppercase text-cyan-500 dark:text-cyan-400 mb-4">
            Skills
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-slate-900 dark:text-white">
            Technical Expertise
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Left — skill bars */}
          <div className="space-y-5">
            {skills.slice(0, 8).map((skill, i) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
              >
                <div className="flex justify-between items-center mb-1.5">
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    {skill.name}
                  </span>
                  <span className="text-xs font-mono text-slate-400 dark:text-slate-500">
                    {skill.level}%
                  </span>
                </div>
                <div className="h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                  <motion.div
                    className="skill-bar h-full"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: i * 0.06, ease: "easeOut" }}
                  />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right — skill chips by category */}
          <div className="space-y-8">
            {categories.map((cat, ci) => {
              const catSkills = skills.filter((s) => s.category === cat);
              return (
                <motion.div
                  key={cat}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: ci * 0.1 }}
                >
                  <h3 className="text-xs font-mono uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-3">
                    {cat}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {catSkills.map((skill) => (
                      <span
                        key={skill.name}
                        className="group px-3 py-1.5 rounded-lg glass border border-slate-200/60 dark:border-slate-700/40 text-sm text-slate-700 dark:text-slate-300 hover:border-cyan-400/50 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all cursor-default"
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
