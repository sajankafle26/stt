
import React from 'react';
import { TECH_STACK } from '../constants';

const TechStack = () => {
  return (
    <section className="py-32 bg-[#050b14] text-white px-6 relative overflow-hidden">
      {/* Background Architectural Elements */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:40px_40px]"></div>
        <div className="absolute top-1/4 left-1/4 w-[800px] h-[800px] bg-blue-600/10 rounded-full blur-[160px] animate-pulse-slow"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[140px] animate-pulse-slow" style={{ animationDelay: '3s' }}></div>
      </div>

      <div className="max-w-[1400px] mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row items-end justify-between gap-12 mb-24">
          <div className="space-y-6 max-w-2xl text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-blue-500/10 text-blue-400 px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.3em] border border-blue-500/20">
              <span className="flex h-2 w-2 rounded-full bg-blue-400 animate-ping"></span>
              Core Infrastructure
            </div>
            <h2 className="text-5xl md:text-7xl font-black tracking-tight leading-none">
              Enterprise <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300">Architecture.</span>
            </h2>
            <p className="text-slate-400 text-lg font-medium leading-relaxed">
              We don't just teach technology; we leverage an elite industrial stack to build our own enterprise products. Modern, scalable, and future-proof.
            </p>
          </div>
          
          <div className="hidden lg:flex flex-col items-end gap-2 text-right">
             <div className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">System Uptime</div>
             <div className="text-4xl font-black text-slate-200">99.99%</div>
             <div className="h-1 w-32 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full w-full bg-blue-500 animate-pulse"></div>
             </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {TECH_STACK.map((tech, idx) => (
            <div 
              key={tech.id} 
              className="group relative p-10 rounded-[3rem] bg-white/[0.03] border border-white/5 hover:border-blue-500/30 transition-all duration-700 hover:-translate-y-3 shadow-2xl"
            >
              {/* Card Glow Effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-[3rem] pointer-events-none" 
                   style={{ background: `radial-gradient(circle at 50% 0%, rgba(59, 130, 246, 0.1), transparent 70%)` }}></div>

              <div className="relative z-10 space-y-8">
                <div className="relative">
                  <div className={`w-20 h-20 bg-slate-900 rounded-[1.8rem] flex items-center justify-center text-4xl ${tech.color} shadow-2xl border border-white/5 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                    <i className={tech.icon}></i>
                  </div>
                  {/* Orbital Ring Animation */}
                  <div className="absolute inset-[-10px] border border-white/5 rounded-[2.5rem] group-hover:border-blue-500/20 transition-colors duration-700 animate-[spin_10s_linear_infinite]"></div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-black tracking-tight group-hover:text-blue-400 transition-colors">{tech.name}</h3>
                    <span className="text-[9px] font-black text-slate-600 uppercase tracking-widest">v{idx + 1}.0</span>
                  </div>
                  <p className="text-slate-400 font-medium leading-relaxed group-hover:text-slate-200 transition-colors">
                    {tech.description}
                  </p>
                </div>

                <div className="pt-8 border-t border-white/5">
                  <a 
                    href={tech.docs} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center justify-between w-full group/link"
                  >
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-500 group-hover/link:text-white transition-colors">Documentation</span>
                    <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-slate-500 group-hover/link:bg-blue-600 group-hover/link:text-white transition-all">
                       <i className="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic Footer Cluster */}
        <div className="mt-32 p-12 rounded-[3.5rem] bg-white/[0.02] border border-white/5 backdrop-blur-sm flex flex-wrap items-center justify-center gap-x-20 gap-y-10">
          {[
            { label: 'Cloud Partner', val: 'AWS / Vercel', icon: 'fa-solid fa-cloud' },
            { label: 'Security Rank', val: 'Grade A+', icon: 'fa-solid fa-shield-check' },
            { label: 'Build Speed', val: '< 2.4s', icon: 'fa-solid fa-bolt' },
            { label: 'Database', val: 'Atlas Sync', icon: 'fa-solid fa-server' }
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-4 group cursor-default">
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-all">
                <i className={item.icon}></i>
              </div>
              <div className="space-y-0.5">
                <div className="text-[9px] font-black text-slate-500 uppercase tracking-widest">{item.label}</div>
                <div className="text-sm font-black text-slate-200">{item.val}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
