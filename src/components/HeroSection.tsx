import React from 'react';

const HeroSection: React.FC = () => {
  return (
    <section className="max-w-4xl mx-auto pt-20 pb-16 px-6 text-center">
      <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary tracking-tight mb-4">
        The Future of Moroccan Justice
      </h1>
      <p className="text-on-surface-variant text-lg max-w-2xl mx-auto mb-12">
        Access precise legal insights, drafting tools, and case law analytics powered by the first LLM specialized in Moroccan legislation.
      </p>
      {/* Search Interface */}
      <div className="relative max-w-3xl mx-auto group">
        <div className="absolute -inset-1 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-[2rem] blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
        <div className="relative bg-surface-container-lowest rounded-[2rem] shadow-xl shadow-slate-200/50 p-2 border border-slate-100">
          <textarea
            className="w-full bg-transparent border-none focus:ring-0 text-lg py-4 px-6 min-h-[160px] resize-none font-body placeholder:text-outline-variant"
            placeholder="What can I help you with today? (e.g., 'Draft a tenancy agreement' or 'Explain Article 54 of the Family Code')"
          ></textarea>
          <div className="flex items-center justify-between px-4 pb-4">
            <div className="flex items-center gap-2">
              <button className="p-2 rounded-full hover:bg-surface-container-low transition-colors text-on-surface-variant">
                <span className="material-symbols-outlined">mic</span>
              </button>
              <button className="p-2 rounded-full hover:bg-surface-container-low transition-colors text-on-surface-variant">
                <span className="material-symbols-outlined">attach_file</span>
              </button>
              <div className="h-6 w-px bg-slate-200 mx-2"></div>
              <button className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed-variant text-sm font-semibold hover:bg-tertiary-fixed-dim transition-colors">
                <span className="material-symbols-outlined text-sm">auto_fix</span>
                <span>Drafting Mode</span>
              </button>
            </div>
            <button className="bg-primary text-white p-3 rounded-full hover:opacity-90 shadow-lg shadow-primary/20 transition-transform active:scale-95">
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>
        </div>
        {/* Probabilistic Disclaimer */}
        <div className="mt-4 flex items-center justify-center gap-2 text-xs text-on-surface-variant opacity-60">
          <span className="material-symbols-outlined text-sm">info</span>
          <span>AI outputs are probabilistic. Please verify critical legal matters with a professional.</span>
        </div>
      </div>
      {/* Quick Actions */}
      <div className="mt-12 flex flex-wrap justify-center gap-3">
        {['Notary documents', 'Court drafts', 'Legal letters'].map((action) => (
          <button
            key={action}
            className="px-6 py-2.5 rounded-full bg-white border border-slate-200 text-on-surface font-semibold text-sm hover:border-primary/30 hover:bg-surface-container-low transition-all shadow-sm"
          >
            {action}
          </button>
        ))}
      </div>
    </section>
  );
};

export default HeroSection;
