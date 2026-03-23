import React from 'react';
import { Link } from 'react-router-dom';

export default function ModeCard({ title, description, icon, link }) {
  return (
    <Link to={link} className="block group">
      <div className="glass-card rounded-xl p-6 h-full border border-slate-200 dark:border-slate-800 transition-all duration-300 hover:shadow-md hover:-translate-y-1 hover:border-primary/50 bg-white dark:bg-slate-900">
        <div className="bg-slate-50 dark:bg-slate-800 w-12 h-12 rounded-lg flex items-center justify-center mb-4 text-primary group-hover:scale-110 transition-transform">
          {icon}
        </div>
        <h3 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">{title}</h3>
        <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
          {description}
        </p>
      </div>
    </Link>
  );
}
