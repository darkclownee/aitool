import React from 'react';
import { NavLink } from 'react-router-dom';

const TopNavBar: React.FC = () => {
  return (
    <header className="bg-white dark:bg-slate-950 sticky top-0 z-50 w-full border-b border-slate-50 dark:border-slate-900">
      <div className="flex justify-between items-center w-full px-8 h-16 max-w-screen-2xl mx-auto">
        <div className="flex items-center gap-8">
          <NavLink to="/" className="text-xl font-bold text-[#00113a] dark:text-white tracking-tighter font-headline">Smart Legal AI</NavLink>
          <nav className="hidden md:flex items-center space-x-6">
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive
                  ? "text-[#002366] dark:text-blue-400 border-b-2 border-[#002366] pb-1 font-headline text-sm font-semibold tracking-tight"
                  : "text-slate-500 dark:text-slate-400 hover:text-[#002366] font-headline text-sm font-semibold tracking-tight transition-colors"
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/academy"
              className={({ isActive }) =>
                isActive
                  ? "text-[#002366] dark:text-blue-400 border-b-2 border-[#002366] pb-1 font-headline text-sm font-semibold tracking-tight"
                  : "text-slate-500 dark:text-slate-400 hover:text-[#002366] font-headline text-sm font-semibold tracking-tight transition-colors"
              }
            >
              Academy
            </NavLink>
            <NavLink
              to="/workspace"
              className={({ isActive }) =>
                isActive
                  ? "text-[#002366] dark:text-blue-400 border-b-2 border-[#002366] pb-1 font-headline text-sm font-semibold tracking-tight"
                  : "text-slate-500 dark:text-slate-400 hover:text-[#002366] font-headline text-sm font-semibold tracking-tight transition-colors"
              }
            >
              Workspace
            </NavLink>
            <NavLink
              to="/media"
              className={({ isActive }) =>
                isActive
                  ? "text-[#002366] dark:text-blue-400 border-b-2 border-[#002366] pb-1 font-headline text-sm font-semibold tracking-tight"
                  : "text-slate-500 dark:text-slate-400 hover:text-[#002366] font-headline text-sm font-semibold tracking-tight transition-colors"
              }
            >
              Media
            </NavLink>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative hidden sm:block">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-outline">search</span>
            <input
              className="pl-10 pr-4 py-1.5 rounded-full bg-surface-container-low border-none focus:ring-2 focus:ring-primary/20 text-sm w-64"
              placeholder="Global search..."
              type="text"
            />
          </div>
          <button className="p-2 rounded-full hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors scale-95 active:duration-100">
            <span className="material-symbols-outlined text-on-surface-variant">notifications</span>
          </button>
          <div className="h-8 w-8 rounded-full bg-surface-container-high overflow-hidden">
            <img
              alt="User Profile Avatar"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAgPfzElfzvCYlKEqYj1tnS2gfIi3PcvIV0aCzoQCpMMM9pZ11G2Ml0NegdGy7i5TeHgRxWOPNWY6VbtKVClf3gy0H7s-anyDuFE5RsTBQK_fQmgGeIcNmnf8i2MrON5yyPhoUgLrnQqql0e4w9W4Dgg6K6tkjlLhgWoWIrCTsYspICbIG3L8ZrYNdFtRQZ4AiQRxjUhS_3yU1okEsQX-6EEGH7D_P7IiLi98YQ_26-phbtCD6aygCA9rzrnisJp5ROWYNbM_qJO7I"
            />
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopNavBar;
