"use client";

import { motion } from "framer-motion";
import { MapPin, Calendar } from "lucide-react";
import { education } from "../data/site";

const statusStyles = {
  upcoming: "bg-violet-50 dark:bg-violet-950/30 text-violet-600 dark:text-violet-400 border-violet-200 dark:border-violet-800",
  current: "bg-cyan-50 dark:bg-cyan-950/30 text-cyan-600 dark:text-cyan-400 border-cyan-200 dark:border-cyan-800",
  completed: "bg-slate-50 dark:bg-slate-800/40 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-700",
};

const dotStyles = {
  upcoming: "bg-violet-500 ring-violet-200 dark:ring-violet-900",
  current: "bg-cyan-500 ring-cyan-200 dark:ring-cyan-900",
  completed: "bg-slate-400 ring-slate-100 dark:ring-slate-800",
};

export default function Education() {
  return (
    <section id="education" className="section-padding relative z-10 bg-slate-50/50 dark:bg-navy-900/30">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-xs font-mono tracking-widest uppercase text-cyan-500 dark:text-cyan-400 mb-4">
            Education
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-slate-900 dark:text-white">
            Academic Journey
          </h2>
        </motion.div>

        <div className="relative max-w-3xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px timeline-line opacity-40 md:left-1/2" />

          <div className="space-y-10">
            {education.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className={`relative flex gap-8 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} md:gap-0`}
              >
                {/* Dot */}
                <div className="absolute left-6 top-6 md:left-1/2 md:-translate-x-1/2 z-10">
                  <div
                    className={`w-4 h-4 rounded-full ring-4 ${dotStyles[item.status as keyof typeof dotStyles]} transition-all`}
                  />
                </div>

                {/* Card */}
                <div
                  className={`ml-16 md:ml-0 md:w-[calc(50%-2rem)] ${
                    i % 2 === 0 ? "md:mr-auto md:pr-8" : "md:ml-auto md:pl-8"
                  }`}
                >
                  <div className="glass border border-slate-200/50 dark:border-slate-700/30 rounded-2xl p-6 card-hover">
                    <div className="flex items-center gap-2 mb-3">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${statusStyles[item.status as keyof typeof statusStyles]}`}
                      >
                        {item.status === "upcoming"
                          ? "Upcoming"
                          : item.status === "current"
                          ? "Current"
                          : "Completed"}
                      </span>
                    </div>

                    <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white leading-snug mb-1">
                      {item.degree}
                    </h3>
                    <p className="text-cyan-600 dark:text-cyan-400 font-medium text-sm mb-3">
                      {item.school}
                    </p>

                    <div className="flex flex-wrap gap-4 text-xs text-slate-400 dark:text-slate-500 mb-3">
                      <span className="flex items-center gap-1">
                        <Calendar size={12} /> {item.period}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin size={12} /> {item.location}
                      </span>
                    </div>

                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
