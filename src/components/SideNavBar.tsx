import React from 'react';

const SideNavBar: React.FC = () => {
  return (
    <aside className="bg-slate-50/80 dark:bg-slate-900/80 backdrop-blur-xl fixed left-0 top-16 h-[calc(100vh-64px)] w-72 border-r border-slate-200/20 hidden lg:flex flex-col p-4 space-y-2 shadow-2xl shadow-slate-900/5 z-40">
      <div className="px-4 py-6 mb-4">
        <h2 className="font-headline font-bold text-[#00113a] text-lg">Legal AI Assistant</h2>
        <p className="text-xs text-on-surface-variant font-medium opacity-70">Powered by Moroccan Law</p>
      </div>
      <button className="bg-primary text-white py-3 px-4 rounded-xl flex items-center justify-center gap-2 mb-6 hover:opacity-90 transition-all font-semibold shadow-lg shadow-primary/10">
        <span className="material-symbols-outlined">add</span>
        <span>New Legal Query</span>
      </button>
      <nav className="space-y-1">
        <a className="flex items-center gap-3 bg-surface-container-high dark:bg-blue-900/30 text-primary dark:text-blue-200 rounded-lg font-medium px-4 py-3 transition-all" href="#">
          <span className="material-symbols-outlined">smart_toy</span>
          <span>AI Chat</span>
        </a>
        <a className="flex items-center gap-3 text-slate-600 dark:text-slate-400 px-4 py-3 hover:bg-white dark:hover:bg-slate-800 rounded-lg transition-all" href="#">
          <span className="material-symbols-outlined">edit_note</span>
          <span>Drafting</span>
        </a>
        <a className="flex items-center gap-3 text-slate-600 dark:text-slate-400 px-4 py-3 hover:bg-white dark:hover:bg-slate-800 rounded-lg transition-all" href="#">
          <span className="material-symbols-outlined">description</span>
          <span>Summarize</span>
        </a>
        <a className="flex items-center gap-3 text-slate-600 dark:text-slate-400 px-4 py-3 hover:bg-white dark:hover:bg-slate-800 rounded-lg transition-all" href="#">
          <span className="material-symbols-outlined">gavel</span>
          <span>Case Law</span>
        </a>
      </nav>
      <div className="mt-auto pt-4 border-t border-slate-200/40 space-y-1">
        <div className="flex items-center gap-3 px-4 py-2 text-xs font-semibold text-secondary">
          <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
          <span>Confidence: High</span>
        </div>
        <a className="flex items-center gap-3 text-slate-600 dark:text-slate-400 px-4 py-3 hover:bg-white dark:hover:bg-slate-800 rounded-lg transition-all text-sm" href="#">
          <span className="material-symbols-outlined">settings</span>
          <span>Settings</span>
        </a>
      </div>
    </aside>
  );
};

export default SideNavBar;
