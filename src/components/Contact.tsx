import React, { useState } from 'react';
import { 
  Mail, Phone, MapPin, Linkedin, Copy, Sparkles, MessageSquare, Clock 
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Contact: React.FC = () => {
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    showToast(`Copied ${label} to clipboard!`);
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-white dark:bg-[#060e1e] relative">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#002147] text-white px-5 py-3 rounded-2xl shadow-2xl border border-sky-400/30 flex items-center space-x-2 text-xs font-semibold animate-bounce">
          <Sparkles className="w-4 h-4 text-sky-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-sky-100 dark:bg-sky-950/80 border border-sky-200 dark:border-sky-800 text-sky-800 dark:text-sky-300 text-xs font-semibold">
            <Mail className="w-3.5 h-3.5" />
            <span>Get In Touch</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 dark:text-white tracking-tight">
            Contact <span className="text-[#002147] dark:text-sky-400">Aastha Jain</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-base">
            Open for Sales & Business Executive roles, career opportunities, and strategic business collaborations.
          </p>
        </div>

        {/* Contact Info Cards Grid */}
        <div className="p-8 sm:p-10 rounded-3xl bg-slate-50 dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 shadow-xl space-y-8">
          
          <h3 className="text-xl font-bold font-display text-slate-900 dark:text-white flex items-center justify-center gap-2 text-center">
            <MessageSquare className="w-5 h-5 text-sky-500" />
            Direct Contact Information
          </h3>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {/* Email Card */}
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-between group">
              <div className="flex items-center space-x-3 overflow-hidden">
                <div className="w-10 h-10 shrink-0 rounded-xl bg-sky-100 dark:bg-sky-950 text-sky-600 dark:text-sky-400 flex items-center justify-center">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="truncate">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Direct Email</div>
                  <a href={`mailto:${PERSONAL_INFO.email}`} className="text-xs font-bold text-slate-900 dark:text-white hover:text-sky-600 dark:hover:text-sky-400 transition-colors truncate block">
                    {PERSONAL_INFO.email}
                  </a>
                </div>
              </div>
              <button
                onClick={() => copyToClipboard(PERSONAL_INFO.email, 'Email')}
                className="p-2 shrink-0 rounded-lg text-slate-400 hover:text-sky-600 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                title="Copy email address"
              >
                <Copy className="w-4 h-4" />
              </button>
            </div>

            {/* Phone Card */}
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-between group">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 shrink-0 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Phone / Call</div>
                  <a href={`tel:${PERSONAL_INFO.phone}`} className="text-xs font-bold text-slate-900 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                    {PERSONAL_INFO.phone}
                  </a>
                </div>
              </div>
              <button
                onClick={() => copyToClipboard(PERSONAL_INFO.phone, 'Phone number')}
                className="p-2 shrink-0 rounded-lg text-slate-400 hover:text-emerald-600 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                title="Copy phone number"
              >
                <Copy className="w-4 h-4" />
              </button>
            </div>

            {/* Location Card */}
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center space-x-3 sm:col-span-2 lg:col-span-1">
              <div className="w-10 h-10 shrink-0 rounded-xl bg-purple-100 dark:bg-purple-950 text-purple-600 dark:text-purple-400 flex items-center justify-center">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Location</div>
                <div className="text-xs font-bold text-slate-900 dark:text-white">
                  {PERSONAL_INFO.location}
                </div>
              </div>
            </div>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-200 dark:border-slate-800">
            {/* Response Time Badge */}
            <div className="flex items-center space-x-2 text-xs text-slate-500 dark:text-slate-400">
              <Clock className="w-4 h-4 text-sky-500" />
              <span>Typical response time: Within 24 hours</span>
            </div>

            {/* LinkedIn Button */}
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto py-3 px-6 rounded-2xl bg-[#0A66C2] hover:bg-[#084e96] text-white text-xs font-bold flex items-center justify-center space-x-2 shadow-lg shadow-blue-900/20 transition-all cursor-pointer"
            >
              <Linkedin className="w-4 h-4" />
              <span>Connect on LinkedIn</span>
            </a>
          </div>

        </div>

      </div>
    </section>
  );
};

