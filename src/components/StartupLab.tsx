
"use client";
import { generateStartupIdea } from '@/services/geminiService';
import React, { useState } from 'react';
 

const StartupLab = () => {
  const [skills, setSkills] = useState('');
  const [niche, setNiche] = useState('');
  const [loading, setLoading] = useState(false);
  const [idea, setIdea] = useState<string | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!skills || !niche) return;
    setLoading(true);
    const result = await generateStartupIdea(skills, niche);
    setIdea(result);
    setLoading(false);
  };

  const parseIdea = (text: string) => {
    const sections = text.split('\n');
    return sections.map((s, i) => {
      const [label, ...content] = s.split(': ');
      if (!content.length) return null;
      return (
        <div key={i} className="mb-4">
          <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest block mb-1">{label}</span>
          <p className="text-white font-medium text-lg leading-relaxed">{content.join(': ')}</p>
        </div>
      );
    });
  };

  return (
    <section id="startup-lab" className="py-24 bg-[#050b14] px-6 relative overflow-hidden">
      <div className="absolute inset-0 opacity-20 pointer-events-none" 
           style={{ backgroundImage: 'linear-gradient(#1e293b 1px, transparent 1px), linear-gradient(90deg, #1e293b 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
      
      <div className="max-w-[1200px] mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 bg-blue-500/10 text-blue-400 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border border-blue-500/20">
              <i className="fa-solid fa-flask-vial"></i> Sangalo Startup Lab
            </div>
            <h2 className="text-4xl md:text-6xl font-black text-white leading-tight">
              Turn Your Skills into a <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">New Venture.</span>
            </h2>
            <p className="text-slate-400 text-lg font-medium leading-relaxed">
              Don't wait for a job—create one. Use our AI engine to brainstorm unique business models tailored to your technical abilities and the industries you care about.
            </p>
            
            <form onSubmit={handleGenerate} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Your Skills</label>
                  <input 
                    type="text" 
                    value={skills}
                    onChange={(e) => setSkills(e.target.value)}
                    placeholder="e.g. React, UI Design, Python" 
                    className="w-full bg-slate-900 border border-slate-800 rounded-2xl px-6 py-4 text-white placeholder:text-slate-600 focus:ring-2 focus:ring-blue-500/50 outline-none transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Niche Interest</label>
                  <input 
                    type="text" 
                    value={niche}
                    onChange={(e) => setNiche(e.target.value)}
                    placeholder="e.g. Health, Tourism, Finance" 
                    className="w-full bg-slate-900 border border-slate-800 rounded-2xl px-6 py-4 text-white placeholder:text-slate-600 focus:ring-2 focus:ring-blue-500/50 outline-none transition-all"
                  />
                </div>
              </div>
              <button 
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-black py-5 rounded-2xl hover:shadow-2xl hover:shadow-blue-500/20 active:scale-[0.98] transition-all flex items-center justify-center gap-3"
              >
                {loading ? <i className="fa-solid fa-gear animate-spin"></i> : <i className="fa-solid fa-bolt"></i>}
                {loading ? 'Incubating Idea...' : 'Generate Startup Concept'}
              </button>
            </form>
          </div>

          <div className="relative">
            {idea ? (
              <div className="bg-slate-900/80 backdrop-blur-xl border border-blue-500/20 rounded-[3rem] p-10 shadow-3xl animate-in zoom-in duration-500 relative">
                <div className="absolute -top-6 -right-6 w-20 h-20 bg-blue-500 rounded-full blur-2xl opacity-20"></div>
                {parseIdea(idea)}
                <div className="mt-8 pt-8 border-t border-slate-800 flex gap-4">
                  <button className="text-[10px] font-black uppercase tracking-widest text-blue-400 hover:text-white transition">Save to Portfolio</button>
                  <button onClick={() => setIdea(null)} className="text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-white transition">Clear</button>
                </div>
              </div>
            ) : (
              <div className="h-[400px] border-2 border-dashed border-slate-800 rounded-[3rem] flex flex-col items-center justify-center text-slate-600 space-y-4 text-center p-10">
                <div className="text-5xl opacity-20"><i className="fa-solid fa-lightbulb"></i></div>
                <p className="font-bold">Enter your details to generate <br/> a world-class business blueprint.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default StartupLab;
