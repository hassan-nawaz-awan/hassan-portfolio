"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Mail, GitFork, Link2, BookOpen, Send } from "lucide-react";
import { siteConfig } from "../data/site";

const socialLinks = [
  { label: "Email", href: `mailto:${siteConfig.email}`, icon: Mail, color: "hover:text-red-400" },
  { label: "GitHub", href: siteConfig.github, icon: GitFork, color: "hover:text-slate-300" },
  { label: "LinkedIn", href: siteConfig.linkedin, icon: Link2, color: "hover:text-blue-400" },
  { label: "Google Scholar", href: siteConfig.scholar, icon: BookOpen, color: "hover:text-green-400" },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, connect to a form service like Formspree or EmailJS
    const subject = encodeURIComponent(`Message from ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
    window.open(`mailto:${siteConfig.email}?subject=${subject}&body=${body}`);
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="section-padding relative z-10 bg-slate-50/50 dark:bg-navy-900/30">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-xs font-mono tracking-widest uppercase text-cyan-500 dark:text-cyan-400 mb-4">
            Contact
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Get In Touch
          </h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-lg mx-auto">
            Open to collaborations, research discussions, and opportunities. Let's build something great together.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {/* Left — form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1.5">
                  Name
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl glass border border-slate-200/60 dark:border-slate-700/40 bg-white/50 dark:bg-slate-900/30 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-cyan-400 dark:focus:border-cyan-500 transition-colors text-sm"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1.5">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl glass border border-slate-200/60 dark:border-slate-700/40 bg-white/50 dark:bg-slate-900/30 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-cyan-400 dark:focus:border-cyan-500 transition-colors text-sm"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1.5">
                  Message
                </label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl glass border border-slate-200/60 dark:border-slate-700/40 bg-white/50 dark:bg-slate-900/30 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-cyan-400 dark:focus:border-cyan-500 transition-colors text-sm resize-none"
                  placeholder="Tell me about your research, collaboration idea, or question..."
                />
              </div>
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-white font-medium transition-all shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40"
              >
                {sent ? (
                  "Opening email client..."
                ) : (
                  <>
                    <Send size={16} />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </motion.div>

          {/* Right — links */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="flex flex-col justify-center gap-4"
          >
            <div className="glass border border-slate-200/50 dark:border-slate-700/30 rounded-2xl p-6 mb-2">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-1">
                Hassan Ahmed
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
                AI & Computational Chemistry Researcher<br />
                Incoming PhD Student, HKUST
              </p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-sm font-mono text-cyan-600 dark:text-cyan-400 hover-underline"
              >
                {siteConfig.email}
              </a>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className={`flex items-center gap-3 glass border border-slate-200/50 dark:border-slate-700/30 rounded-xl p-4 text-slate-500 dark:text-slate-400 ${link.color} transition-all card-hover`}
                >
                  <link.icon size={18} />
                  <span className="text-sm font-medium">{link.label}</span>
                </a>
              ))}
            </div>

            {/* ORCID special */}
            <a
              href={siteConfig.orcid}
              className="flex items-center gap-3 glass border border-slate-200/50 dark:border-slate-700/30 rounded-xl p-4 text-slate-500 dark:text-slate-400 hover:text-green-500 transition-all card-hover"
            >
              <span className="font-mono font-bold text-xs bg-green-500 text-white px-1.5 py-0.5 rounded">iD</span>
              <span className="text-sm font-medium">ORCID</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
