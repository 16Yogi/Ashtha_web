import React, { useState } from 'react';
import { Quote, Star, ChevronLeft, ChevronRight, MessageSquare, Sparkles } from 'lucide-react';
import { TESTIMONIALS } from '../data/portfolioData';

export const Testimonials: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);

  const nextTestimonial = () => {
    setActiveIdx((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevTestimonial = () => {
    setActiveIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <section id="testimonials" className="py-20 lg:py-28 bg-slate-50 dark:bg-[#030812] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-sky-100 dark:bg-sky-950/80 border border-sky-200 dark:border-sky-800 text-sky-800 dark:text-sky-300 text-xs font-semibold">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Endorsements</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 dark:text-white tracking-tight">
            Professional <span className="text-[#002147] dark:text-sky-400">Testimonials</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-base">
            Feedback from campaign leads, e-commerce collaborators, and clinical supervisors.
          </p>
        </div>

        {/* Testimonials Cards Grid & Carousel */}
        <div className="grid lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((test, index) => (
            <div
              key={test.id}
              className={`p-8 rounded-3xl bg-white dark:bg-slate-900 border transition-all duration-300 flex flex-col justify-between shadow-xl relative ${
                index === activeIdx
                  ? 'border-sky-500 ring-2 ring-sky-500/20 scale-102'
                  : 'border-slate-200/80 dark:border-slate-800 opacity-90'
              }`}
            >
              {/* Quote Mark */}
              <div className="absolute top-6 right-6 text-sky-500/10 dark:text-sky-400/10">
                <Quote className="w-12 h-12" />
              </div>

              <div>
                {/* Star rating */}
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                <p className="text-sm text-slate-700 dark:text-slate-300 italic leading-relaxed mb-6 relative z-10">
                  "{test.content}"
                </p>
              </div>

              {/* Author info */}
              <div className="flex items-center space-x-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                <img
                  src={test.avatar}
                  alt={test.name}
                  className="w-11 h-11 rounded-full object-cover border-2 border-sky-500/30"
                  loading="lazy"
                />
                <div>
                  <h3 className="font-bold text-sm font-display text-slate-900 dark:text-white">
                    {test.name}
                  </h3>
                  <p className="text-xs text-sky-700 dark:text-sky-400 font-medium">
                    {test.role}
                  </p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">
                    {test.company}
                  </p>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
