import React from 'react';

const Workspace: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-8 py-10">
      {/* Header Section */}
      <header className="mb-12">
        <h1 className="text-4xl font-bold font-manrope tracking-tight text-primary mb-2">Lawyer's Workspace</h1>
        <p className="text-on-surface-variant text-lg max-w-2xl">High-precision drafting and analysis environment for Moroccan legal practitioners.</p>
      </header>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-12 gap-6">
        {/* Drafting Area (templates) */}
        <section className="col-span-12 lg:col-span-8 space-y-6">
          <div className="bg-surface-container-lowest rounded-xl p-8 shadow-sm border-l-4 border-primary">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-manrope text-xl font-semibold">Professional Drafting</h3>
              <div className="flex gap-2">
                <span className="bg-surface-container-high px-3 py-1 rounded-full text-xs font-semibold text-primary">Templates Active</span>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="group cursor-pointer bg-surface-container-low p-5 rounded-xl hover:bg-surface-bright transition-all border border-transparent hover:border-primary-container">
                <span className="material-symbols-outlined text-primary-container mb-3">gavel</span>
                <h4 className="font-bold text-sm mb-1">Contracts</h4>
                <p className="text-xs text-on-surface-variant">Lease, Sales, NDA</p>
              </div>
              <div className="group cursor-pointer bg-surface-container-low p-5 rounded-xl hover:bg-surface-bright transition-all border border-transparent hover:border-primary-container">
                <span className="material-symbols-outlined text-primary-container mb-3">corporate_fare</span>
                <h4 className="font-bold text-sm mb-1">Corporate</h4>
                <p className="text-xs text-on-surface-variant">Bylaws, Board Minutes</p>
              </div>
              <div className="group cursor-pointer bg-surface-container-low p-5 rounded-xl hover:bg-surface-bright transition-all border border-transparent hover:border-primary-container">
                <span className="material-symbols-outlined text-primary-container mb-3">account_balance</span>
                <h4 className="font-bold text-sm mb-1">Court Filings</h4>
                <p className="text-xs text-on-surface-variant">Motions, Briefs, Petitions</p>
              </div>
            </div>
            <div className="mt-8 relative">
              <textarea
                className="w-full bg-surface p-6 rounded-xl border-none focus:ring-1 focus:ring-primary-container text-body-lg leading-relaxed resize-none"
                placeholder="Start typing your legal document or select a template above..."
                rows={12}
              ></textarea>
              <div className="absolute bottom-4 right-4 flex gap-2">
                <button className="bg-primary text-on-primary px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm">auto_fix_high</span>
                  AI Refine
                </button>
              </div>
            </div>
          </div>

          {/* AI Document Analysis */}
          <div className="bg-surface-container-lowest rounded-xl p-8 shadow-sm">
            <h3 className="font-manrope text-xl font-semibold mb-6">AI Document Analysis</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Upload Zone */}
              <div className="border-2 border-dashed border-outline-variant rounded-xl p-8 flex flex-col items-center justify-center text-center bg-surface-container-low/50 group hover:bg-surface-container-low transition-all">
                <span className="material-symbols-outlined text-4xl text-primary-container mb-4">upload_file</span>
                <p className="text-sm font-semibold mb-1">Drop PDF or Word files</p>
                <p className="text-xs text-on-surface-variant">Scan for legal risks & summaries</p>
                <button className="mt-4 px-4 py-2 bg-white border border-outline rounded-lg text-xs font-medium hover:bg-surface transition-colors">Select Files</button>
              </div>
              {/* Live Summary View */}
              <div className="bg-surface p-6 rounded-xl space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-on-surface-variant tracking-wider uppercase">Extracted Entities</span>
                  <span className="px-2 py-0.5 bg-secondary-container text-on-secondary-container rounded text-[10px] font-bold">READY</span>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-2 bg-white rounded border-l-2 border-primary">
                    <span className="text-xs font-medium">Article 14 - Liability</span>
                    <span className="material-symbols-outlined text-sm text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-white rounded border-l-2 border-tertiary">
                    <span className="text-xs font-medium">Conflict Resolution Clause</span>
                    <span className="material-symbols-outlined text-sm text-tertiary" style={{ fontVariationSettings: "'FILL' 1" }}>info</span>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-white rounded border-l-2 border-error">
                    <span className="text-xs font-medium">Undefined "Force Majeure"</span>
                    <span className="material-symbols-outlined text-sm text-error" style={{ fontVariationSettings: "'FILL' 1" }}>warning</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Sidebar Panes (Case Law & Analysis) */}
        <aside className="col-span-12 lg:col-span-4 space-y-6">
          {/* Case Law Researcher */}
          <div className="bg-surface-container-high rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <span className="material-symbols-outlined text-primary">search_insights</span>
              <h3 className="font-manrope font-bold text-primary">Case Law Researcher</h3>
            </div>
            <div className="relative mb-4">
              <input
                className="w-full bg-white border-none rounded-xl py-3 pl-4 pr-10 text-sm shadow-sm focus:ring-2 focus:ring-primary/20"
                placeholder="Search precedents (RAG-Grounded)..."
                type="text"
              />
              <span className="material-symbols-outlined absolute right-3 top-3 text-on-surface-variant text-sm">manage_search</span>
            </div>
            <div className="space-y-3">
              <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest px-1">Recent Insights</p>
              <div className="bg-white p-4 rounded-lg hover:shadow-md transition-all group">
                <h5 className="text-xs font-bold text-primary mb-1">Commercial Court of Casablanca (2023)</h5>
                <p className="text-[11px] text-on-surface-variant line-clamp-2 italic">"Interpretation of Article 543 concerning digital signature validity in B2B transactions..."</p>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-[10px] font-medium text-secondary">Match: 98%</span>
                  <button className="text-[10px] font-bold text-primary underline">Cite Case</button>
                </div>
              </div>
              <div className="bg-white p-4 rounded-lg hover:shadow-md transition-all group">
                <h5 className="text-xs font-bold text-primary mb-1">Supreme Court Ruling No. 452/12</h5>
                <p className="text-[11px] text-on-surface-variant line-clamp-2 italic">"Precedent regarding labor law disputes and mediation requirements before filing..."</p>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-[10px] font-medium text-secondary">Match: 92%</span>
                  <button className="text-[10px] font-bold text-primary underline">Cite Case</button>
                </div>
              </div>
            </div>
          </div>

          {/* Case Analysis Pane */}
          <div className="bg-primary text-on-primary rounded-xl p-6 overflow-hidden relative">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary-container rounded-full -mr-16 -mt-16 opacity-50 blur-3xl"></div>
            <div className="relative">
              <div className="flex items-center gap-2 mb-4">
                <span className="material-symbols-outlined text-secondary-fixed">auto_awesome</span>
                <h3 className="font-manrope font-bold">AI Case Synthesis</h3>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-lg p-4 border border-white/5 mb-4">
                <p className="text-xs leading-relaxed text-on-primary/80">The 45-page judgment from the Marrakech Appeal Court centers on the **principle of estoppel**. Key takeaway: The defendant cannot contradict previous sworn statements without new material evidence.</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-secondary-fixed"></div>
                  <span className="text-[10px] font-medium">Source: Official Bulletin No. 6782</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-secondary-fixed"></div>
                  <span className="text-[10px] font-medium">Confidence: 96.4% Verified RAG</span>
                </div>
              </div>
              <button className="w-full mt-6 py-2 bg-secondary-fixed text-on-secondary-fixed font-bold rounded-lg text-xs hover:brightness-110 transition-all">
                Export Full Analysis (PDF)
              </button>
            </div>
          </div>

          {/* Trust Signals */}
          <div className="p-6 bg-surface-container-highest rounded-xl border border-primary/5">
            <h4 className="text-[10px] font-bold text-primary mb-3 uppercase tracking-widest">RAG Source Integrity</h4>
            <div className="flex flex-wrap gap-2">
              <span className="px-2 py-1 bg-white rounded text-[10px] font-medium text-on-surface border border-outline-variant">ADALA Database</span>
              <span className="px-2 py-1 bg-white rounded text-[10px] font-medium text-on-surface border border-outline-variant">SGG Morocco</span>
              <span className="px-2 py-1 bg-white rounded text-[10px] font-medium text-on-surface border border-outline-variant">Juris-Data</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Workspace;
