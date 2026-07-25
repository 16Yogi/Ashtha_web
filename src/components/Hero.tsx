import React, { useState, useEffect } from 'react';
import { 
  Download, Mail, Phone, MapPin, ArrowRight, Sparkles, 
  CheckCircle, Briefcase, TrendingUp, Users, ShieldCheck, Award 
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

const profileImageUrl = new URL('../../assets/11.png', import.meta.url).href;

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  // Typing Effect
  const titles = [
    'Sales & Business Executive',
    'Customer Relationship Specialist',
    'Business Development Professional',
    'Outbound Campaign Lead',
  ];
  const [currentTitleIndex, setCurrentTitleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const fullText = titles[currentTitleIndex];
    const typingSpeed = isDeleting ? 40 : 80;

    const timer = setTimeout(() => {
      if (!isDeleting && displayedText.length < fullText.length) {
        setDisplayedText(fullText.slice(0, displayedText.length + 1));
      } else if (!isDeleting && displayedText.length === fullText.length) {
        setTimeout(() => setIsDeleting(true), 1800);
      } else if (isDeleting && displayedText.length > 0) {
        setDisplayedText(fullText.slice(0, displayedText.length - 1));
      } else if (isDeleting && displayedText.length === 0) {
        setIsDeleting(false);
        setCurrentTitleIndex((prev) => (prev + 1) % titles.length);
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, currentTitleIndex]);

  return (
    <section id="hero" className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden bg-slate-50 dark:bg-[#030812]">
      {/* Background Decorative Oxford Blue Gradients & Blobs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-br from-[#002147]/10 via-sky-500/5 to-transparent blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-sky-500/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column — Text & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Status Pill */}
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-sky-100 dark:bg-sky-950/80 border border-sky-200 dark:border-sky-800 text-sky-800 dark:text-sky-300 text-xs font-semibold shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
              <span>Available for Immediate Business & Sales Roles</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-display tracking-tight text-slate-900 dark:text-white leading-[1.1]">
              Hi, I'm{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#002147] via-blue-700 to-sky-500 dark:from-sky-400 dark:via-sky-300 dark:to-white">
                {PERSONAL_INFO.name}
              </span>
            </h1>

            {/* Sub Heading with Typing Animation */}
            <div className="h-12 flex items-center justify-center lg:justify-start">
              <span className="text-lg sm:text-xl font-semibold text-sky-700 dark:text-sky-400 font-display">
                {displayedText}
                <span className="animate-pulse border-r-2 border-sky-600 ml-1">&nbsp;</span>
              </span>
            </div>

            {/* Description */}
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Passionate about sales, customer engagement, business development, and building long-term client relationships. Skilled in communication, lead generation, outbound calling, customer handling, and achieving business goals.
            </p>

            {/* Quick Badges */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-2 pt-2 text-xs text-slate-600 dark:text-slate-300">
              <span className="px-3 py-1 rounded-lg bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 shadow-xs flex items-center gap-1.5">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-500" /> Outbound Sales
              </span>
              <span className="px-3 py-1 rounded-lg bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 shadow-xs flex items-center gap-1.5">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-500" /> Lead Generation
              </span>
              <span className="px-3 py-1 rounded-lg bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 shadow-xs flex items-center gap-1.5">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-500" /> M.Pharm & B.Pharm
              </span>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4">
              <button
                onClick={onOpenResume}
                className="flex items-center space-x-2 px-6 py-3.5 rounded-xl bg-[#002147] hover:bg-blue-900 text-white font-semibold text-sm shadow-xl shadow-blue-950/20 hover:scale-[1.02] active:scale-95 transition-all"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </button>

              <a
                href="#contact"
                className="flex items-center space-x-2 px-6 py-3.5 rounded-xl bg-white dark:bg-slate-800 text-[#002147] dark:text-white font-semibold text-sm border border-slate-200 dark:border-slate-700 shadow-sm hover:bg-slate-100 dark:hover:bg-slate-700 transition-all"
              >
                <Mail className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                <span>Contact Me</span>
              </a>

              <a
                href={`tel:${PERSONAL_INFO.phone}`}
                className="flex items-center space-x-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-[#002147] dark:hover:text-sky-400 px-3 py-2 rounded-lg hover:bg-slate-200/50 dark:hover:bg-slate-800/50 transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-emerald-500" />
                <span>Call +91 8305280288</span>
              </a>
            </div>

            {/* Quick Contact Info Strip */}
            <div className="pt-6 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-wrap justify-center lg:justify-start gap-6 text-xs text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-sky-500" />
                <span>{PERSONAL_INFO.location}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Mail className="w-4 h-4 text-sky-500" />
                <span>{PERSONAL_INFO.email}</span>
              </div>
            </div>

          </div>

          {/* Right Column — Professional Visual Display */}
          <div className="lg:col-span-5 flex justify-center relative">
            <div className="relative w-full max-w-md">
              
              {/* Outer Decorative Rings */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-[#002147] via-sky-600 to-blue-400 opacity-20 blur-2xl transform rotate-3 scale-105" />
              
              {/* Main Card */}
              <div className="relative rounded-3xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 shadow-2xl">
                
                {/* Executive Avatar Box */}
                <div className="relative w-full h-80 sm:h-96 rounded-2xl overflow-hidden bg-gradient-to-b from-[#002147] via-[#001733] to-slate-900 flex flex-col justify-between p-6 text-white shadow-inner">
                  
                  {/* Subtle Grid overlay */}
                  <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
                  
                  {/* Top Badge inside card */}
                  <div className="relative z-10 flex justify-between items-center">
                    <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[11px] font-medium tracking-wide">
                      Sales & Business Exec
                    </span>
                    {/* <span className="w-8 h-8 rounded-full bg-sky-500/20 flex items-center justify-center text-sky-300">
                      <TrendingUp className="w-4 h-4" />
                    </span> */}
                  </div>

                  {/* Central Monogram Graphic Avatar */}
                  <div className="relative z-10 my-auto text-center space-y-3">
                      <img
                        src={profileImageUrl}
                        alt="Aastha Jain"
                        className=" object-cover"
                      />
                    {/* <div> */}
                      {/* <h3 className="font-bold text-lg font-display text-white">{PERSONAL_INFO.name}</h3>
                      <p className="text-xs text-sky-300 font-medium">Pharmacy Graduate & Sales Professional</p> */}
                    {/* </div> */}
                  </div>

                  {/* Bottom Stats Strip inside avatar */}
                  <div className="relative z-10 grid grid-cols-2 gap-2 pt-3 border-t border-white/10 text-center text-xs">
                    <div>
                      <div className="font-bold text-sky-400 text-sm">200+</div>
                      <div className="text-[10px] text-slate-300">Products Sold</div>
                    </div>
                    <div>
                      <div className="font-bold text-sky-400 text-sm">8.13</div>
                      <div className="text-[10px] text-slate-300">B.Pharm CGPA</div>
                    </div>
                  </div>

                </div>

                {/* Floating Badge 1 — Top Right */}
                <div className="absolute -top-4 -right-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-3 rounded-2xl shadow-xl flex items-center space-x-2 z-20 animate-bounce duration-1000">
                  {/* <div className="w-8 h-8 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 flex items-center justify-center">
                    <TrendingUp className="w-4 h-4" />
                  </div> */}
                  {/* <div> */}
                    {/* <div className="text-xs font-bold text-slate-900 dark:text-white">Lead Generation</div> */}
                    {/* <div className="text-[10px] text-slate-500 dark:text-slate-400">Outbound Expert</div> */}
                  {/* </div> */}
                </div>

                {/* Floating Badge 2 — Bottom Left */}
                <div className="absolute -bottom-4 -left-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-3 rounded-2xl shadow-xl flex items-center space-x-2 z-20">
                  {/* <div className="w-8 h-8 rounded-xl bg-blue-100 dark:bg-blue-950 text-blue-600 flex items-center justify-center"> */}
                    {/* <Award className="w-4 h-4" /> */}
                  {/* </div> */}
                  {/* <div>
                    <div className="text-xs font-bold text-slate-900 dark:text-white">Customer Handling</div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400">Relationship Mgmt</div>
                  </div> */}
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
