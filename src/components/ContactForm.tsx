'use client';
import React, { useState } from 'react';
import { apiService } from '@/services/apiService';
import { FaEnvelopeOpenText, FaLocationDot } from 'react-icons/fa6';

const ContactForm = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<{ type: 'idle' | 'loading' | 'success' | 'error'; message?: string }>({ type: 'idle' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ type: 'loading' });
    
    const response = await apiService.submitContact(formData);
    
    if (response) {
      setStatus({ type: 'success', message: 'Thank you! We have received your message.' });
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus({ type: 'idle' }), 5000);
    } else {
      setStatus({ type: 'error', message: 'Something went wrong. Please try again.' });
    }
  };

  return (
    <section id="contact" className="py-24 bg-white px-6">
      <div className="max-w-[1400px] mx-auto grid lg:grid-cols-2 gap-20">
        <div className="space-y-8">
          <div className="inline-block bg-blue-50 text-[#00548B] px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border border-blue-100">
            Reach Out
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-slate-900 leading-tight">
            Have a Question? <br/><span className="text-[#00548B]">Let's Talk.</span>
          </h2>
          <p className="text-slate-500 text-lg font-medium leading-relaxed max-w-lg">
            Whether you're curious about our courses, need a software quote, or just want to say hi—we're all ears.
          </p>
          <div className="space-y-6 pt-4">
            <div className="flex items-center gap-6 group">
               <div className="w-12 h-12 bg-slate-100 text-[#00548B] rounded-2xl flex items-center justify-center text-xl group-hover:bg-[#00548B] group-hover:text-white transition-all">
                  <FaEnvelopeOpenText />
               </div>
               <div>
                  <h4 className="font-bold text-slate-800">Email Us</h4>
                  <p className="text-sm text-slate-500">support@sangalotech.com</p>
               </div>
            </div>
            <div className="flex items-center gap-6 group">
               <div className="w-12 h-12 bg-slate-100 text-[#00548B] rounded-2xl flex items-center justify-center text-xl group-hover:bg-[#00548B] group-hover:text-white transition-all">
                  <FaLocationDot />
               </div>
               <div>
                  <h4 className="font-bold text-slate-800">Office Location</h4>
                  <p className="text-sm text-slate-500">Lokenthali, Bhaktapur, Nepal</p>
               </div>
            </div>
          </div>
        </div>

        <div className="bg-slate-50 p-8 md:p-12 rounded-[3rem] border border-slate-100 shadow-2xl shadow-blue-900/5">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                <input 
                  required
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-white border border-slate-200 rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-[#00548B]/20 transition-all font-medium"
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                <input 
                  required
                  type="email" 
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full bg-white border border-slate-200 rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-[#00548B]/20 transition-all font-medium"
                  placeholder="john@example.com"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Message</label>
              <textarea 
                required
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                className="w-full bg-white border border-slate-200 rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-[#00548B]/20 transition-all font-medium resize-none"
                placeholder="How can we help you today?"
              ></textarea>
            </div>
            <button 
              type="submit"
              disabled={status.type === 'loading'}
              className="w-full bg-[#00548B] text-white font-black py-5 rounded-2xl hover:bg-blue-900 transition shadow-xl shadow-blue-900/20 active:scale-[0.98] disabled:opacity-50"
            >
              {status.type === 'loading' ? 'Sending Message...' : 'Send Message Now'}
            </button>
            {status.type === 'success' && (
              <p className="text-center text-green-600 font-bold text-sm animate-bounce">{status.message}</p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
