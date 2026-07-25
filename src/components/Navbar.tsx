import React, { useState, useEffect } from 'react';
import { 
  Menu, X, Moon, Sun, Download, Mail, Phone, Award, Briefcase, 
  User, CheckCircle2, Star, Sparkles, ArrowUpRight 
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  onOpenResume: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ darkMode, setDarkMode, onOpenResume }) => {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      setScrollProgress(totalScroll > 0 ? (currentScroll / totalScroll) * 100 : 0);
      setScrolled(currentScroll > 20);

      // Section spy
      const sections = ['hero', 'about', 'experience', 'skills', 'achievements', 'education', 'certifications', 'why-hire-me', 'testimonials', 'contact'];
      for (const sec of sections) {
        const el = document.getElementById(sec);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveSection(sec);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Experience', href: '#experience', id: 'experience' },
    { label: 'Skills', href: '#skills', id: 'skills' },
    { label: 'Achievements', href: '#achievements', id: 'achievements' },
    { label: 'Education', href: '#education', id: 'education' },
    { label: 'Why Hire Me', href: '#why-hire-me', id: 'why-hire-me' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <>
      {/* Scroll Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-slate-200 dark:bg-slate-800 z-50">
        <div 
          className="h-full bg-gradient-to-r from-sky-500 via-blue-600 to-[#002147] transition-all duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Main Header */}
      <header 
        className={`fixed top-1 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled 
            ? 'bg-white/90 dark:bg-[#002147]/90 backdrop-blur-md shadow-lg shadow-slate-900/5 border-b border-slate-200/50 dark:border-white/10 py-3' 
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo & Status Badge */}
          <a href="#hero" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#002147] via-blue-700 to-sky-500 flex items-center justify-center text-white font-bold font-display text-lg shadow-md group-hover:scale-105 transition-transform">
              AJ
            </div>
            <div className="flex flex-col">
              <span className="font-bold font-display text-lg tracking-tight text-[#002147] dark:text-white flex items-center gap-1.5">
                {PERSONAL_INFO.name}
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" title="Available for Hiring" />
              </span>
              <span className="text-[11px] font-medium text-slate-500 dark:text-sky-300/80 -mt-0.5">
                Sales & Business Executive
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1 bg-slate-100/80 dark:bg-white/10 p-1.5 rounded-2xl backdrop-blur-sm border border-slate-200/60 dark:border-white/10">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-[#002147] text-white dark:bg-sky-500 dark:text-slate-950 font-semibold shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:text-[#002147] dark:hover:text-white hover:bg-white/60 dark:hover:bg-white/10'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}

            {/* Dark / Light Mode Toggle Button inside menu */}
            <div className="h-4 w-px bg-slate-300 dark:bg-white/20 mx-1" />
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-1.5 rounded-xl text-slate-600 dark:text-slate-300 hover:text-[#002147] dark:hover:text-sky-400 hover:bg-white/60 dark:hover:bg-white/10 transition-colors flex items-center justify-center cursor-pointer"
              aria-label="Toggle theme"
              title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700 dark:text-slate-200" />}
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex items-center space-x-2 lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-[#002147] text-white dark:bg-sky-500 dark:text-slate-950"
              aria-label="Open navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white/95 dark:bg-[#002147]/95 backdrop-blur-xl border-b border-slate-200 dark:border-white/10 px-6 py-6 mt-3 shadow-2xl transition-all">
            <nav className="flex flex-col space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2.5 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors flex items-center justify-between"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-4 h-4 opacity-50" />
                </a>
              ))}

              <button
                onClick={() => setDarkMode(!darkMode)}
                className="px-4 py-2.5 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors flex items-center justify-between w-full cursor-pointer"
              >
                <span className="flex items-center space-x-2">
                  {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700 dark:text-slate-200" />}
                  <span>{darkMode ? 'Light Mode' : 'Dark Mode'}</span>
                </span>
              </button>
            </nav>
          </div>
        )}
      </header>
    </>
  );
};
