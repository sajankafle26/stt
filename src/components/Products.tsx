"use client";
import React, { useState, useEffect } from 'react';
import { apiService } from '@/services/apiService';
import { Product } from '@/types';
import { PRODUCTS } from '@/constants';

const Products = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [activeTab, setActiveTab] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      try {
        const data = await apiService.getProducts();
        const finalData = data.length > 0 ? data : PRODUCTS;
        setProducts(finalData);
        if (finalData.length > 0) setActiveTab(finalData[0].id);
      } catch (e) {
        setProducts(PRODUCTS);
        setActiveTab(PRODUCTS[0].id);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  const activeProduct = products.find(p => p.id === activeTab) || products[0];

  // Live demo links (adjust keys to your PRODUCT ids)
  const extraLinks: Record<string, { label: string; href: string; color?: string }[]> = {
    news_portal: [
      { label: 'Live Demo (News Portal)', href: 'https://newsportal-brown.vercel.app/', color: 'text-indigo-600 hover:text-indigo-700' },
    ],
    school_mgmt: [
      { label: 'Live Demo (School Management)', href: 'https://sms-lake-three.vercel.app/', color: 'text-emerald-600 hover:text-emerald-700' },
    ],
    clinic_mgmt: [
      { label: 'Live Demo (Clinic Management)', href: 'https://cqms.vercel.app/', color: 'text-rose-600 hover:text-rose-700' },
    ],
  };

  const titleFallbackMap: Record<string, string> = {
    'News Portal': 'news_portal',
    'School Management System': 'school_mgmt',
    'Clinic Management System': 'clinic_mgmt',
  };

  const keyForActive =
    activeProduct?.id ??
    titleFallbackMap[activeProduct?.title ?? ''] ??
    '';

  const linksForActive = extraLinks[keyForActive] ?? [];

  /** ✅ Build WhatsApp “Request Demo” URL dynamically */
  const buildDemoUrl = (p: Product) => {
    const phone = '9851228383'; // change if needed
    const msg = `Hello! I would like to request a demo for "${p.title}". Please share details and available time slots.`;
    return `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
  };

  if (loading || products.length === 0) {
    return (
      <section id="products" className="py-20 bg-gray-50 px-4">
        <div className="max-w-[1200px] mx-auto h-[400px] flex items-center justify-center">
          <div className="animate-pulse flex flex-col items-center gap-4">
            <i className="fa-solid fa-cube text-4xl text-slate-200"></i>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Loading Products...</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="products" className="py-20 bg-gray-50 px-4">
      <div className="max-w-[1200px] mx-auto space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-4xl font-extrabold text-gray-900">
            Our Enterprise <span className="text-[#00548B]">Products</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Ready-to-deploy software solutions for modern businesses, education centers, and healthcare providers.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-3">
          {products.map(p => (
            <button
              key={p.id}
              onClick={() => setActiveTab(p.id)}
              className={`px-6 py-3 rounded-xl font-bold transition-all shadow-sm border
                ${activeTab === p.id 
                  ? 'bg-[#00548B] text-white border-[#00548B]' 
                  : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'}`}
            >
              {p.title}
            </button>
          ))}
        </div>

        {/* Active Product */}
        <div className="bg-white rounded-[40px] shadow-2xl overflow-hidden border border-gray-100">
          <div className="grid md:grid-cols-2 gap-10 items-center p-8 md:p-12">
            <div className="space-y-6 order-2 md:order-1 animate-fade-in" key={activeProduct.id}>
              <h3 className="text-3xl font-bold text-gray-900">{activeProduct.title}</h3>
              <p className="text-lg text-gray-600 leading-relaxed">
                {activeProduct.description}
              </p>

              {/* Primary actions */}
              <div className="flex flex-wrap gap-4 pt-4">
                <a
                  href={activeProduct.link}
                  className="bg-[#00548B] text-white px-8 py-3 rounded-xl font-bold hover:bg-[#003f66] transition shadow-lg"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Learn More
                </a>

                {/* ✅ Request Demo goes to dynamic WhatsApp link */}
                <a
                  href={buildDemoUrl(activeProduct)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-gray-300 text-gray-700 px-8 py-3 rounded-xl font-bold hover:bg-gray-50 transition"
                >
                  Request Demo
                </a>
              </div>

              {/* Live Demo links (if configured for this product) */}
              {linksForActive.length > 0 && (
                <div className="mt-4 flex flex-wrap items-center gap-4">
                  <span className="text-xs font-black uppercase tracking-widest text-gray-400">
                    Live Demo:
                  </span>
                  <div className="flex flex-wrap gap-3">
                    {linksForActive.map((lnk, idx) => (
                      <a
                        key={idx}
                        href={lnk.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 bg-white text-sm font-semibold hover:shadow transition ${lnk.color ?? 'text-[#00548B] hover:text-[#003f66]'}`}
                      >
                        <i className="fa-solid fa-up-right-from-square text-[12px]" />
                        {lnk.label}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="order-1 md:order-2">
              <img
                src={activeProduct.image}
                alt={activeProduct.title}
                className="w-full h-auto rounded-3xl shadow-lg border-8 border-gray-50 transition-all duration-700"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Products;