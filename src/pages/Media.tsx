import React from 'react';

const Media: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto p-8">
      {/* Hero Section: Live Commentary */}
      <section className="mb-12">
        <div className="relative rounded-3xl overflow-hidden h-[400px] flex items-end p-12 text-white">
          <div className="absolute inset-0 bg-gradient-to-t from-[#00113a] via-transparent to-transparent z-10"></div>
          <img
            className="absolute inset-0 w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCr7vQP4GBA2XRBRxQclT4xPYmgUzgBjGlhQlEoV2xUsEGeZ8jj6FLv6CwWxYfBVCPEKwsgAmy-vx7-uOKnk2dgvhWE7_vfe79Fr3YU8Or_uGdPNnz0fPmNhotWW14YYXujUI9qFCd9peYa1XTZQ0lWXH9hYOCeaHmDlqHYXB-AsiWa8EQF1t2h9ujhcjZLRIYzJy4CnpdmU4QpBw1g_CMdSlCQg0jPrh0V-kGoman4WOL_oI7EoTv8YYj4vBdkOwQijueD4bDGZRo"
            alt="Courtroom"
          />
          <div className="relative z-20 max-w-2xl">
            <div className="flex items-center space-x-2 mb-4">
              <span className="inline-flex items-center px-2 py-1 rounded bg-red-600 text-[10px] font-bold uppercase tracking-wider">Live</span>
              <span className="text-sm font-medium text-white/80">Current Event: European Court of Justice Ruling</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold font-headline mb-4 tracking-tight leading-tight">The Super League Case: A Legal Deep Dive</h1>
            <p className="text-lg opacity-90 font-body mb-6">Real-time AI analysis of the antitrust implications for international sports governance.</p>
            <div className="flex space-x-4">
              <button className="bg-secondary px-6 py-3 rounded-full font-bold flex items-center hover:bg-secondary/90 transition-all scale-95 active:scale-90 text-white">
                <span className="material-symbols-outlined mr-2" style={{ fontVariationSettings: "'FILL' 1" }}>play_circle</span>
                Join Stream
              </button>
              <button className="bg-white/10 backdrop-blur-md px-6 py-3 rounded-full font-bold flex items-center border border-white/20 hover:bg-white/20 transition-all text-white">
                <span className="material-symbols-outlined mr-2">description</span>
                Key Takeaways
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Media Grid & AI Sidebar Layout */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-12">
        {/* Left Content: Scandal Academy & Podcasts */}
        <div className="xl:col-span-2 space-y-12">
          {/* Scandal Academy Grid */}
          <div>
            <div className="flex items-end justify-between mb-8">
              <div>
                <h2 className="text-3xl font-headline font-bold text-primary">Scandal Academy</h2>
                <p className="text-on-surface-variant">Unpacking the legal intricacies of history's biggest controversies.</p>
              </div>
              <a className="text-primary font-bold text-sm flex items-center hover:underline underline-offset-4" href="#">
                Browse All <span className="material-symbols-outlined ml-1">arrow_forward</span>
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Feature Video Card */}
              <div className="md:col-span-2 group cursor-pointer">
                <div className="bg-surface-container-lowest rounded-2xl overflow-hidden shadow-xl transition-transform hover:-translate-y-1 border-l-4 border-tertiary-container">
                  <div className="relative aspect-video">
                    <img
                      className="w-full h-full object-cover"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuBCcK2A_eVtdfdoB8aFCtOJwcBPK4XbwBRhRDGbZ17O_ob_9_oIuLFKzwlvqVuKXbptjFIRp9vOlPYkCcgBZ5-gzeEGIfyqVspku4BsXV5yYCGHaQbPcsUUQTbnJl4fJBdpTRMBScaAJGf2aLYaEifTkIKTNfxHfEqi6fRKExU2iYNA8ZlMcKIcHyuHCc4Wg4-T_kqQDbr3S5NquyQeq0xhbUIscKhxqjvv4unIQwM2Ta8X7O3l3h3oQdtTq4-ab4Q6oULL4qZVC4c"
                      alt="Gavel"
                    />
                    <div className="absolute inset-0 bg-primary/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center text-primary">
                        <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
                      </div>
                    </div>
                    <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-md text-white text-[10px] font-bold px-2 py-1 rounded">24:15</div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center space-x-2 mb-3">
                      <span className="bg-tertiary-fixed text-on-tertiary-fixed-variant text-[10px] font-bold px-2 py-0.5 rounded uppercase">White Collar</span>
                      <span className="text-xs text-on-surface-variant">• 2 days ago</span>
                    </div>
                    <h3 className="text-xl font-headline font-bold mb-2 group-hover:text-primary-container transition-colors">The Enron Collapse: Accounting Fraud & Legal Precedent</h3>
                    <p className="text-sm text-on-surface-variant line-clamp-2">How the 2001 scandal fundamentally reshaped corporate law and the Sarbanes-Oxley Act.</p>
                  </div>
                </div>
              </div>

              {/* Small Card 1 */}
              <div className="group cursor-pointer">
                <div className="bg-surface-container-lowest rounded-2xl overflow-hidden shadow-lg transition-transform hover:-translate-y-1 border-l-4 border-secondary">
                  <div className="relative aspect-video">
                    <img
                      className="w-full h-full object-cover"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuDY7tjuJzG1Im5e3iqNa3O2wXrfIEwsBj0niEDZ_ajbR_ha_EgDMRxIbcMFwF_FexZRjkLd08YcwntBr9yW0EwpnV4Hx4g-TpLSR7VpgPJEa1WvoEC6v8ahwVdxJ2G9f4kPfysFh29gzYetEkcP-IAi7ym1LdY76OzTEWwaeRzdlUWxoF8mht5ubfjBF5k4F6EgEgHPdYRzSG3zekHYR8ZI5w5DvwsJq-2AAlBT94fghsLn8cEkAyMtLMhKELmSu9BsWhQVLo1br9g"
                      alt="Stadium"
                    />
                    <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-md text-white text-[10px] font-bold px-2 py-1 rounded">18:02</div>
                  </div>
                  <div className="p-6">
                    <span className="bg-secondary-container text-on-secondary-container text-[10px] font-bold px-2 py-0.5 rounded uppercase mb-3 inline-block">Sports Law</span>
                    <h3 className="text-lg font-headline font-bold mb-2">The Bosman Ruling Legacy</h3>
                    <p className="text-xs text-on-surface-variant">Analyzing the case that broke the transfer market and empowered players.</p>
                  </div>
                </div>
              </div>

              {/* Small Card 2 */}
              <div className="group cursor-pointer">
                <div className="bg-surface-container-lowest rounded-2xl overflow-hidden shadow-lg transition-transform hover:-translate-y-1 border-l-4 border-primary">
                  <div className="relative aspect-video">
                    <img
                      className="w-full h-full object-cover"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuB3VGdI528e_k9Abg3HxwKeYZ0X86a9R20K64wfa5uroDRbYNC4-hE_sO6-NTHJj5de2_JAk-StJMsAY_x9bjsOcCYUWvsfBh4WTW1c_bN04ItFk3Xkfir4iKbeERw49ezm0GiMLoz6_zOlQWVg-vWl6lAyf_mo5vfuQ0fUmFyd49_HuGWoI3gqcOtWH4hFWX0V-1eZgbWOHxF3LcsAHWMOpWkhvMCCwvHQ9AOH95cMx3PanRFgipuUttptORkbnfoVpTan1GGALA4"
                      alt="Library"
                    />
                    <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-md text-white text-[10px] font-bold px-2 py-1 rounded">15:45</div>
                  </div>
                  <div className="p-6">
                    <span className="bg-primary-fixed text-on-primary-fixed-variant text-[10px] font-bold px-2 py-0.5 rounded uppercase mb-3 inline-block">International</span>
                    <h3 className="text-lg font-headline font-bold mb-2">Diplomatic Immunity Limits</h3>
                    <p className="text-xs text-on-surface-variant">When international law fails: Exploring high-profile loopholes.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sports Law Academy: Featured Module */}
          <div className="bg-surface-container rounded-[2rem] p-10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/5 rounded-full -mr-20 -mt-20 blur-3xl"></div>
            <div className="relative z-10">
              <h2 className="text-2xl font-headline font-bold text-primary mb-2">Sports Law Academy</h2>
              <p className="text-on-surface-variant mb-8 max-w-lg">Master the legal frameworks governing international football and olympic competitions.</p>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-white rounded-xl border-l-4 border-secondary group cursor-pointer hover:shadow-lg transition-all">
                  <div className="flex items-center">
                    <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center mr-4">
                      <span className="material-symbols-outlined text-secondary">sports_soccer</span>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-primary">FIFA Clearing House Regulation</p>
                      <p className="text-xs text-on-surface-variant">Module 1: Payment Automation & Transparency</p>
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-on-surface-variant group-hover:translate-x-1 transition-transform">chevron_right</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-white rounded-xl border-l-4 border-outline group cursor-pointer opacity-70">
                  <div className="flex items-center">
                    <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center mr-4">
                      <span className="material-symbols-outlined text-outline">gavel</span>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-primary">CAS Arbitration Procedures</p>
                      <p className="text-xs text-on-surface-variant">Module 2: Appeals and Fast-Track Rules</p>
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-on-surface-variant">lock</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Content: AI Sidebar & Podcast Player */}
        <div className="space-y-8">
          {/* AI Explainer Sidebar */}
          <div className="bg-white rounded-3xl p-8 shadow-xl border-t-8 border-tertiary">
            <div className="flex items-center mb-6">
              <div className="p-2 bg-tertiary-fixed rounded-lg mr-3">
                <span className="material-symbols-outlined text-on-tertiary-fixed-variant">auto_awesome</span>
              </div>
              <h3 className="text-lg font-headline font-bold text-primary">AI Law-Plain</h3>
            </div>
            <div className="space-y-6">
              <div className="pb-6 border-b border-slate-100">
                <h4 className="text-sm font-bold text-primary mb-2">Headline: Musk vs. OpenAI</h4>
                <p className="text-xs leading-relaxed text-on-surface-variant bg-surface-container-low p-3 rounded-lg italic">
                  "AI Explanation: This is a breach of fiduciary duty claim. Elon argues OpenAI strayed from its non-profit mission, creating a 'contractual' dispute over their founding agreement."
                </p>
              </div>
              <div className="pb-6 border-b border-slate-100">
                <h4 className="text-sm font-bold text-primary mb-2">Headline: Premier League PSR</h4>
                <p className="text-xs leading-relaxed text-on-surface-variant bg-surface-container-low p-3 rounded-lg italic">
                  "AI Explanation: Profit & Sustainability Rules (PSR) are being challenged as anti-competitive. The legal core revolves around 'Fair Market Value' of sponsorships."
                </p>
              </div>
              <button className="w-full py-3 bg-primary text-white rounded-xl font-bold text-sm hover:bg-primary-container transition-colors">Ask AI about a Headline</button>
            </div>
          </div>

          {/* Listen & Learn: Podcast Player */}
          <div className="bg-[#00113a] text-white rounded-3xl p-8 shadow-xl overflow-hidden relative">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <span className="material-symbols-outlined text-9xl">headphones</span>
            </div>
            <div className="relative z-10">
              <h3 className="text-lg font-headline font-bold mb-6">Listen & Learn</h3>
              <div className="flex items-center mb-8">
                <div className="w-20 h-20 rounded-xl overflow-hidden mr-4 flex-shrink-0">
                  <img
                    className="w-full h-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDputaSlnYYSJgm0pt5nwJhj-x5wYTSZf1GLO4YD1fl3wjOO5EWLawHszh7kLx8oBK2rArmdo94HDdG9LGGBHi0c5Omz1NWVPcYK8hwIevczfzW83a-vVvgVGRAzP_i7Np_FMsUvfsw6MkqqgYPZ8tLz_wKrN9X1oesx-FJYkm3w_pcxfF-yVfJPT3JODNMmrQ-1ITFK1jMiM9DRqKFE2vIn2TShC3LtTat0YwU_rUUCSJ2iFlfYju3ceudH4sy-ca2p06lq8ppWSo"
                    alt="Podcast"
                  />
                </div>
                <div>
                  <p className="text-secondary font-bold text-[10px] uppercase tracking-widest mb-1">Episode 42</p>
                  <h4 className="font-bold text-sm leading-tight">IP Rights in the Age of Generative AI</h4>
                  <p className="text-xs text-white/60">Hosted by Dr. Amina Benjelloun</p>
                </div>
              </div>

              {/* Audio Controls */}
              <div className="space-y-6">
                <div className="relative h-1 bg-white/20 rounded-full">
                  <div className="absolute left-0 top-0 h-full w-1/3 bg-secondary rounded-full"></div>
                  <div className="absolute left-1/3 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-lg"></div>
                </div>
                <div className="flex justify-between text-[10px] text-white/40 mt-[-10px]">
                  <span>12:45</span>
                  <span>38:20</span>
                </div>
                <div className="flex items-center justify-center space-x-6">
                  <span className="material-symbols-outlined text-2xl text-white/60 cursor-pointer">skip_previous</span>
                  <div className="w-14 h-14 bg-secondary rounded-full flex items-center justify-center cursor-pointer hover:scale-105 transition-transform text-white">
                    <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
                  </div>
                  <span className="material-symbols-outlined text-2xl text-white/60 cursor-pointer">skip_next</span>
                </div>
              </div>
              <div className="mt-8 pt-6 border-t border-white/10">
                <p className="text-[10px] font-bold text-white/40 uppercase mb-4 tracking-widest">Upcoming Podcasts</p>
                <div className="flex items-center justify-between group cursor-pointer">
                  <span className="text-xs font-medium">Crypto Regulation in MENA</span>
                  <span className="material-symbols-outlined text-sm opacity-0 group-hover:opacity-100 transition-opacity">download</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Media;
