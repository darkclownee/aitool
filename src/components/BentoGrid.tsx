import React from 'react';

const BentoGrid: React.FC = () => {
  return (
    <section className="max-w-7xl mx-auto px-8 pb-24">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Moroccan Codes & Laws */}
        <div className="md:col-span-8 bg-surface-container-lowest p-8 rounded-[2rem] shadow-sm relative overflow-hidden group">
          <div className="relative z-10">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-2xl font-headline font-bold text-primary mb-2">Moroccan Codes & Laws</h3>
                <p className="text-on-surface-variant max-w-md">Search across the Penal Code, Civil Code, Moudawana, and updated Bulletins Officiels.</p>
              </div>
              <span className="material-symbols-outlined text-primary p-3 bg-primary-fixed rounded-2xl">menu_book</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-8">
              {[
                { title: 'Civil Code', desc: '2,450 Articles' },
                { title: 'Moudawana', desc: 'Family Law' },
                { title: 'Labor Law', desc: 'Workplace Rights' }
              ].map((code) => (
                <div key={code.title} className="p-4 rounded-2xl bg-surface-container-low border border-transparent hover:border-primary-container transition-all cursor-pointer">
                  <div className="font-bold text-primary text-sm mb-1">{code.title}</div>
                  <div className="text-[10px] text-on-surface-variant uppercase tracking-wider font-bold">{code.desc}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="absolute right-0 bottom-0 w-1/3 opacity-5 pointer-events-none group-hover:opacity-10 transition-opacity">
            <img
              alt="Legal Gavel and Books"
              className="object-cover h-full w-full"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuATScKoL9EZvwtdwWgXw8H1MnkUw_Fr6gjs-A-5jx-UujQ_xIUWU1xqCt38zmFW-ncF9egFnqVPuOblqjyP5sRuu8bKW-xT4JRPdlZimvCWK1_q3GAC-gUJftSvwF3jG7LAaAC1bFPDcmIEQbc1njCr20gbYhHWDE3dvygXkEwtbDDRv-kdvrqzHAPVkYgzQ5QXiN9Tc3Tb5hI5th4jiyx06WwNusCWJGmsVOLs-dxolCUxalNrC4VtZFoMCm0r621wnwB6QTZhjFE"
            />
          </div>
        </div>

        {/* Case Law Nexus */}
        <div className="md:col-span-4 bg-primary text-white p-8 rounded-[2rem] shadow-xl relative overflow-hidden">
          <h3 className="text-xl font-headline font-bold mb-4">Case Law Nexus</h3>
          <p className="text-primary-fixed-dim text-sm mb-8">Access Supreme Court rulings and comparative jurisprudence from France & Spain.</p>
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-3 rounded-xl bg-white/10 hover:bg-white/20 transition-colors cursor-pointer">
              <span className="material-symbols-outlined">gavel</span>
              <div className="text-sm">Cassation Court Dec 2023</div>
            </div>
            <div className="flex items-center gap-4 p-3 rounded-xl bg-white/10 hover:bg-white/20 transition-colors cursor-pointer">
              <span className="material-symbols-outlined">public</span>
              <div className="text-sm">EU Comparative Directives</div>
            </div>
          </div>
          <div className="mt-8">
            <button className="w-full py-3 rounded-xl bg-secondary text-on-secondary font-bold text-sm hover:opacity-90 transition-opacity">
              Explore Jurisprudence
            </button>
          </div>
        </div>

        {/* Student Prep */}
        <div className="md:col-span-5 bg-surface-container-high p-8 rounded-[2rem] shadow-sm flex flex-col justify-between">
          <div>
            <div className="h-12 w-12 rounded-full bg-white flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-primary">school</span>
            </div>
            <h3 className="text-xl font-headline font-bold text-primary mb-2">Student Prep Academy</h3>
            <p className="text-on-surface-variant text-sm mb-6">Interactive quizzes, BAR exam simulations, and summarized legal doctrine for Moroccan universities.</p>
          </div>
          <div className="flex items-center justify-between mt-4">
            <span className="text-xs font-bold text-primary tracking-widest uppercase">12 New Lessons</span>
            <button className="p-2 rounded-full bg-white text-primary hover:bg-primary hover:text-white transition-all">
              <span className="material-symbols-outlined">arrow_outward</span>
            </button>
          </div>
        </div>

        {/* Lawyer Workspace */}
        <div className="md:col-span-7 bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 flex items-center gap-8 relative overflow-hidden">
          <div className="flex-1 relative z-10">
            <h3 className="text-xl font-headline font-bold text-primary mb-2">Lawyer Workspace</h3>
            <p className="text-on-surface-variant text-sm mb-6">Manage client briefs, automate document generation, and track case timelines with AI assistance.</p>
            <div className="flex gap-4">
              <div className="flex -space-x-3">
                {[
                  "https://lh3.googleusercontent.com/aida-public/AB6AXuApiDyUW8wKQm9VnaKzPbWvzE6f2zGztJZxKNwKwuPuDY7qi2G0wNdt3k7qaZS-Lfj-EG870W0X1IWHHHZWI7aZ6GDd87ccs2NllNVikxH3UPCwwVvbpijcFETwRR0vwVI2KnWWeZiAowykI7x_f3IeTV54iA2s-GsHp_pg8zJZ7TkR4P_nept_ENM2Wkb6Wl7HSfPYFhnyWzz-yy8Vj_C__hx8mneQDixTV9LW4iCdZpgnyb2vqdLnzk7Cbff5wTXXE2x7qWJeMf0",
                  "https://lh3.googleusercontent.com/aida-public/AB6AXuDa5SeJoVdq6Gb37WziaRYuf9um7TExlzXNH7nnMV66GoWk-q5X7FWt4bgKiLcVXCEzQ1u3yc3KUAb3Aif3FNlI3-sgyU_zrGW_iDgMKs4_XNtBc7QBR1Cs00BH3WTmNTq44lm7P9YB4p-tQtLDGX8ZSNY8XSFyKiYZ6OWxkmvy6MUVPsjcGtpGsx4CWO1p4ag5YzJq77tJDZBliwuzWvhbTND8e44UW4vCT8esOtbX72R6xrpgVGJ5G3UtzOyUfYiQ6LXBHhku1uo",
                  "https://lh3.googleusercontent.com/aida-public/AB6AXuDZtqOmilPi5BFe-P0GwikVlmu9iRqKFF-lEvnPUBaYS_mUxTe4VlFEKA3fjOweAkUaDOk8qLigejkFNvFOT6qQ-fYx1evUaBjIy7__2ypokH1i6tX-YowM8fQWqOvOAgkKbeujM2RY4712WVqQJoWnvsA7gTBVz-NkOTqzfFIurrj8LSbTgPVvGX-4_ueci2ahirGoFKuVKLFYwwlb2FdJOmKcM1Z2TiUb4D2nXbhVsr8JWsXLuQuF4IZM2oYW7U24692WIupuYmI"
                ].map((src, i) => (
                  <img key={i} alt="lawyer user" className="w-8 h-8 rounded-full border-2 border-white" src={src} />
                ))}
              </div>
              <span className="text-xs font-semibold text-on-surface-variant self-center">+420 firms active</span>
            </div>
          </div>
          <div className="hidden sm:block w-48 h-48 bg-surface-container-low rounded-3xl rotate-12 -mr-16 flex items-center justify-center">
            <span className="material-symbols-outlined text-primary text-6xl -rotate-12 opacity-40">work</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BentoGrid;
