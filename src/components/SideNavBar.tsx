import React from 'react';
import { useLocation } from 'react-router-dom';

const SideNavBar: React.FC = () => {
  const location = useLocation();
  const isAcademy = location.pathname === '/academy';

  return (
    <aside className="bg-slate-50/80 dark:bg-slate-900/80 backdrop-blur-xl fixed left-0 top-16 h-[calc(100vh-64px)] w-72 border-r border-slate-200/20 hidden lg:flex flex-col p-6 space-y-8 shadow-2xl shadow-slate-900/5 z-40">
      {isAcademy ? (
        <>
          <div>
            <h3 className="font-headline font-bold text-[#00113a] text-lg mb-1">My Progress</h3>
            <p className="text-xs text-slate-500 mb-4 font-medium">L3 Law Degree • Semester 2</p>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span>Criminal Law</span>
                  <span>82%</span>
                </div>
                <div className="w-full bg-surface-container-high h-1.5 rounded-full overflow-hidden">
                  <div className="bg-secondary h-full" style={{ width: '82%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span>Civil Law</span>
                  <span>45%</span>
                </div>
                <div className="w-full bg-surface-container-high h-1.5 rounded-full overflow-hidden">
                  <div className="bg-primary h-full" style={{ width: '45%' }}></div>
                </div>
              </div>
            </div>
          </div>
          <div className="pt-6 border-t border-slate-200/40">
            <h3 className="font-headline font-bold text-[#00113a] text-sm mb-4 uppercase tracking-widest">Upcoming Exams</h3>
            <div className="space-y-3">
              <div className="p-3 bg-white rounded-xl shadow-sm border-l-4 border-error">
                <p className="text-[10px] font-bold text-error uppercase">In 3 Days</p>
                <p className="text-sm font-semibold text-primary">Family Law Finals</p>
                <p className="text-xs text-slate-400">Hall B • 09:00 AM</p>
              </div>
              <div className="p-3 bg-white rounded-xl shadow-sm border-l-4 border-primary-container">
                <p className="text-[10px] font-bold text-slate-400 uppercase">In 12 Days</p>
                <p className="text-sm font-semibold text-primary">Civil Procedure</p>
                <p className="text-xs text-slate-400">Online Submission</p>
              </div>
            </div>
          </div>
        </>
      ) : (
        <>
          <div>
            <h2 className="font-headline font-bold text-[#00113a] text-lg">Legal AI Assistant</h2>
            <p className="text-xs text-on-surface-variant font-medium opacity-70">Powered by Moroccan Law</p>
          </div>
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
        </>
      )}
      <div className="mt-auto pt-6 border-t border-slate-200/40">
        <button className="w-full py-3 bg-primary text-white rounded-xl font-headline font-bold text-sm hover:opacity-90 transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary/10">
          <span className="material-symbols-outlined text-sm">edit_note</span>
          New Legal Query
        </button>
      </div>
    </aside>
  );
};

export default SideNavBar;
