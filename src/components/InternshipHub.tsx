'use client';
import React, { useState, useEffect } from 'react';
import { apiService } from '@/services/apiService';
import { InternshipPosition } from '@/types';
import { FaBriefcase, FaTriangleExclamation, FaCode, FaArrowRight, FaCodeMerge } from 'react-icons/fa6';

const InternshipHub = () => {
  const [internships, setInternships] = useState<InternshipPosition[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchInternships = async () => {
      setLoading(true);
      setError(false);
      try {
        const data = await apiService.getInternships();
        setInternships(data || []);
      } catch (e) {
        console.error("Internship Hub Fetch Error:", e);
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchInternships();
  }, []);

  return (
    <section id="internships" className="py-24 bg-white px-6 overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Info */}
          <div className="lg:col-span-5 space-y-8">
            <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2 rounded-full text-xs font-black tracking-widest uppercase border border-green-100">
              <FaBriefcase /> Exclusive for Graduates
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 leading-[1.1] tracking-tight">
              From Classroom to <span className="text-green-600">Our Office.</span>
            </h2>
            <p className="text-lg text-slate-500 font-medium leading-relaxed">
              We don't just teach; we hire. Graduates of our developer programs are <span className="text-[#00548B] font-bold">prioritized for internships</span> in our organization with a monthly stipend.
            </p>
            
            <div className="space-y-6 pt-4">
              {[
                { step: '01', title: 'Intensive Training', desc: 'Complete our specialized tracks with high lab performance.' },
                { step: '02', title: 'Graduation Day', desc: 'Secure your professional certificate and internship contract.' },
                { step: '03', title: '3-Month Paid Work', desc: 'Work inside Sangalo Software House on live products with stipend.' }
              ].map((path, i) => (
                <div key={i} className="flex gap-6 group">
                  <div className="text-3xl font-black text-slate-100 group-hover:text-green-100 transition-colors duration-300">{path.step}</div>
                  <div className="space-y-1">
                    <h4 className="font-bold text-slate-800">{path.title}</h4>
                    <p className="text-sm text-slate-500">{path.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <a href="https://wa.me/9851228383" target="_blank" className="inline-flex items-center gap-3 bg-slate-900 text-white px-10 py-5 rounded-2xl font-black hover:bg-slate-800 transition shadow-xl hover:shadow-slate-500/20 active:scale-95">
              Secure My Career Path <FaArrowRight />
            </a>
          </div>

          {/* Internship Cards */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6">
            {loading ? (
              [1, 2, 3, 4].map(i => (
                <div key={i} className="h-56 bg-slate-50 rounded-[2.5rem] animate-pulse border border-slate-100 p-8 flex flex-col justify-between"></div>
              ))
            ) : error ? (
              <div className="sm:col-span-2 py-16 bg-rose-50 rounded-[2.5rem] border border-rose-100 text-center space-y-4">
                <FaTriangleExclamation className="text-3xl text-rose-500 mx-auto" />
                <p className="text-rose-900 font-black uppercase text-xs tracking-widest">Unable to fetch internship data</p>
                <button onClick={() => window.location.reload()} className="text-[10px] font-black underline text-rose-600">Try Again</button>
              </div>
            ) : internships.length === 0 ? (
              <div className="sm:col-span-2 py-16 bg-slate-50 rounded-[2.5rem] border border-dashed border-slate-200 text-center space-y-4">
                <FaBriefcase className="text-3xl text-slate-200 mx-auto" />
                <p className="text-slate-400 font-medium italic">No internship positions are currently listed.<br/>Check back after our next batch graduation!</p>
              </div>
            ) : (
              internships.map((intern) => (
                <div key={intern.id} className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100 hover:border-green-200 hover:bg-white hover:shadow-2xl hover:shadow-green-900/10 transition-all duration-500 group">
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-14 h-14 bg-white text-green-600 rounded-2xl flex items-center justify-center text-2xl shadow-sm group-hover:bg-green-600 group-hover:text-white transition-all">
                      {intern.icon ? <i className={intern.icon}></i> : <FaCode />}
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 bg-slate-100 px-3 py-1 rounded-full">
                      {intern.type}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{intern.title}</h3>
                  <p className="text-sm text-slate-500 font-medium mb-6 leading-relaxed line-clamp-2">
                    {intern.description}
                  </p>
                  
                  <div className="flex justify-between items-center pt-6 border-t border-slate-200/50">
                    <div>
                      <span className="block text-[9px] font-black text-slate-400 uppercase">Duration</span>
                      <span className="font-bold text-slate-800">{intern.duration}</span>
                    </div>
                    <div className="text-right">
                      <span className="block text-[9px] font-black text-slate-400 uppercase">Perks</span>
                      <span className="font-bold text-green-600">{intern.stipend}</span>
                    </div>
                  </div>
                </div>
              ))
            )}

            {/* Call-to-Action Banner */}
            <div className="sm:col-span-2 bg-[#00548B] rounded-[2.5rem] p-10 text-white flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden shadow-2xl shadow-blue-900/20">
              <div className="absolute top-0 right-0 p-10 opacity-10 pointer-events-none">
                <FaCodeMerge className="text-[120px]" />
              </div>
              <div className="space-y-2 relative z-10 text-center md:text-left">
                <h3 className="text-2xl font-black">Ready to Start?</h3>
                <p className="text-blue-50/80 font-medium">After completing your training, top performers are directly recommended for these roles.</p>
              </div>
              <a href="#programs" className="bg-white text-[#00548B] px-8 py-4 rounded-xl font-black hover:scale-105 transition-transform shrink-0 relative z-10 no-underline">
                View Programs
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default InternshipHub;
