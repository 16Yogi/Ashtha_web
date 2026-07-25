import React from 'react';
import { Mail, Phone, MapPin, Linkedin, ArrowUp, GraduationCap, Heart, Award } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface FooterProps {
  onOpenResume: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenResume }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#002147] text-white pt-16 pb-12 relative overflow-hidden border-t border-white/10">
      {/* Decorative Glow */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-400 to-blue-600 text-slate-950 font-bold font-display text-lg flex items-center justify-center shadow-lg">
                AJ
              </div>
              <span className="font-bold font-display text-xl tracking-tight text-white">
                {PERSONAL_INFO.name}
              </span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Sales & Business Executive, Customer Relationship Specialist, and Pharmacy Graduate dedicated to driving business growth and long-term client trust.
            </p>
            <div className="pt-2">
              <button
                onClick={onOpenResume}
                className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold text-sky-300 transition-colors"
              >
                View Official CV / Resume
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-sm font-display text-sky-300 uppercase tracking-wider mb-4">
              Quick Navigation
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-300">
              <li><a href="#about" className="hover:text-sky-400 transition-colors">About Me</a></li>
              <li><a href="#experience" className="hover:text-sky-400 transition-colors">Work Experience</a></li>
              <li><a href="#skills" className="hover:text-sky-400 transition-colors">Skills & Capabilities</a></li>
              <li><a href="#achievements" className="hover:text-sky-400 transition-colors">Achievements</a></li>
              <li><a href="#education" className="hover:text-sky-400 transition-colors">Education & Academics</a></li>
              <li><a href="#certifications" className="hover:text-sky-400 transition-colors">Certifications</a></li>
              <li><a href="#why-hire-me" className="hover:text-sky-400 transition-colors">Why Hire Me</a></li>
            </ul>
          </div>

          {/* Contact Summary */}
          <div>
            <h4 className="font-bold text-sm font-display text-sky-300 uppercase tracking-wider mb-4">
              Direct Contact
            </h4>
            <ul className="space-y-3 text-xs text-slate-300">
              <li className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-sky-400 flex-shrink-0" />
                <a href={`mailto:${PERSONAL_INFO.email}`} className="hover:underline">{PERSONAL_INFO.email}</a>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-sky-400 flex-shrink-0" />
                <a href={`tel:${PERSONAL_INFO.phone}`} className="hover:underline">{PERSONAL_INFO.phone}</a>
              </li>
              <li className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-sky-400 flex-shrink-0" />
                <span>{PERSONAL_INFO.location}</span>
              </li>
            </ul>
          </div>

          {/* Social & Action */}
          <div className="space-y-4">
            <h4 className="font-bold text-sm font-display text-sky-300 uppercase tracking-wider mb-4">
              Connect Online
            </h4>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-[#0A66C2] hover:bg-[#084e96] text-white text-xs font-semibold shadow-md transition-colors"
            >
              <Linkedin className="w-4 h-4" />
              <span>LinkedIn Profile</span>
            </a>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Based in Indore, MP. Available for immediate relocation and remote sales campaigns.
            </p>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>© {new Date().getFullYear()} Aastha Jain. All rights reserved. Optimized for Sales & Business Executive Roles.</p>

          <button
            onClick={scrollToTop}
            className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-sky-300 font-medium transition-colors"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>
    </footer>
  );
};
