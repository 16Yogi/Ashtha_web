import React from 'react';
import { GraduationCap, Award, CheckCircle2, Sparkles, BookOpen } from 'lucide-react';
import { EDUCATION_DATA } from '../data/portfolioData';

export const Education: React.FC = () => {
  return (
    <section id="education" className="py-20 lg:py-28 bg-white dark:bg-[#060e1e] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-sky-100 dark:bg-sky-950/80 border border-sky-200 dark:border-sky-800 text-sky-800 dark:text-sky-300 text-xs font-semibold">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Academic Qualifications</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 dark:text-white tracking-tight">
            Education & <span className="text-[#002147] dark:text-sky-400">Academics</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-base">
            Post-graduate and graduate level pharmacy qualifications showcasing academic rigor and analytical excellence.
          </p>
        </div>

        {/* Dual Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {EDUCATION_DATA.map((edu) => (
            <div
              key={edu.id}
              className="p-8 rounded-3xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 shadow-xl hover:shadow-2xl transition-all duration-300 relative overflow-hidden group flex flex-col justify-between"
            >
              {/* Corner accent glow */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-sky-500/10 rounded-bl-full pointer-events-none group-hover:scale-110 transition-transform" />

              <div>
                <div className="flex justify-between items-start mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#002147] to-blue-700 text-white flex items-center justify-center shadow-lg">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  
                  {/* CGPA Badge */}
                  <div className="px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/80 border border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs font-extrabold shadow-xs">
                    {edu.cgpa}
                  </div>
                </div>

                <h3 className="text-xl font-bold font-display text-slate-900 dark:text-white mb-1">
                  {edu.degree}
                </h3>

                <p className="text-xs font-semibold text-sky-700 dark:text-sky-400 mb-4 flex items-center gap-1">
                  <BookOpen className="w-3.5 h-3.5" />
                  {edu.institution}
                </p>

                <div className="space-y-2 pt-4 border-t border-slate-200/80 dark:border-slate-800">
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Academic Highlights
                  </h4>
                  <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
                    {edu.highlights.map((h, i) => (
                      <li key={i} className="flex items-start space-x-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200/60 dark:border-slate-800 flex justify-between items-center text-xs text-slate-500">
                <span>Degree Status: Verified</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">{edu.period}</span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
