"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Truck,
  Warehouse,
  Boxes,
  ClipboardCheck,
  ScanBarcode,
  RefreshCw,
  FileSpreadsheet,
  Package,
  Database,
  Table,
  Cpu,
  Factory,
  Eye,
  ShieldCheck,
  FileText,
} from "lucide-react";
import { PORTFOLIO_DATA, type SkillCategory, type SkillItem } from "@/data/portfolio";

const ICON_MAP: Record<SkillItem["icon"], React.ComponentType<{ className?: string }>> = {
  truck: Truck,
  warehouse: Warehouse,
  boxes: Boxes,
  clipboardCheck: ClipboardCheck,
  scanBarcode: ScanBarcode,
  refreshCw: RefreshCw,
  fileSpreadsheet: FileSpreadsheet,
  package: Package,
  database: Database,
  table: Table,
  cpu: Cpu,
  factory: Factory,
  eye: Eye,
  shieldCheck: ShieldCheck,
  fileText: FileText,
};

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory>("All");

  const filteredSkills =
    selectedCategory === "All"
      ? PORTFOLIO_DATA.skills
      : PORTFOLIO_DATA.skills.filter((skill) => skill.category === selectedCategory);

  return (
    <section
      id="skills"
      className="py-20 sm:py-28 bg-slate-50/70 dark:bg-slate-900/30 border-y border-slate-200/60 dark:border-slate-800/60"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="mb-10"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400 mb-3">
            Skills &amp; Technologies
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Operational &amp; Technical Capabilities
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mt-3 max-w-2xl">
            Filter by domain to explore my core competencies across logistics, inventory
            management, enterprise systems, and quality-focused production.
          </p>
        </motion.div>

        {/* Interactive Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="flex flex-wrap gap-2 mb-10"
        >
          {PORTFOLIO_DATA.skillCategories.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`relative px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? "text-white dark:text-slate-950"
                    : "text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="skills-filter-pill"
                    className="absolute inset-0 rounded-full bg-slate-900 dark:bg-white -z-0"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => {
              const Icon = ICON_MAP[skill.icon];
              return (
                <motion.div
                  key={skill.name}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                  className="group p-5 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-md hover:-translate-y-0.5 hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-200"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 flex items-center justify-center shrink-0 group-hover:bg-slate-900 group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-slate-950 transition-colors duration-200">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                        {skill.name}
                      </h3>
                      <p className="text-xs font-medium text-slate-400 dark:text-slate-500 mt-0.5">
                        {skill.category}
                      </p>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                        {skill.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
