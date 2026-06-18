"use client";

import { motion } from "framer-motion";
import { MapPin, Calendar, Mic } from "lucide-react";
import { conferences } from "../data/site";

export default function Conferences() {
  return (
    <section id="conferences" className="section-padding relative z-10">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-xs font-mono tracking-widest uppercase text-cyan-500 dark:text-cyan-400 mb-4">
            Conferences
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-slate-900 dark:text-white">
            Scientific Community
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {conferences.map((conf, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`glass border rounded-2xl p-6 card-hover ${
                conf.status === "upcoming"
                  ? "border-cyan-300/40 dark:border-cyan-700/30"
                  : "border-slate-200/50 dark:border-slate-700/30"
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <span
                  className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    conf.status === "upcoming"
                      ? "bg-cyan-50 dark:bg-cyan-950/30 text-cyan-600 dark:text-cyan-400"
                      : "bg-slate-50 dark:bg-slate-800/40 text-slate-500 dark:text-slate-400"
                  }`}
                >
                  {conf.status === "upcoming" ? "Upcoming" : "Completed"}
                </span>
                <span className="font-mono text-sm text-slate-400">{conf.year}</span>
              </div>

              <h3 className="font-semibold text-slate-900 dark:text-white mb-1 leading-snug">
                {conf.name}
              </h3>
              <p className="text-sm text-cyan-600 dark:text-cyan-400 font-medium mb-4">
                {conf.topic}
              </p>

              <div className="space-y-1.5 text-xs text-slate-400 dark:text-slate-500">
                <div className="flex items-center gap-1.5">
                  <MapPin size={12} />
                  {conf.location}
                </div>
                <div className="flex items-center gap-1.5">
                  <Mic size={12} />
                  {conf.role}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
