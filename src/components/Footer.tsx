'use client';
import React from 'react';
import { 
  FaFacebookF, FaYoutube, FaLinkedinIn, FaInstagram, 
  FaLocationDot, FaFileInvoice, FaCertificate, 
  FaPhoneVolume, FaWhatsapp, FaEnvelope, FaBuildingColumns 
} from 'react-icons/fa6';

const Footer = () => {
  const FooterLogo = () => (
    <div className="flex items-center gap-3">
      <div className="bg-white w-10 h-10 flex items-center justify-center rounded-sm shrink-0">
        <span className="text-[#00548B] font-serif text-2xl font-bold italic tracking-tighter">ST</span>
      </div>
      <div className="flex flex-col justify-center border-b-[1px] border-white/50 pb-0.5">
        <h2 className="text-white text-lg font-bold tracking-widest leading-none font-serif">SANGALO TECH</h2>
        <p className="text-white text-[6px] font-bold tracking-[0.2em] leading-none mt-1">WE PUT THE FUTURE IN YOUR HANDS</p>
      </div>
    </div>
  );

  return (
    <footer className="bg-[#00548B] text-white pt-20 pb-10 px-4">
      <div className="max-w-[1200px] mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-12 border-b border-white/10 pb-16">
        
        {/* Company Info */}
        <div className="space-y-6">
          <FooterLogo />
          <p className="text-blue-100/70 leading-relaxed pt-2">
            Leading the digital revolution in Nepal with high-quality IT training and software solutions since 2011.
          </p>
          <div className="space-y-3 text-sm">
            <p><FaLocationDot className="mr-2 text-blue-400 inline" /> Lokenthali, Bhaktapur, Nepal</p>
            <p><FaFileInvoice className="mr-2 text-blue-400 inline" /> Pan No: 602345817</p>
            <p><FaCertificate className="mr-2 text-blue-400 inline" /> Reg No: 11757/6371/04</p>
          </div>
          <div className="flex gap-4 pt-2">
            <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-blue-600 transition"><FaFacebookF /></a>
            <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-red-600 transition"><FaYoutube /></a>
            <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-blue-400 transition"><FaLinkedinIn /></a>
            <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-pink-600 transition"><FaInstagram /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold border-l-4 border-blue-400 pl-3">Company</h3>
          <ul className="space-y-3 text-blue-100/70">
            <li><a href="#about" className="hover:text-white transition">About Sangalo Tech</a></li>
            <li><a href="#internships" className="hover:text-white transition">Internship Hub</a></li>
            <li><a href="#videos" className="hover:text-white transition">Video Marketplace</a></li>
            <li><a href="#" className="hover:text-white transition">Our Portfolio</a></li>
            <li><a href="#" className="hover:text-white transition">Contact Us</a></li>
          </ul>
        </div>

        {/* Training Links */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold border-l-4 border-blue-400 pl-3">Popular Courses</h3>
          <ul className="space-y-3 text-blue-100/70">
            <li><a href="#" className="hover:text-white transition">MERN Stack Mastery</a></li>
            <li><a href="#" className="hover:text-white transition">Digital Marketing Pro</a></li>
            <li><a href="#" className="hover:text-white transition">PHP Laravel Development</a></li>
            <li><a href="#" className="hover:text-white transition">WordPress Customization</a></li>
            <li><a href="#" className="hover:text-white transition">UI/UX Design Course</a></li>
          </ul>
        </div>

        {/* Support */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold border-l-4 border-blue-400 pl-3">Get in Touch</h3>
          <div className="space-y-4">
            <div className="flex gap-3">
              <FaPhoneVolume className="text-blue-400 mt-1" />
              <div>
                <p className="font-bold">Call Support</p>
                <p className="text-sm text-blue-100/70">9851228383 / 01-5839127</p>
              </div>
            </div>
            <div className="flex gap-3">
              <FaWhatsapp className="text-green-400 mt-1" />
              <div>
                <p className="font-bold">Instant Chat</p>
                <p className="text-sm text-blue-100/70">9851228383 (WhatsApp/Viber)</p>
              </div>
            </div>
            <div className="flex gap-3">
              <FaEnvelope className="text-red-400 mt-1" />
              <div>
                <p className="font-bold">Email Us</p>
                <p className="text-sm text-blue-100/70">support@sangalotech.com</p>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Payment Methods Section */}
      <div className="max-w-[1200px] mx-auto py-10 border-b border-white/10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
           <div className="text-center md:text-left space-y-1">
              <h4 className="text-sm font-black uppercase tracking-widest text-blue-200">Secure Payments</h4>
              <p className="text-xs text-blue-100/50 font-medium">We accept the following methods for all course enrollments & video purchases.</p>
           </div>
           <div className="flex flex-wrap justify-center items-center gap-4">
              <div className="bg-white px-4 py-2 rounded-lg flex items-center gap-2 group hover:scale-105 transition-transform cursor-default">
                 <div className="w-5 h-5 bg-[#60bb46] rounded-full"></div>
                 <span className="text-[#60bb46] font-black text-[12px]">eSewa</span>
              </div>
              <div className="bg-white px-4 py-2 rounded-lg flex items-center gap-2 group hover:scale-105 transition-transform cursor-default">
                 <div className="w-5 h-5 bg-[#5c2d91] rounded-md"></div>
                 <span className="text-[#5c2d91] font-black text-[12px]">Khalti</span>
              </div>
              <div className="bg-white px-4 py-2 rounded-lg flex items-center gap-2 group hover:scale-105 transition-transform cursor-default">
                 <div className="w-5 h-5 bg-[#e31e24] rounded-sm flex items-center justify-center">
                    <span className="text-white text-[10px] font-bold">F</span>
                 </div>
                 <span className="text-[#e31e24] font-black text-[12px]">fonepay</span>
              </div>
              <div className="bg-white/10 px-4 py-2 rounded-lg flex items-center gap-2 border border-white/20 group hover:border-white/50 transition-colors cursor-default">
                 <FaBuildingColumns className="text-blue-400" />
                 <span className="text-white font-bold text-[12px]">Bank Transfer</span>
              </div>
           </div>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-blue-100/50">
        <p>© 2025 Sangalo Tech Pvt. Ltd. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white">Terms & Conditions</a>
          <a href="#" className="hover:text-white">Privacy Policy</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
