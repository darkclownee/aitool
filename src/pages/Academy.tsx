import React from 'react';

const Academy: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto p-8 md:p-12">
      {/* Hero Section */}
      <header className="mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary tracking-tight mb-4">Academy Dashboard</h1>
        <p className="text-lg text-on-surface-variant max-w-2xl leading-relaxed">
          Welcome back, Counselor. Your personalized AI-driven curriculum is synchronized with Moroccan Law standards. Ready for your next session?
        </p>
      </header>

      {/* AI Tools Grid */}
      <section className="mb-16">
        <h2 className="text-xl font-bold font-headline text-primary mb-6 flex items-center gap-2">
          <span className="material-symbols-outlined text-secondary">smart_toy</span>
          AI-Powered Study Tools
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="group bg-white p-6 rounded-2xl shadow-sm hover:shadow-xl transition-all border border-transparent hover:border-primary-container/10">
            <div className="w-12 h-12 bg-primary-container/5 rounded-xl flex items-center justify-center text-primary-container mb-4 group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined">description</span>
            </div>
            <h3 className="font-bold text-primary mb-2">Summarize with AI</h3>
            <p className="text-sm text-on-surface-variant mb-4">Paste long case files or articles to get concise, legally accurate summaries.</p>
            <span className="text-xs font-bold text-secondary flex items-center gap-1">
              <span className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
              High Confidence
            </span>
          </div>
          <div className="group bg-white p-6 rounded-2xl shadow-sm hover:shadow-xl transition-all border border-transparent hover:border-primary-container/10">
            <div className="w-12 h-12 bg-tertiary-fixed/30 rounded-xl flex items-center justify-center text-tertiary mb-4 group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined">lightbulb</span>
            </div>
            <h3 className="font-bold text-primary mb-2">Explain Concept</h3>
            <p className="text-sm text-on-surface-variant mb-4">Complex legal jargon? Let the AI break it down with relatable analogies.</p>
            <span className="text-xs font-bold text-tertiary flex items-center gap-1">
              <span className="material-symbols-outlined text-xs">auto_awesome</span>
              Powered by Jura-LLM
            </span>
          </div>
          <div className="group bg-white p-6 rounded-2xl shadow-sm hover:shadow-xl transition-all border border-transparent hover:border-primary-container/10">
            <div className="w-12 h-12 bg-secondary-container/20 rounded-xl flex items-center justify-center text-secondary mb-4 group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined">school</span>
            </div>
            <h3 className="font-bold text-primary mb-2">AI-Guided Exam Prep</h3>
            <p className="text-sm text-on-surface-variant mb-4">Custom mock exams based on your syllabus and previous performance.</p>
            <span className="text-xs font-bold text-primary flex items-center gap-1">
              <span className="material-symbols-outlined text-xs">trending_up</span>
              Targeted Prep
            </span>
          </div>
        </div>
      </section>

      {/* Course Bento Grid */}
      <section className="mb-16">
        <h2 className="text-xl font-bold font-headline text-primary mb-6">Active Curriculum</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 h-auto md:h-[480px]">
          <div className="md:col-span-2 md:row-span-2 relative rounded-3xl overflow-hidden group">
            <img
              alt="Criminal Law"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuApJCovI4Zwd3z_Vz7yJ4yteAeGSBeDASbl2RM7yLfh_gA2FnluMbuDJk9hX0ZNH7qG3zZVrVT0eCI4pKHJBANjlDvviKh3Cv93SwZjkCigOJaKQ5b40IjA4urosWju7sYVHqT3q9WNrSGalki08XXOd-6tw67mgDBHtMDyv7szIh6yX8NKHWpC1lpXgEzG6nPIFq0LFA_i5Eb0LwU4_WO7yjMnDTK4-0-ZBZSbEO6jjL7TTTjwZo5iKmxiCd-IvIp0ky8W8XiqpWo"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent flex flex-col justify-end p-8">
              <h3 className="text-white text-2xl font-bold mb-2">Criminal Law</h3>
              <p className="text-white/80 text-sm mb-4">Focus: Moroccan Penal Code & Human Rights</p>
              <div className="flex gap-2">
                <span className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-white text-[10px] font-bold uppercase tracking-wider">12 Modules</span>
                <span className="px-3 py-1 bg-secondary text-white rounded-full text-[10px] font-bold uppercase tracking-wider">Continuing</span>
              </div>
            </div>
          </div>
          <div className="md:col-span-2 relative rounded-3xl overflow-hidden group">
            <img
              alt="Civil Law"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDXmcOMRJQGuHAyObq_VfmMby83n7Bk9SYLxMjxYeIjjWmxmOeywnzBEgdk4d0vJ6E8mAnO_oKNL7SF0KQBrChHGRASewPYeP_F3C7kOjqsaqN0HLnTNv7AWIfRjzX6BDId3x0u4HHX2SUidyk-wNO0hc_rgKrAZk2Inje4GkcRc-OBlyC7vSgOMImITlN1tt8INxDVW6bzjZ-Tr61YklF8QLNyWe6tOttkTzhlS4Jc5s-5FUa9LlIjnP9U94QMrX71qDhmG9lUyh4"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary-container/90 to-transparent flex flex-col justify-end p-6">
              <h3 className="text-white text-xl font-bold mb-1">Civil Law</h3>
              <p className="text-white/70 text-xs">Contracts, Obligations & Torts</p>
            </div>
          </div>
          <div className="md:col-span-2 relative rounded-3xl overflow-hidden group">
            <img
              alt="Family Law"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBbzt9bJAOh21w8a-tmvxVz1iyS46je8loOoby_np83TYhw4k-MLsM0SXNsZhLQMhCAi3vc8FQHvEr3H8HI__reIe2S1pp0Ns78xeU2zrSWLpJdsYyCr89vz98YwZqVPsDfZyCjHMzYZpgRM8an_raaWCIt1-qvvIOezqKxz6KW5E1aT8fyDcPQiQKpUHLmwfPIzhqg8uyHPdPVYkuRM9Cl1L3dnQ4Hvs9sxXz48l6BHSwBdvPBYMCkbXsZiJhBB9uVDhKc6WJSYWQ"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-tertiary/90 to-transparent flex flex-col justify-end p-6">
              <h3 className="text-white text-xl font-bold mb-1">Family Law</h3>
              <p className="text-white/70 text-xs">The Moudawana: Personal Status Code</p>
            </div>
          </div>
        </div>
      </section>

      {/* Study Sheets & Practice */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2">
          <div className="flex justify-between items-end mb-6">
            <h2 className="text-xl font-bold font-headline text-primary">Study Sheets & Diagrams</h2>
            <button className="text-sm font-semibold text-primary-container hover:underline">View All</button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-1 bg-surface-container-low rounded-2xl">
              <div className="bg-white rounded-xl p-4 flex gap-4 items-center">
                <div className="w-16 h-16 rounded-lg bg-primary-fixed flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-primary-container">account_tree</span>
                </div>
                <div>
                  <h4 className="font-bold text-sm text-primary">Hierarchy of Laws</h4>
                  <p className="text-xs text-on-surface-variant">Visual pyramid of legal authority</p>
                </div>
              </div>
            </div>
            <div className="p-1 bg-surface-container-low rounded-2xl">
              <div className="bg-white rounded-xl p-4 flex gap-4 items-center">
                <div className="w-16 h-16 rounded-lg bg-secondary-fixed flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-secondary">balance</span>
                </div>
                <div>
                  <h4 className="font-bold text-sm text-primary">Court Procedures</h4>
                  <p className="text-xs text-on-surface-variant">Step-by-step litigation flow</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div>
          <h2 className="text-xl font-bold font-headline text-primary mb-6">Practice & Prep</h2>
          <div className="space-y-4">
            <button className="w-full flex items-center justify-between p-4 bg-white rounded-2xl shadow-sm hover:translate-x-1 transition-transform group">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary-container">quiz</span>
                <span className="font-semibold text-sm">Quick Quizzes</span>
              </div>
              <span className="material-symbols-outlined text-slate-300 group-hover:text-primary">chevron_right</span>
            </button>
            <button className="w-full flex items-center justify-between p-4 bg-white rounded-2xl shadow-sm hover:translate-x-1 transition-transform group">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary-container">history_edu</span>
                <span className="font-semibold text-sm">Essay Topics</span>
              </div>
              <span className="material-symbols-outlined text-slate-300 group-hover:text-primary">chevron_right</span>
            </button>
            <button className="w-full flex items-center justify-between p-4 bg-white rounded-2xl shadow-sm hover:translate-x-1 transition-transform group">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary-container">fitness_center</span>
                <span className="font-semibold text-sm">Practical Exercises</span>
              </div>
              <span className="material-symbols-outlined text-slate-300 group-hover:text-primary">chevron_right</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Academy;
