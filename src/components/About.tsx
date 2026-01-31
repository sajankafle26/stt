import React from 'react';
import { BsLightningCharge } from 'react-icons/bs';
import { FaMicrochip } from 'react-icons/fa';
import { AiOutlineCheckCircle } from 'react-icons/ai';

const About = () => {
  return (
    <section id="about" className="py-24 bg-white px-6 relative overflow-hidden">
      {/* Subtle Background Accent */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-sangalo-100/40 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-[1300px] mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Visual Side */}
          <div className="relative group">
            <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl aspect-[4/3] border-[12px] border-slate-50">
              <img
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1200"
                alt="Engineering Lab"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-sangalo-950/60 to-transparent" />
            </div>

            {/* Floating Glass Badge */}
            <div className="absolute -bottom-8 -right-8 md:-right-12 bg-white/80 backdrop-blur-xl p-8 rounded-[2.5rem] shadow-premium border border-white/50 z-20 animate-float max-w-[240px]">
              <div className="flex items-center gap-4 mb-3">
                <div className="w-12 h-12 bg-sangalo-900 text-white rounded-2xl flex items-center justify-center shadow-lg">
                  <BsLightningCharge className="text-xl" />
                </div>
                <div>
                  <div className="text-2xl font-black text-slate-900 tracking-tighter">50%</div>
                  <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest">
                    Savings
                  </div>
                </div>
              </div>
              <p className="text-[11px] text-slate-600 font-bold leading-relaxed">
                Our optimized home‑office lab setup minimizes commercial overhead and channels those
                savings directly into student learning, mentorship, and infrastructure.
              </p>
            </div>
          </div>

          {/* Content Side */}
          <div className="space-y-10">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 bg-sangalo-50 text-sangalo-900 px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest border border-sangalo-200">
                <FaMicrochip /> 12+ Years Pedigree
              </div>

              <h2 className="text-4xl md:text-6xl font-black text-slate-900 leading-[1.1] tracking-tight">
                Best IT training  <br />
                <span className="text-sangalo-900">institute in Nepal.</span>
              </h2>

              {/* SEO‑friendly, professional copy */}
              <p className="text-lg text-slate-600 font-semibold leading-relaxed">
                 
                <span className="font-semibold text-slate-900">Sangalo Tech</span> delivers
                professionally designed IT courses that balance quality, flexibility, and affordability—ideal
                for students and working professionals alike.
              </p>

              <p className="text-lg text-slate-600 font-semibold leading-relaxed">
                We focus on{" "}
                <span className="font-semibold">practical, industry‑aligned training</span> delivered by
                experienced mentors who actively work in the tech industry. Programs are structured to fit
                different schedules and learning goals—whether you are just starting your IT journey or
                seeking to upgrade your professional skills.
              </p>

              

               

              <p className="text-lg text-slate-600 font-semibold leading-relaxed">
                Learners benefit from <span className="font-semibold">real‑world projects</span>,{" "}
                <span className="font-semibold">internship exposure</span>, and{" "}
                <span className="font-semibold">long‑term mentorship</span>. Our career support is designed
                to help you transition confidently into professional roles across startups and enterprises.
              </p>
            </div>
 
          </div>
          {/* End Content Side */}
        </div>
      </div>
    </section>
  );
};

export default About;