import React from 'react';
import { 
  MessageSquare, HeartHandshake, Target, TrendingUp, CheckCircle2, 
  Sparkles, ShieldCheck, Zap 
} from 'lucide-react';
import { WHY_HIRE_ME } from '../data/portfolioData';

export const WhyHireMe: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'MessageSquare': return MessageSquare;
      case 'HeartHandshake': return HeartHandshake;
      case 'Target': return Target;
      default: return TrendingUp;
    }
  };

  return (
    <section id="why-hire-me" className="py-20 lg:py-28 bg-white dark:bg-[#060e1e] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-sky-100 dark:bg-sky-950/80 border border-sky-200 dark:border-sky-800 text-sky-800 dark:text-sky-300 text-xs font-semibold">
            <Zap className="w-3.5 h-3.5" />
            <span>Value Proposition</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 dark:text-white tracking-tight">
            Why <span className="text-[#002147] dark:text-sky-400">Hire Me?</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-base">
            Four core pillars defining my daily work ethic, communication style, and sales execution strategy.
          </p>
        </div>

        {/* 4 Modern Feature Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_HIRE_ME.map((card, idx) => {
            const Icon = getIcon(card.iconName);

            return (
              <div
                key={idx}
                className="p-7 rounded-3xl bg-slate-50 dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 shadow-xl hover:shadow-2xl hover:border-sky-500/50 hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#002147] via-blue-800 to-sky-500 text-white flex items-center justify-center shadow-lg mb-6 group-hover:scale-110 transition-transform">
                    <Icon className="w-7 h-7" />
                  </div>

                  <div className="flex items-center gap-1.5 text-xs font-extrabold text-emerald-600 dark:text-emerald-400 mb-1">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Pillar 0{idx + 1}</span>
                  </div>

                  <h3 className="text-lg font-bold font-display text-slate-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors mb-1">
                    {card.title}
                  </h3>

                  <p className="text-xs font-semibold text-sky-700 dark:text-sky-300 mb-3">
                    {card.subtitle}
                  </p>

                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                    {card.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800 space-y-2">
                  {card.points.map((pt, pIdx) => (
                    <div key={pIdx} className="flex items-start space-x-2 text-[11px] text-slate-700 dark:text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-sky-500 flex-shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
