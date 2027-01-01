import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, TrendingUp, PiggyBank, Sparkles } from 'lucide-react';

export default function HeroIllustration() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="relative"
    >
      <div className="absolute -inset-4 bg-gradient-to-tr from-sky-500/20 via-emerald-500/20 to-navy-600/20 rounded-3xl blur-2xl" />

      <div className="relative card-surface p-6 shadow-xl border border-slate-200/90 dark:border-slate-800">
        {/* Top Mock Window Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-rose-400" />
            <span className="w-3 h-3 rounded-full bg-amber-400" />
            <span className="w-3 h-3 rounded-full bg-emerald-400" />
          </div>
          <span className="text-xs font-medium text-slate-400">
            Sample Preview • FinWise Dashboard
          </span>
        </div>

        {/* Stat Row */}
        <div className="grid grid-cols-3 gap-3 mt-4">
          <div className="p-3 rounded-xl bg-navy-50 dark:bg-slate-800">
            <p className="text-[11px] text-slate-500 dark:text-slate-400">Monthly Income</p>
            <p className="text-base font-bold text-navy-600 dark:text-sky-400 mt-0.5">₹45,000</p>
          </div>
          <div className="p-3 rounded-xl bg-emerald-50 dark:bg-slate-800">
            <p className="text-[11px] text-slate-500 dark:text-slate-400">Monthly Savings</p>
            <p className="text-base font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">₹11,200</p>
          </div>
          <div className="p-3 rounded-xl bg-sky-50 dark:bg-slate-800">
            <p className="text-[11px] text-slate-500 dark:text-slate-400">Health Score</p>
            <p className="text-base font-bold text-sky-600 dark:text-sky-400 mt-0.5">86 / 100</p>
          </div>
        </div>

        {/* 50/30/20 Visual Bars */}
        <div className="mt-5 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/70 space-y-3">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="flex items-center gap-1.5 text-slate-700 dark:text-slate-200">
              <TrendingUp className="w-4 h-4 text-emerald-500" /> 50/30/20 Smart Budget
            </span>
            <span className="text-emerald-600 dark:text-emerald-400">On Track</span>
          </div>
          <div className="space-y-2">
            <div>
              <div className="flex justify-between text-[11px] text-slate-500 mb-1">
                <span>Needs (50%)</span>
                <span>₹21,000 / ₹22,500</span>
              </div>
              <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                <div className="h-full w-[88%] bg-navy-600 rounded-full" />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-[11px] text-slate-500 mb-1">
                <span>Wants (30%)</span>
                <span>₹9,800 / ₹13,500</span>
              </div>
              <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                <div className="h-full w-[72%] bg-sky-500 rounded-full" />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-[11px] text-slate-500 mb-1">
                <span>Savings (20%)</span>
                <span>₹11,200 / ₹9,000</span>
              </div>
              <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                <div className="h-full w-full bg-emerald-500 rounded-full" />
              </div>
            </div>
          </div>
        </div>

        {/* Floating AI & Goal Chips */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-xs font-medium">
            <PiggyBank className="w-3.5 h-3.5" /> Emergency Fund: 75% funded
          </div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-sky-50 dark:bg-sky-500/15 text-sky-700 dark:text-sky-300 text-xs font-medium">
            <Sparkles className="w-3.5 h-3.5" /> AI Tip: Save ₹1,500 more
          </div>
          <div className="inline-flex items-center gap-1.5 text-[11px] text-slate-400">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" /> Private & Secure
          </div>
        </div>
      </div>
    </motion.div>
  );
}
