import React from 'react';
import { FaUserCheck, FaKey, FaUsers, FaGlobe } from 'react-icons/fa';

const WhyJoin = () => {
  const benefits = [
    {
      title: "Performance‑Based Hiring Path",
      desc: "As an active software company, we regularly recruit top performers from our own training pipeline and also recommend them to trusted partner companies.",
      icon: <FaUserCheck />,
      color: "bg-blue-500"
    },
    {
      title: "Extended Lab & Resource Access",
      desc: "Learning doesn’t stop after course completion. Alumni maintain ongoing access to lab infrastructure and development resources to continue building skills.",
      icon: <FaKey />,
      color: "bg-indigo-500"
    },
    {
      title: "Industry Project Exposure",
      desc: "Train alongside professionals working on real client requirements and observe how production systems are planned, built, and maintained.",
      icon: <FaUsers />,
      color: "bg-emerald-500"
    },
    {
      title: "Global‑Ready Career Profiles",
      desc: "We support learners in aligning portfolios and professional profiles with international expectations for remote and global opportunities.",
      icon: <FaGlobe />,
      color: "bg-orange-500"
    }
  ];

  return (
    <section className="py-24 bg-white px-6 overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Left Narrative */}
          <div className="space-y-8">
            <div className="inline-block bg-[#00548B]/10 text-[#00548B] px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] border border-[#00548B]/20">
              The Sangalo Advantage
            </div>

            <h2 className="text-4xl md:text-6xl font-black text-slate-900 leading-tight">
              Why Learners Choose <br /> <span className="text-[#00548B]">Our Ecosystem.</span>
            </h2>

            <p className="text-slate-500 text-lg font-medium leading-relaxed max-w-xl">
              We operate beyond traditional classrooms. Our model combines structured learning,
              professional mentorship, and real development environments to help learners build
              sustainable careers—not just complete courses.
            </p>

            {/* Career Journey Timeline */}
            <div className="relative pt-10">
              <div className="absolute left-4 top-10 bottom-10 w-0.5 bg-slate-100"></div>

              <div className="space-y-12">
                <div className="relative pl-12">
                  <div className="absolute left-0 top-1 w-8 h-8 bg-[#00548B] rounded-full border-4 border-white shadow-lg z-10"></div>
                  <h4 className="font-bold text-slate-900">Step 1: Industry‑Aligned Learning</h4>
                  <p className="text-sm text-slate-500">
                    Build skills using workflows, tools, and standards aligned with professional software teams.
                  </p>
                </div>

                <div className="relative pl-12">
                  <div className="absolute left-0 top-1 w-8 h-8 bg-blue-400 rounded-full border-4 border-white shadow-lg z-10"></div>
                  <h4 className="font-bold text-slate-900">Step 2: Guided Project Execution</h4>
                  <p className="text-sm text-slate-500">
                    Contribute to structured projects while receiving close guidance from experienced mentors.
                  </p>
                </div>

                <div className="relative pl-12">
                  <div className="absolute left-0 top-1 w-8 h-8 bg-emerald-400 rounded-full border-4 border-white shadow-lg z-10"></div>
                  <h4 className="font-bold text-slate-900">Step 3: Career Transition Support</h4>
                  <p className="text-sm text-slate-500">
                    Progress toward verified internships, employment referrals, or globally recognized credentials.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Benefits Cards */}
          <div className="grid gap-6">
            {benefits.map((benefit, i) => (
              <div
                key={i}
                className="group p-8 rounded-[2.5rem] bg-slate-50 border border-slate-100 
                hover:bg-white hover:shadow-2xl hover:shadow-[#00548B]/10 
                transition-all duration-500 hover:-translate-y-1"
              >
                <div className="flex gap-6">
                  <div
                    className={`w-14 h-14 ${benefit.color} text-white rounded-2xl 
                    flex items-center justify-center text-2xl shrink-0 
                    shadow-lg group-hover:scale-110 transition-transform`}
                  >
                    {benefit.icon}
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-black text-slate-900">{benefit.title}</h3>
                    <p className="text-sm text-slate-500 font-medium leading-relaxed">
                      {benefit.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default WhyJoin;