"use client";

import { motion } from "framer-motion";
import { GitFork, FileText, ExternalLink } from "lucide-react";
import { research } from "../data/site";

export default function Research() {
  const featured = research.filter((r) => r.featured);
  const others = research.filter((r) => !r.featured);

  return (
    <section id="research" className="section-padding relative z-10 bg-slate-50/50 dark:bg-navy-900/30">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-xs font-mono tracking-widest uppercase text-cyan-500 dark:text-cyan-400 mb-4">
            Research
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Projects & Work
          </h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
            Building AI tools and methods that accelerate molecular science and quantum chemistry.
          </p>
        </motion.div>

        {/* Featured cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {featured.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative glass border border-slate-200/50 dark:border-slate-700/30 rounded-2xl p-6 card-hover overflow-hidden"
            >
              {/* Gradient accent top */}
              <div
                className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${project.color} opacity-60 group-hover:opacity-100 transition-opacity`}
              />

              <div className="mb-4">
                <span className="text-xs font-mono text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                  {project.category}
                </span>
              </div>

              <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-white mb-1">
                {project.title}
              </h3>
              <p className="text-sm text-cyan-600 dark:text-cyan-400 mb-3 font-medium">
                {project.subtitle}
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-5">
                {project.description}
              </p>

              {/* Tech tags */}
              <div className="flex flex-wrap gap-1.5 mb-5">
                {project.technologies.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800/60 text-xs text-slate-600 dark:text-slate-400 font-mono"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Status */}
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-400 dark:text-slate-500 italic">
                  {project.status}
                </span>
                <div className="flex gap-3">
                  <a
                    href={project.github}
                    className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors"
                    aria-label="GitHub"
                  >
                    <GitFork size={16} />
                  </a>
                  <a
                    href={project.paper}
                    className="text-slate-400 hover:text-cyan-500 dark:hover:text-cyan-400 transition-colors"
                    aria-label="Paper"
                  >
                    <FileText size={16} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Other projects */}
        <div className="grid md:grid-cols-2 gap-4">
          {others.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group glass border border-slate-200/50 dark:border-slate-700/30 rounded-xl p-5 card-hover flex gap-4"
            >
              <div
                className={`flex-shrink-0 w-1 rounded-full bg-gradient-to-b ${project.color}`}
              />
              <div className="flex-1">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-semibold text-slate-900 dark:text-white mb-0.5">
                      {project.title}
                    </h3>
                    <p className="text-xs text-cyan-600 dark:text-cyan-400 mb-2">
                      {project.subtitle}
                    </p>
                  </div>
                  <a href={project.github} className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 flex-shrink-0">
                    <ExternalLink size={14} />
                  </a>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800/60 text-xs text-slate-500 dark:text-slate-500 font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
