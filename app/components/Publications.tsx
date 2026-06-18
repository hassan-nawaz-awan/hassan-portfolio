"use client";

import { motion } from "framer-motion";
import { ExternalLink, BookOpen } from "lucide-react";
import { publications } from "../data/site";

export default function Publications() {
  return (
    <section id="publications" className="section-padding relative z-10">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-xs font-mono tracking-widest uppercase text-cyan-500 dark:text-cyan-400 mb-4">
            Publications
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Scientific Output
          </h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
            Peer-reviewed research contributions to the fields of computational chemistry and machine learning.
          </p>
        </motion.div>

        <div className="space-y-4">
          {publications.map((pub, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group glass border border-slate-200/50 dark:border-slate-700/30 rounded-2xl p-6 card-hover"
            >
              <div className="flex gap-6">
                {/* Year */}
                <div className="flex-shrink-0 text-center">
                  <span className="font-mono text-lg font-bold text-cyan-500 dark:text-cyan-400">
                    {pub.year}
                  </span>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="font-semibold text-slate-900 dark:text-white leading-snug mb-2 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                        {pub.title}
                      </h3>
                      <p className="text-sm text-slate-500 dark:text-slate-500 mb-1">
                        {pub.authors}
                      </p>
                      <p className="text-sm font-medium text-slate-600 dark:text-slate-400 italic mb-3">
                        {pub.journal}
                        {pub.volume && `, ${pub.volume}`}
                        {pub.pages && `, ${pub.pages}`}
                      </p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 mb-3">
                        {pub.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 rounded bg-cyan-50 dark:bg-cyan-950/30 text-xs text-cyan-600 dark:text-cyan-400 font-medium"
                          >
                            {tag}
                          </span>
                        ))}
                        <span className="px-2 py-0.5 rounded bg-orange-50 dark:bg-orange-950/20 text-xs text-orange-500 dark:text-orange-400 font-medium">
                          {pub.status}
                        </span>
                      </div>

                      <p className="text-xs font-mono text-slate-400 dark:text-slate-500">
                        DOI: {pub.doi}
                      </p>
                    </div>

                    {/* Links */}
                    <div className="flex flex-col gap-2 flex-shrink-0">
                      <a
                        href={`https://doi.org/${pub.doi}`}
                        className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-cyan-500 transition-all"
                        aria-label="View publication"
                      >
                        <ExternalLink size={16} />
                      </a>
                      <a
                        href="#"
                        className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-cyan-500 transition-all"
                        aria-label="View in scholar"
                      >
                        <BookOpen size={16} />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-8"
        >
          <a
            href="#"
            className="inline-flex items-center gap-2 text-sm text-cyan-500 dark:text-cyan-400 hover:text-cyan-400 dark:hover:text-cyan-300 transition-colors font-medium hover-underline"
          >
            View all on Google Scholar
            <ExternalLink size={14} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
