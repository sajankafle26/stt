
import React, { useState } from 'react';
import { getCourseRecommendation } from '../services/geminiService';

const AIRecommender = () => {
  const [goal, setGoal] = useState('');
  const [advice, setAdvice] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleRecommend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!goal.trim()) return;
    setLoading(true);
    setAdvice(null);
    const result = await getCourseRecommendation(goal);
    setAdvice(result);
    setLoading(false);
  };

  return (
    <section id="ai-advice" className="py-24 bg-sangalo-950 text-white px-8 overflow-hidden relative">
      {/* Neural Background Effect */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-sangalo-500 rounded-full blur-[180px] animate-pulse-slow"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-indigo-600 rounded-full blur-[180px] animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="max-w-[1000px] mx-auto text-center space-y-12 relative z-10">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-md px-6 py-2.5 rounded-full text-sangalo-300 text-[10px] font-black tracking-[0.3em] uppercase border border-white/10">
            <span className="flex h-2 w-2 rounded-full bg-sangalo-400 animate-pulse"></span>
            Neural Career Advisor v3.0
          </div>
          <h2 className="text-4xl md:text-7xl font-[900] tracking-tight leading-[0.95]">Find Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-sangalo-300 to-indigo-300">Perfect Track.</span></h2>
          <p className="text-sangalo-100/60 text-lg md:text-xl max-w-2xl mx-auto font-medium leading-relaxed">Simply describe your interests or goals, and our proprietary AI engine will architect your ideal learning roadmap.</p>
        </div>

        <form onSubmit={handleRecommend} className="relative max-w-3xl mx-auto group">
          <div className="absolute -inset-1 bg-gradient-to-r from-sangalo-600 to-indigo-600 rounded-[2.5rem] blur opacity-10 group-focus-within:opacity-40 transition duration-1000"></div>
          <div className="relative flex flex-col md:flex-row gap-4 p-2 bg-white/5 rounded-[2.5rem] backdrop-blur-xl border border-white/10">
            <input 
              type="text" 
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              placeholder="e.g. 'I want to build highly scalable mobile apps'"
              className="flex-grow bg-transparent px-8 py-5 text-white placeholder-sangalo-200/20 focus:outline-none transition-all font-medium text-lg"
            />
            <button 
              type="submit"
              disabled={loading}
              className="bg-sangalo-900 text-white font-black px-10 py-5 rounded-[2rem] hover:bg-sangalo-800 transition disabled:opacity-50 shadow-2xl shadow-black/20 active:scale-95 flex items-center justify-center gap-3"
            >
              {loading ? (
                <><i className="fa-solid fa-gear animate-spin"></i> Processing...</>
              ) : (
                <><i className="fa-solid fa-wand-magic-sparkles"></i> Get Roadmap</>
              )}
            </button>
          </div>
        </form>

        {advice && (
          <div className="bg-white/10 border border-white/20 rounded-[3.5rem] p-12 text-left animate-in slide-in-from-bottom-10 duration-700 backdrop-blur-3xl shadow-4xl relative group">
            <div className="absolute top-10 right-10 text-6xl text-white/5 pointer-events-none group-hover:scale-110 transition-transform">
              <i className="fa-solid fa-robot"></i>
            </div>
            
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 bg-sangalo-400/20 rounded-2xl flex items-center justify-center text-sangalo-300 border border-sangalo-400/30">
                <i className="fa-solid fa-sparkles text-2xl"></i>
              </div>
              <h4 className="text-sangalo-300 font-black tracking-[0.3em] uppercase text-[10px]">AI Strategic Recommendation</h4>
            </div>
            
            <p className="text-xl md:text-3xl leading-relaxed text-sangalo-50 font-bold tracking-tight">
              {advice}
            </p>
            
            <div className="mt-10 pt-10 border-t border-white/10 flex flex-wrap gap-8">
               <button className="text-xs font-[900] text-sangalo-300 hover:text-white transition uppercase tracking-widest flex items-center gap-2 group/btn">
                 Explore Recommended Track <i className="fa-solid fa-arrow-right group-hover/btn:translate-x-2 transition-transform"></i>
               </button>
               <button className="text-xs font-[900] text-white/40 hover:text-white transition uppercase tracking-widest flex items-center gap-2" onClick={() => setGoal('')}>
                 Refine Search <i className="fa-solid fa-rotate-right"></i>
               </button>
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-10">
          {[
            { label: 'Neural Accuracy', val: '99.2%' },
            { label: 'Latency', val: '1.4s' },
            { label: 'Learning Paths', val: '500+' },
            { label: 'Advisor Status', val: 'Operational' }
          ].map((stat, i) => (
            <div key={i} className="p-8 rounded-[2rem] bg-white/5 border border-white/5 backdrop-blur-sm group hover:bg-white/10 transition-colors">
              <div className="text-2xl font-[900] text-sangalo-300 mb-1 group-hover:scale-110 transition-transform">{stat.val}</div>
              <div className="text-[10px] text-white/30 font-black uppercase tracking-[0.2em]">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AIRecommender;
