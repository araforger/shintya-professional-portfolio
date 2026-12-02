"use client";

import { motion } from "framer-motion";
import { Award, Calendar, ExternalLink, FileBadge2 } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export default function Certificates() {
  return (
    <section id="certificates" className="py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="mb-12"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400 mb-3">
            Certificates &amp; Credentials
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Certifications &amp; Training
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mt-3 max-w-2xl">
            Editable placeholder slots ready to showcase verified training and professional
            certificates. Update these entries anytime in{" "}
            <code className="font-mono text-xs bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">
              src/data/portfolio.ts
            </code>
            .
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PORTFOLIO_DATA.certificates.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="flex flex-col justify-between p-6 rounded-2xl bg-white dark:bg-slate-900/75 border border-dashed border-slate-300 dark:border-slate-700 shadow-xs hover:shadow-md hover:border-solid hover:border-slate-400 dark:hover:border-slate-600 transition-all duration-200"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 flex items-center justify-center">
                    <FileBadge2 className="w-5 h-5" />
                  </span>
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    {cert.category}
                  </span>
                </div>

                <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white leading-snug">
                  {cert.title}
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5 flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5 shrink-0" />
                  {cert.issuer}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  {cert.date}
                </span>
                {cert.credentialUrl !== "#" ? (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-slate-700 dark:text-slate-200 hover:underline"
                  >
                    View
                    <ExternalLink className="w-3 h-3" />
                  </a>
                ) : (
                  <span className="text-slate-400 dark:text-slate-500">
                    Placeholder
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
