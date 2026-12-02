"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Download, Linkedin, Mail, ArrowDown, Info } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import FloatingPhotoBadge from "./FloatingPhotoBadge";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function Hero() {
  const { profile } = PORTFOLIO_DATA;
  const [cvNotice, setCvNotice] = useState(false);

  const handleCvClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!profile.cvAvailable) {
      e.preventDefault();
      setCvNotice(true);
      setTimeout(() => setCvNotice(false), 5000);
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex items-center pt-24 pb-16 sm:pt-28 sm:pb-24 overflow-hidden bg-subtle-grid"
    >
      {/* Soft top-right radial highlight */}
      <div
        aria-hidden="true"
        className="absolute -top-24 right-0 w-[34rem] h-[34rem] rounded-full bg-slate-200/40 dark:bg-slate-800/20 blur-3xl pointer-events-none"
      />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Text Column */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 space-y-6"
          >
            {/* Welcome Pill */}
            <motion.div variants={itemVariants} className="inline-flex">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 text-slate-700 dark:text-slate-300 shadow-xs">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                {profile.greeting}
              </span>
            </motion.div>

            {/* Name & Role */}
            <motion.div variants={itemVariants} className="space-y-3">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-slate-900 dark:text-white leading-[1.12]">
                Hi, I&apos;m{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-900 via-slate-700 to-slate-500 dark:from-white dark:via-slate-200 dark:to-slate-400">
                  {profile.name}
                </span>
              </h1>
              <p className="font-display text-lg sm:text-2xl font-medium text-slate-600 dark:text-slate-300">
                {profile.role}
              </p>
            </motion.div>

            {/* Concise Professional Summary */}
            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl"
            >
              {profile.summary}
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-3 pt-2"
            >
              <a
                href={profile.cvUrl}
                download
                onClick={handleCvClick}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-medium bg-slate-900 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200 shadow-sm hover:shadow-md transition-all duration-200"
              >
                <Download className="w-4 h-4" />
                Download CV
              </a>

              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-medium bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all duration-200"
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/70 transition-all duration-200"
              >
                <Mail className="w-4 h-4" />
                Contact Me
              </a>
            </motion.div>

            {/* Helpful CV Notice until CV PDF is added */}
            {cvNotice && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-start gap-2.5 px-4 py-3 rounded-2xl bg-slate-100 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-700 dark:text-slate-300 max-w-xl"
              >
                <Info className="w-4 h-4 mt-0.5 shrink-0 text-slate-500" />
                <span>
                  CV download is ready to activate: place your PDF at{" "}
                  <code className="font-mono text-xs bg-white dark:bg-slate-900 px-1.5 py-0.5 rounded">
                    public/cv/Shintya-Asmarany-CV.pdf
                  </code>{" "}
                  and set <code className="font-mono text-xs">cvAvailable: true</code> in{" "}
                  <code className="font-mono text-xs">src/data/portfolio.ts</code>.
                </span>
              </motion.div>
            )}
          </motion.div>

          {/* Floating Photo Badge Column */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <FloatingPhotoBadge />
          </div>
        </div>

        {/* Subtle Scroll Cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="hidden lg:flex justify-center mt-14"
        >
          <a
            href="#about"
            aria-label="Scroll to About section"
            className="inline-flex items-center gap-2 text-xs font-medium text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors"
          >
            <span>Scroll to explore</span>
            <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
