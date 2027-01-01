import React from 'react';
import { motion } from 'framer-motion';

export default function StatCard({ title, value, subtitle, icon: Icon, color = 'navy', badge }) {
  const colorMap = {
    navy: 'bg-navy-50 text-navy-600 dark:bg-navy-600/20 dark:text-sky-400',
    emerald: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400',
    sky: 'bg-sky-50 text-sky-600 dark:bg-sky-500/20 dark:text-sky-400',
    amber: 'bg-amber-50 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400',
    rose: 'bg-rose-50 text-rose-600 dark:bg-rose-500/20 dark:text-rose-400',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
      className="card-surface p-5 flex items-start justify-between gap-4"
    >
      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          {title}
        </p>
        <p className="mt-1.5 text-2xl font-bold text-slate-900 dark:text-white truncate">{value}</p>
        {subtitle && (
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 truncate">{subtitle}</p>
        )}
        {badge && (
          <span className="inline-block mt-2 px-2 py-0.5 text-xs font-medium rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
            {badge}
          </span>
        )}
      </div>
      {Icon && (
        <div className={`p-3 rounded-xl shrink-0 ${colorMap[color] || colorMap.navy}`}>
          <Icon className="w-6 h-6" />
        </div>
      )}
    </motion.div>
  );
}
