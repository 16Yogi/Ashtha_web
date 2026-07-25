import React, { useState } from 'react';
import { 
  TrendingUp, Laptop, Users, CheckCircle2, Sparkles, Search, Award, Star 
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

export const Skills: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'TrendingUp': return TrendingUp;
      case 'Laptop': return Laptop;
      case 'Users': return Users;
      default: return Award;
    }
  };

  return (
    <section id="skills" className="py-20 lg:py-28 bg-white dark:bg-[#060e1e] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-sky-100 dark:bg-sky-950/80 border border-sky-200 dark:border-sky-800 text-sky-800 dark:text-sky-300 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Core Competencies</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 dark:text-white tracking-tight">
            Skills & <span className="text-[#002147] dark:text-sky-400">Capabilities</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-base">
            Categorized skills spanning outbound sales execution, business software tools, and executive soft skills.
          </p>

          {/* Search Filter Input */}
          <div className="max-w-md mx-auto pt-4">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Filter skills (e.g. Lead Generation, CRM, Excel)..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#002147] dark:focus:ring-sky-500"
              />
            </div>
          </div>
        </div>

        {/* Categories Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {SKILL_CATEGORIES.map((category, catIdx) => {
            const Icon = getCategoryIcon(category.iconName);
            const filteredSkills = category.skills.filter(s => 
              s.name.toLowerCase().includes(searchTerm.toLowerCase())
            );

            if (filteredSkills.length === 0 && searchTerm) return null;

            return (
              <div
                key={catIdx}
                className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-slate-200/80 dark:border-slate-800">
                    <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#002147] to-sky-500 text-white flex items-center justify-center shadow-md">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-base font-display text-slate-900 dark:text-white">
                        {category.title}
                      </h3>
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">
                        {filteredSkills.length} Verified Skills
                      </span>
                    </div>
                  </div>

                  {/* Skills List with Animated Progress Bars */}
                  <div className="space-y-4">
                    {filteredSkills.map((skill, sIdx) => (
                      <div key={sIdx} className="space-y-1.5 group">
                        <div className="flex justify-between items-center text-xs">
                          <span className="font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                            {skill.highlight && <Star className="w-3 h-3 text-amber-500 fill-amber-500" />}
                            {skill.name}
                          </span>
                          <span className="text-[11px] font-bold text-sky-700 dark:text-sky-400">
                            {skill.level}%
                          </span>
                        </div>

                        {/* Progress Bar Container */}
                        <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[#002147] via-blue-600 to-sky-500 dark:from-sky-500 dark:to-blue-400 transition-all duration-1000 ease-out group-hover:brightness-125"
                            style={{ width: `${skill.level}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Pills */}
                <div className="pt-6 mt-6 border-t border-slate-200/60 dark:border-slate-800 flex flex-wrap gap-1.5">
                  {category.skills.map((s, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 rounded text-[10px] font-medium bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700"
                    >
                      #{s.name.split(' ')[0]}
                    </span>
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
