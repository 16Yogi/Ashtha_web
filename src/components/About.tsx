import React from 'react';
import { 
  UserCheck, GraduationCap, PhoneCall, TrendingUp, HeartHandshake, 
  Target, Sparkles, Brain, CheckCircle2, Award, Zap 
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const About: React.FC = () => {
  const coreAttributes = [
    {
      title: 'Pharmacy Graduate',
      desc: 'Solid analytical background with M.Pharm (7.85) and B.Pharm (8.13 CGPA), ensuring meticulous attention to detail and technical comprehension.',
      icon: GraduationCap,
      color: 'from-blue-500 to-indigo-600',
    },
    {
      title: 'Outbound Sales Expertise',
      desc: 'Proven campaign experience in lead generation, outbound cold-calling, script adaptation, and closing conversion pitches.',
      icon: PhoneCall,
      color: 'from-sky-500 to-blue-600',
    },
    {
      title: 'Business Development Mindset',
      desc: 'Hands-on experience running an independent merchandise brand with 200+ unique products, marketing, and sales funnels.',
      icon: TrendingUp,
      color: 'from-[#002147] to-blue-800',
    },
    {
      title: 'Customer-Centric Approach',
      desc: 'Deep empathy and active listening skills learned from patient counseling and client handling, driving retention and satisfaction.',
      icon: HeartHandshake,
      color: 'from-indigo-600 to-purple-600',
    },
    {
      title: 'Excellent Interpersonal Skills',
      desc: 'Articulate verbal & written communicator skilled at building immediate rapport across diverse stakeholder groups.',
      icon: UserCheck,
      color: 'from-emerald-500 to-teal-700',
    },
    {
      title: 'Result-Oriented & Quick Learner',
      desc: 'Highly target-driven professional with rapid adaptability to new products, CRMs, software tools, and market demands.',
      icon: Target,
      color: 'from-rose-500 to-pink-600',
    },
  ];

  return (
    <section id="about" className="py-20 lg:py-28 bg-white dark:bg-[#060e1e] relative overflow-hidden">
      {/* Decorative accent */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-sky-100 dark:bg-sky-950/80 border border-sky-200 dark:border-sky-800 text-sky-800 dark:text-sky-300 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Professional Profile</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 dark:text-white tracking-tight">
            About <span className="text-[#002147] dark:text-sky-400">Aastha Jain</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg">
            A unique synthesis of pharmaceutical analytical discipline and energetic business development drive.
          </p>
        </div>

        {/* Narrative & Key Highlights Grid */}
        <div className="grid lg:grid-cols-12 gap-12 items-center mb-16">
          
          {/* Left Narrative */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 rounded-3xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 shadow-lg space-y-4">
              <h3 className="text-xl font-bold font-display text-[#002147] dark:text-sky-400 flex items-center gap-2">
                <Brain className="w-5 h-5 text-sky-500" />
                The Analytical Advantage
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {PERSONAL_INFO.aboutBio[0]}
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {PERSONAL_INFO.aboutBio[1]}
              </p>

              {/* Bullet checklist */}
              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2.5">
                {PERSONAL_INFO.bioBullets.map((bullet, idx) => (
                  <div key={idx} className="flex items-start space-x-2 text-xs font-medium text-slate-700 dark:text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span>{bullet}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Core Skill Cards */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            {coreAttributes.map((attr, idx) => {
              const Icon = attr.icon;
              return (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-sky-500/50 dark:hover:border-sky-500/50 hover:shadow-xl transition-all group"
                >
                  <div className="flex items-center space-x-3 mb-3">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-tr ${attr.color} text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <h4 className="font-bold text-sm font-display text-slate-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                      {attr.title}
                    </h4>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {attr.desc}
                  </p>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
