"use client";

import { siteConfig } from "../data/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-slate-100 dark:border-slate-800/50 py-10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <p className="font-display font-semibold text-slate-900 dark:text-white mb-1">
              <span className="gradient-text">{siteConfig.name}</span>
            </p>
            <p className="text-sm text-slate-400 dark:text-slate-500 italic">
              Building AI for Scientific Discovery.
            </p>
          </div>

          <div className="flex items-center gap-6">
            {[
              { label: "GitHub", href: siteConfig.github },
              { label: "Scholar", href: siteConfig.scholar },
              { label: "LinkedIn", href: siteConfig.linkedin },
              { label: "ORCID", href: siteConfig.orcid },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs text-slate-400 dark:text-slate-500 hover:text-cyan-500 dark:hover:text-cyan-400 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800/50 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-slate-400 dark:text-slate-600">
          <span>© {year} Hassan Ahmed. All rights reserved.</span>
          <span className="font-mono">AI • Chemistry • Discovery</span>
        </div>
      </div>
    </footer>
  );
}
