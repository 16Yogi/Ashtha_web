import React, { useState } from 'react';
import { 
  Briefcase, Calendar, CheckCircle2, ChevronRight, Tag, 
  Sparkles, Filter, Building2, ShoppingBag, PhoneCall, ShieldAlert, FileText 
} from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';

export const Experience: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'sales' | 'design' | 'healthcare'>('all');

  const categories = [
    { label: 'All Roles', value: 'all' },
    { label: 'Sales & Biz Dev', value: 'sales' },
    { label: 'Branding & E-Commerce', value: 'design' },
    { label: 'Healthcare & QA', value: 'healthcare' },
  ];

  const filteredExperiences = activeCategory === 'all' 
    ? EXPERIENCES 
    : EXPERIENCES.filter(exp => exp.category === activeCategory);

  const getRoleIcon = (cat: string) => {
    switch (cat) {
      case 'sales': return PhoneCall;
      case 'design': return ShoppingBag;
      case 'healthcare': return ShieldAlert;
      default: return Briefcase;
    }
  };

  return (
    <section id="experience" className="py-20 lg:py-28 bg-slate-50 dark:bg-[#030812] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-sky-100 dark:bg-sky-950/80 border border-sky-200 dark:border-sky-800 text-sky-800 dark:text-sky-300 text-xs font-semibold">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Career History</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 dark:text-white tracking-tight">
            Professional <span className="text-[#002147] dark:text-sky-400">Experience</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-base">
            Demonstrated growth across outbound sales, independent entrepreneurship, quality compliance, and client communications.
          </p>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-6">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value as any)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                  activeCategory === cat.value
                    ? 'bg-[#002147] dark:bg-sky-500 text-white dark:text-slate-950 shadow-md scale-105'
                    : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Timeline Line */}
          <div className="absolute top-0 bottom-0 left-4 sm:left-1/2 w-0.5 bg-gradient-to-b from-[#002147] via-sky-500 to-slate-300 dark:to-slate-800 -translate-x-1/2 hidden sm:block" />

          <div className="space-y-8 relative">
            {filteredExperiences.map((exp, index) => {
              const Icon = getRoleIcon(exp.category);
              const isEven = index % 2 === 0;

              return (
                <div 
                  key={exp.id} 
                  className={`relative flex flex-col sm:flex-row items-center ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline Badge Center Node */}
                  <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#002147] dark:bg-sky-500 border-4 border-white dark:border-slate-900 text-white dark:text-slate-950 flex items-center justify-center shadow-lg z-10 hidden sm:flex">
                    <Icon className="w-4 h-4" />
                  </div>

                  {/* Card Box */}
                  <div className={`w-full sm:w-[calc(50%-2.5rem)] ${isEven ? 'sm:pr-0' : 'sm:pl-0'}`}>
                    <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 group">
                      
                      {/* Header info */}
                      <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                        <div>
                          <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-sky-100 dark:bg-sky-950 text-sky-800 dark:text-sky-300 border border-sky-200 dark:border-sky-800 mb-1.5">
                            {exp.badge || exp.category}
                          </span>
                          <h3 className="text-lg font-bold font-display text-slate-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                            {exp.role}
                          </h3>
                          <p className="text-xs font-semibold text-sky-700 dark:text-sky-300 flex items-center gap-1 mt-0.5">
                            <Building2 className="w-3.5 h-3.5" />
                            {exp.company}
                          </p>
                        </div>

                        <div className="flex items-center gap-1 text-xs font-medium text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-lg">
                          <Calendar className="w-3.5 h-3.5 text-sky-500" />
                          <span>{exp.period}</span>
                        </div>
                      </div>

                      <p className="text-xs text-slate-600 dark:text-slate-300 mb-4 font-normal">
                        {exp.description}
                      </p>

                      {/* Highlights */}
                      <div className="space-y-2 mb-4">
                        <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                          Key Achievements & Responsibilities
                        </h4>
                        <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                          {exp.highlights.map((item, idx) => (
                            <li key={idx} className="flex items-start space-x-2">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Skill Tags */}
                      <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-1.5">
                        {exp.skillsUsed.map((skill, sIdx) => (
                          <span
                            key={sIdx}
                            className="px-2 py-0.5 rounded text-[10px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>

                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
