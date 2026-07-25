import React, { useState } from 'react';
import { 
  Award, ShieldCheck, FileText, Trophy, Microscope, Sparkles, 
  CheckCircle2, ExternalLink, X 
} from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';
import { CertificationItem } from '../types';

export const Certifications: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShieldCheck': return ShieldCheck;
      case 'FileText': return FileText;
      case 'Trophy': return Trophy;
      case 'Microscope': return Microscope;
      case 'Sparkles': return Sparkles;
      default: return Award;
    }
  };

  return (
    <section id="certifications" className="py-20 lg:py-28 bg-slate-50 dark:bg-[#030812] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-sky-100 dark:bg-sky-950/80 border border-sky-200 dark:border-sky-800 text-sky-800 dark:text-sky-300 text-xs font-semibold">
            <Award className="w-3.5 h-3.5" />
            <span>Professional Growth</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 dark:text-white tracking-tight">
            Industry <span className="text-[#002147] dark:text-sky-400">Certifications</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-base">
            Verified specialized credentials in healthcare safety, clinical terminology, research, and cosmetic sciences.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CERTIFICATIONS.map((cert) => {
            const Icon = getIcon(cert.iconName);

            return (
              <div
                key={cert.id}
                onClick={() => setSelectedCert(cert)}
                className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-lg hover:shadow-2xl hover:border-sky-500/50 transition-all duration-300 group cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#002147] to-sky-500 text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-sky-100 dark:bg-sky-950 text-sky-800 dark:text-sky-300 border border-sky-200 dark:border-sky-800">
                      {cert.date}
                    </span>
                  </div>

                  <h3 className="text-base font-bold font-display text-slate-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors mb-1">
                    {cert.title}
                  </h3>

                  <p className="text-xs text-sky-700 dark:text-sky-300 font-medium mb-3">
                    {cert.issuer}
                  </p>

                  <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed mb-4">
                    {cert.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-[#002147] dark:text-sky-400 group-hover:underline">
                  <span>View Details</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Modal for viewing certification */}
        {selectedCert && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-md">
            <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-6">
              
              <div className="flex justify-between items-start">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#002147] text-white flex items-center justify-center shadow-md">
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg font-display text-slate-900 dark:text-white">
                      {selectedCert.title}
                    </h3>
                    <p className="text-xs text-sky-600 dark:text-sky-400 font-medium">
                      {selectedCert.issuer}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedCert(null)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-3 text-xs text-slate-600 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl border border-slate-200 dark:border-slate-700">
                <p className="font-medium text-slate-800 dark:text-slate-100 text-sm">{selectedCert.description}</p>
                
                <div className="pt-2">
                  <h4 className="font-bold text-[10px] uppercase tracking-wider text-slate-400 mb-1">Skills Verified</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedCert.skills.map((s, i) => (
                      <span key={i} className="px-2 py-0.5 rounded text-[10px] font-semibold bg-white dark:bg-slate-700 text-sky-800 dark:text-sky-300 border border-slate-200 dark:border-slate-600">
                        ✓ {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  onClick={() => setSelectedCert(null)}
                  className="px-5 py-2.5 rounded-xl bg-[#002147] text-white text-xs font-semibold hover:bg-blue-900 transition-colors"
                >
                  Close Window
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
};
