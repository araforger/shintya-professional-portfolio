import { ArrowUp } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="py-10 border-t border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#0B0F19]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <p className="font-display font-semibold text-slate-900 dark:text-white">
            {PORTFOLIO_DATA.profile.name}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            &copy; {year} {PORTFOLIO_DATA.profile.name}. All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-5 text-xs font-medium text-slate-500 dark:text-slate-400">
          <a href="#about" className="hover:text-slate-900 dark:hover:text-white transition-colors">
            About
          </a>
          <a href="#skills" className="hover:text-slate-900 dark:hover:text-white transition-colors">
            Skills
          </a>
          <a href="#experience" className="hover:text-slate-900 dark:hover:text-white transition-colors">
            Experience
          </a>
          <a href="#contact" className="hover:text-slate-900 dark:hover:text-white transition-colors">
            Contact
          </a>
          <a
            href="#hero"
            aria-label="Back to top"
            className="p-2 rounded-full border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
