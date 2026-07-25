import React, { useState, useEffect, useRef } from 'react';
import { ShoppingBag, Users, Target, CheckCircle2, Award, Sparkles } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolioData';

export const Achievements: React.FC = () => {
  const [hasAnimated, setHasAnimated] = useState(false);
  const [counts, setCounts] = useState<{ [key: string]: number }>({});
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          startCounting();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  const startCounting = () => {
    ACHIEVEMENTS.forEach((ach) => {
      let start = 0;
      const end = ach.number;
      const duration = 1500;
      const increment = Math.max(1, Math.floor(end / 40));
      const stepTime = Math.abs(Math.floor(duration / (end / increment)));

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          start = end;
          clearInterval(timer);
        }
        setCounts((prev) => ({ ...prev, [ach.id]: start }));
      }, stepTime);
    });
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShoppingBag': return ShoppingBag;
      case 'Users': return Users;
      case 'Target': return Target;
      default: return CheckCircle2;
    }
  };

  return (
    <section 
      id="achievements" 
      ref={sectionRef}
      className="py-20 lg:py-28 bg-[#002147] text-white relative overflow-hidden"
    >
      {/* Background Decorative Mesh & Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-sky-900/30 via-[#002147] to-slate-950 pointer-events-none" />
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-sky-300 text-xs font-semibold backdrop-blur-md">
            <Award className="w-3.5 h-3.5 text-sky-400" />
            <span>Proven Benchmarks</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display tracking-tight text-white">
            Key <span className="text-sky-400">Achievements & Metrics</span>
          </h2>
          <p className="text-sky-100/80 text-base">
            Tangible business impact delivered across product design, customer service, and campaign compliance.
          </p>
        </div>

        {/* Counter Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ACHIEVEMENTS.map((ach) => {
            const Icon = getIcon(ach.iconName);
            const currentVal = counts[ach.id] || 0;

            return (
              <div
                key={ach.id}
                className="p-8 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-sky-400/50 hover:bg-white/10 transition-all duration-300 group text-center"
              >
                <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-gradient-to-tr from-sky-400 to-blue-600 text-slate-950 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <Icon className="w-7 h-7" />
                </div>

                {/* Animated Counter Display */}
                <div className="text-4xl sm:text-5xl font-black font-display text-white tracking-tight mb-2">
                  <span>{currentVal}</span>
                  <span className="text-sky-400">{ach.suffix}</span>
                </div>

                <h3 className="font-bold text-base font-display text-sky-200 mb-1">
                  {ach.label}
                </h3>

                <p className="text-xs text-slate-300 font-normal">
                  {ach.sublabel}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
