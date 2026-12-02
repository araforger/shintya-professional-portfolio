"use client";

import { motion } from "framer-motion";
import { GraduationCap, Briefcase, Award } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export default function Timeline() {
  return (
    <section
      id="journey"
      className="py-20 sm:py-28 bg-slate-50/70 dark:bg-slate-900/30 border-y border-slate-200/60 dark:border-slate-800/60"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="mb-14"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400 mb-3">
            Education &amp; Journey
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Academic Foundation &amp; Career Path
          </h2>
        </motion.div>

        <div className="relative pl-8 sm:pl-10 space-y-8 before:content-[''] before:absolute before:left-[15px] sm:before:left-[19px] before:top-2 before:bottom-2 before:w-px before:bg-slate-200 dark:before:bg-slate-800">
          {PORTFOLIO_DATA.timeline.map((item, idx) => {
            const isEducation = item.type === "education";
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative"
              >
                {/* Node Icon */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-8 sm:-left-10 top-5 w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center border-2 shadow-xs ${
                    isEducation
                      ? "bg-slate-900 text-white border-white dark:bg-white dark:text-slate-950 dark:border-slate-900"
                      : "bg-white text-slate-700 border-slate-200 dark:bg-slate-900 dark:text-slate-200 dark:border-slate-700"
                  }`}
                >
                  {isEducation ? (
                    <GraduationCap className="w-4 h-4 sm:w-5 sm:h-5" />
                  ) : (
                    <Briefcase className="w-4 h-4 sm:w-5 sm:h-5" />
                  )}
                </span>

                {/* Card */}
                <div className="p-6 sm:p-7 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-md transition-shadow duration-200">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {item.period}
                    </span>
                    {item.badge && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200">
                        {isEducation && <Award className="w-3.5 h-3.5 text-rose-500" />}
                        {item.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mt-0.5">
                    {item.institution}
                  </p>
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">
                    {item.description}
                  </p>

                  {item.highlights && item.highlights.length > 0 && (
                    <ul className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 space-y-1.5">
                      {item.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="text-sm text-slate-600 dark:text-slate-400 flex items-center gap-2"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-500 shrink-0" />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
