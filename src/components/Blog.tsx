
"use client";
import React, { useState, useEffect } from 'react';
    // import { Blog as BlogType } from '../types.ts';
    // import { apiService } from '../services/apiService.ts';
    // import { BLOGS as STATIC_BLOGS } from '../constants.tsx';

import { Blog as BlogType } from '@/types';
import { apiService } from '@/services/apiService';
import { BLOGS as STATIC_BLOGS } from '@/constants';
const Blog = () => {
  const [blogs, setBlogs] = useState<BlogType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchBlogs = async () => {
      setLoading(true);
      setError(false);
      try {
        const data = await apiService.getBlogs();
        // Fallback to static constants if API returns nothing
        setBlogs(data && data.length > 0 ? data : STATIC_BLOGS);
      } catch (err) {
        console.error("Blog Fetch Error:", err);
        setBlogs(STATIC_BLOGS);
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  return (
    <section id="blog" className="py-24 bg-slate-50 px-6">
      <div className="max-w-[1400px] mx-auto space-y-16">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8">
          <div className="space-y-4">
            <div className="inline-block bg-indigo-50 text-indigo-600 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border border-indigo-100">
               Tech Insights
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight">
              Latest from <span className="text-[#00548B]">Our Lab</span>
            </h2>
            <p className="text-slate-500 font-medium max-w-xl">
              Industry trends, coding tutorials, and success stories from the Sangalo Tech ecosystem.
            </p>
          </div>
          <button className="text-sm font-black text-[#00548B] hover:underline uppercase tracking-widest">
            View All Articles →
          </button>
        </div>

        {loading ? (
          <div className="grid md:grid-cols-3 gap-10">
            {[1, 2, 3].map(i => (
              <div key={i} className="space-y-6 animate-pulse">
                <div className="rounded-[2.5rem] aspect-[4/3] bg-slate-200"></div>
                <div className="space-y-3 px-4">
                  <div className="h-4 bg-slate-200 rounded w-1/4"></div>
                  <div className="h-8 bg-slate-200 rounded w-full"></div>
                  <div className="h-4 bg-slate-200 rounded w-5/6"></div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-10">
            {blogs.map(blog => (
              <div key={blog.id} className="group cursor-pointer">
                <div className="rounded-[2.5rem] mb-6 aspect-[4/3] overflow-hidden border border-slate-100 bg-white shadow-sm relative">
                  <img 
                    src={blog.image} 
                    alt={blog.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
                <div className="space-y-3 px-4">
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-black uppercase tracking-widest text-indigo-500">{blog.date}</span>
                    {error && <span className="text-[9px] font-bold text-slate-300 italic">(Cached)</span>}
                  </div>
                  <h3 className="text-2xl font-bold text-slate-800 group-hover:text-[#00548B] transition-colors leading-tight line-clamp-2">
                    {blog.title}
                  </h3>
                  <p className="text-slate-500 text-sm line-clamp-2 font-medium leading-relaxed">
                    {blog.excerpt}
                  </p>
                  <div className="pt-2 flex items-center gap-2 text-[#00548B] text-xs font-black uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity">
                    Read Article <i className="fa-solid fa-arrow-right-long"></i>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Blog;
