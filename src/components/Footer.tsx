import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white dark:bg-slate-950 w-full py-12 border-t border-slate-100 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="space-y-4">
          <p className="font-body text-xs text-slate-500">© 2024 Juris-Digital Morocco. AI disclaimers apply.</p>
          <div className="flex gap-6">
            <a className="font-body text-xs text-slate-500 hover:text-[#002366] dark:hover:text-blue-300 transition-all opacity-80" href="#">Laws</a>
            <a className="font-body text-xs text-slate-500 hover:text-[#002366] dark:hover:text-blue-300 transition-all opacity-80" href="#">Case Law</a>
            <a className="font-body text-xs text-slate-500 hover:text-[#002366] dark:hover:text-blue-300 transition-all opacity-80" href="#">Terms of Service</a>
            <a className="font-body text-xs text-slate-500 hover:text-[#002366] dark:hover:text-blue-300 transition-all opacity-80" href="#">Contact</a>
          </div>
        </div>
        <div className="md:text-right flex flex-col md:items-end gap-4">
          <div className="flex gap-4">
            <button className="p-2 rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors">
              <span className="material-symbols-outlined text-on-surface-variant">language</span>
            </button>
            <button className="p-2 rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors">
              <span className="material-symbols-outlined text-on-surface-variant">dark_mode</span>
            </button>
          </div>
          <p className="text-[10px] text-slate-400 max-w-xs md:ml-auto font-body">
            Smart Legal AI is a decision support tool. It does not replace the counsel of a licensed attorney. Juris-Digital and its affiliates are not liable for legal actions taken based on AI output.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
