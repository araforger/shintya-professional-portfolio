"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Award } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export default function FloatingPhotoBadge() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex flex-col items-center justify-center pt-2 pb-6"
    >
      {/* Soft blue ambient depth halo */}
      <div
        aria-hidden="true"
        className="absolute top-20 w-72 h-72 sm:w-80 sm:h-80 rounded-full bg-gradient-to-tr from-blue-300/40 via-sky-200/35 to-indigo-200/35 dark:from-blue-600/20 dark:via-sky-500/15 dark:to-indigo-500/15 blur-3xl pointer-events-none"
      />

      {/* Realistic Lanyard Pendulum Sway Container */}
      <motion.div
        style={{ transformOrigin: "top center" }}
        animate={{
          rotate: [-3.2, 3.2, -3.2],
          y: [0, -6, 0],
        }}
        transition={{
          duration: 5.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        whileHover={{
          scale: 1.02,
          rotate: 0,
          y: -4,
          transition: { type: "spring", stiffness: 260, damping: 20 },
        }}
        className="relative flex flex-col items-center group"
      >
        {/* Lanyard Strap + Metal Swivel Clip */}
        <div className="relative flex flex-col items-center -mb-2 z-20 select-none">
          <svg
            width="110"
            height="72"
            viewBox="0 0 110 72"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="drop-shadow-xs"
          >
            <path d="M18 0 L50 56" stroke="#2563EB" strokeWidth="11" strokeLinecap="butt" />
            <path
              d="M18 0 L50 56"
              stroke="#60A5FA"
              strokeWidth="2"
              strokeDasharray="4 4"
              opacity="0.65"
            />
            <path d="M92 0 L60 56" stroke="#1D4ED8" strokeWidth="11" strokeLinecap="butt" />
            <path
              d="M92 0 L60 56"
              stroke="#93C5FD"
              strokeWidth="2"
              strokeDasharray="4 4"
              opacity="0.55"
            />
            <rect x="44" y="48" width="22" height="11" rx="3" fill="#334155" />
            <rect x="47" y="51" width="16" height="3" rx="1.5" fill="#94A3B8" />
            <circle cx="55" cy="64" r="5" stroke="#64748B" strokeWidth="2.5" fill="none" />
          </svg>
        </div>

        {/* ID Badge Frame */}
        <div className="p-3 rounded-[2rem] bg-white/95 dark:bg-slate-900/90 backdrop-blur-md border border-blue-200/70 dark:border-blue-500/30 shadow-[0_24px_60px_-15px_rgba(37,99,235,0.22)] dark:shadow-[0_24px_60px_-15px_rgba(0,0,0,0.65)]">
          {/* Slot Punch Hole */}
          <div className="w-12 h-2.5 mx-auto mb-2.5 rounded-full bg-slate-200 dark:bg-slate-800 border border-slate-300/80 dark:border-slate-700 shadow-inner" />

          {/* Portrait frame preserving face, hijab, graduation cap, and gown */}
          <div className="relative w-64 h-80 sm:w-72 sm:h-92 rounded-[1.45rem] overflow-hidden bg-slate-100 dark:bg-slate-800">
            <Image
              src={PORTFOLIO_DATA.profile.graduationPhoto}
              alt={PORTFOLIO_DATA.profile.graduationPhotoAlt}
              fill
              priority
              sizes="(max-width: 640px) 256px, 288px"
              className="object-cover object-[50%_18%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent pointer-events-none"
            />
          </div>

          {/* Badge Footer */}
          <div className="mt-3 px-1 flex items-center justify-between">
            <div>
              <p className="font-display text-sm font-bold text-blue-600 dark:text-blue-400 leading-tight">
                {PORTFOLIO_DATA.profile.name}
              </p>
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Logistics &amp; Warehouse
              </p>
            </div>
            <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold bg-blue-50 dark:bg-blue-500/15 text-blue-600 dark:text-blue-300 border border-blue-200/70 dark:border-blue-500/30">
              ID • POLIBATAM
            </span>
          </div>
        </div>

        {/* Floating Academic Honors Pill */}
        <motion.div
          animate={{ y: [0, 4, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
          className="absolute -bottom-4 -left-4 sm:-left-6 flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-blue-200/80 dark:border-blue-500/30 shadow-lg"
        >
          <span className="flex items-center justify-center w-8 h-8 rounded-xl bg-blue-50 dark:bg-blue-500/15 text-blue-600 dark:text-blue-400">
            <Award className="w-4 h-4" />
          </span>
          <div className="leading-tight">
            <p className="text-xs font-semibold text-slate-900 dark:text-white">
              Cum Laude
            </p>
            <p className="text-[11px] text-blue-600 dark:text-blue-400 font-medium">
              GPA 3.64 / 4.00
            </p>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
