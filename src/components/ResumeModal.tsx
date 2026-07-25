import React from 'react';
import { X, Download, Mail, Phone, MapPin, Linkedin, Award, Briefcase, GraduationCap, CheckCircle } from 'lucide-react';
import { PERSONAL_INFO, EXPERIENCES, EDUCATION_DATA, CERTIFICATIONS, SKILL_CATEGORIES } from '../data/portfolioData';
import confetti from 'canvas-confetti';

const resumePdfUrl = new URL('../../assets/resume.pdf', import.meta.url).href;

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handleDownloadTrigger = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
    });

    const link = document.createElement('a');
    link.href = resumePdfUrl;
    link.download = 'Aastha-Jain-Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/70 backdrop-blur-md overflow-y-auto">
      <div 
        className="relative w-full max-w-4xl bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 rounded-2xl shadow-2xl overflow-hidden my-8 border border-slate-200 dark:border-slate-800 transition-all max-h-[90vh] flex flex-col"
        id="resume-content-modal"
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#002147] text-white print:hidden">
          <div className="flex items-center space-x-2">
            <GraduationCap className="w-5 h-5 text-sky-400" />
            <span className="font-semibold text-lg font-display">Aastha Jain — Official Curriculum Vitae</span>
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={handleDownloadTrigger}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-sky-500 hover:bg-sky-600 text-white text-xs font-medium transition-colors shadow-sm"
              title="Download or Print Resume"
            >
              <Download className="w-4 h-4" />
              <span>Download PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Body */}
        <div className="p-6 sm:p-10 overflow-y-auto space-y-8 text-sm leading-relaxed" id="printable-resume">
          {/* Resume Header */}
          <div className="border-b border-slate-200 dark:border-slate-800 pb-6">
            <h1 className="text-3xl font-bold font-display text-[#002147] dark:text-sky-400">{PERSONAL_INFO.name}</h1>
            <p className="text-base font-medium text-sky-700 dark:text-sky-300 mt-1">{PERSONAL_INFO.role}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 max-w-3xl">{PERSONAL_INFO.resumeSummary}</p>

            <div className="flex flex-wrap gap-4 mt-4 text-xs text-slate-600 dark:text-slate-300">
              <span className="flex items-center gap-1">
                <Mail className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
                {PERSONAL_INFO.email}
              </span>
              <span className="flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
                {PERSONAL_INFO.phone}
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
                {PERSONAL_INFO.location}
              </span>
              <a 
                href={PERSONAL_INFO.linkedin} 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center gap-1 text-sky-600 dark:text-sky-400 hover:underline"
              >
                <Linkedin className="w-3.5 h-3.5" />
                LinkedIn Profile
              </a>
            </div>
          </div>

          {/* Education */}
          <div>
            <h2 className="text-base font-bold font-display text-[#002147] dark:text-sky-400 uppercase tracking-wider mb-3 flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-sky-500" /> Education
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {EDUCATION_DATA.map((edu) => (
                <div key={edu.id} className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-slate-900 dark:text-white">{edu.degree}</h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{edu.institution}</p>
                    </div>
                    <span className="px-2 py-0.5 rounded text-xs font-bold bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300 border border-sky-200 dark:border-sky-800">
                      {edu.cgpa}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Professional Experience */}
          <div>
            <h2 className="text-base font-bold font-display text-[#002147] dark:text-sky-400 uppercase tracking-wider mb-3 flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-sky-500" /> Work Experience
            </h2>
            <div className="space-y-4">
              {EXPERIENCES.map((exp) => (
                <div key={exp.id} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                    <div>
                      <h3 className="font-bold text-slate-900 dark:text-white text-base">{exp.role}</h3>
                      <p className="text-xs text-sky-600 dark:text-sky-400 font-medium">{exp.company}</p>
                    </div>
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400 bg-white dark:bg-slate-700 px-2.5 py-1 rounded-full border border-slate-200 dark:border-slate-600 self-start sm:self-auto">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="list-disc list-inside space-y-1 text-xs text-slate-600 dark:text-slate-300">
                    {exp.highlights.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Skills Breakdown */}
          <div>
            <h2 className="text-base font-bold font-display text-[#002147] dark:text-sky-400 uppercase tracking-wider mb-3 flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-sky-500" /> Core Competencies
            </h2>
            <div className="grid sm:grid-cols-3 gap-4">
              {SKILL_CATEGORIES.map((cat, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                  <h3 className="font-semibold text-xs text-slate-900 dark:text-white mb-2 uppercase tracking-wide">{cat.title}</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {cat.skills.map((s, i) => (
                      <span key={i} className="px-2 py-0.5 rounded text-[11px] bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-200">
                        {s.name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h2 className="text-base font-bold font-display text-[#002147] dark:text-sky-400 uppercase tracking-wider mb-3 flex items-center gap-2">
              <Award className="w-4 h-4 text-sky-500" /> Key Certifications
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
              {CERTIFICATIONS.map((cert) => (
                <div key={cert.id} className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 flex items-center space-x-2">
                  <Award className="w-4 h-4 text-sky-500 flex-shrink-0" />
                  <span className="font-medium text-slate-800 dark:text-slate-200 truncate">{cert.title}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer actions */}
        <div className="p-4 bg-slate-100 dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 flex justify-between items-center text-xs print:hidden">
          <span className="text-slate-500 dark:text-slate-400">Target Role: Sales & Business Executive</span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 font-medium text-slate-800 dark:text-slate-100 transition-colors"
          >
            Close Resume
          </button>
        </div>
      </div>
    </div>
  );
};
