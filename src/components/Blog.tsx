"use client";
import React, { useState, useEffect, useRef } from "react";

// Types & data
import { Blog as BlogType } from "@/types";
import { apiService } from "@/services/apiService";
import { BLOGS as STATIC_BLOGS } from "@/constants";

// Swiper
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation, A11y, Keyboard } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const Blog = () => {
  const [blogs, setBlogs] = useState<BlogType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // (Optional) If you want custom nav buttons instead of Swiper's default arrows
  const prevRef = useRef<HTMLButtonElement | null>(null);
  const nextRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const fetchBlogs = async () => {
      setLoading(true);
      setError(false);
      try {
        const data = await apiService.getBlogs();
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
      <div className="max-w-[1400px] mx-auto space-y-12">
        {/* Header */}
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

          {/* Optional: you can link to a blog index page */}
          <button className="text-sm font-black text-[#00548B] hover:underline uppercase tracking-widest">
            View All Articles →
          </button>
        </div>

        {/* Loading skeleton as slides */}
        {loading ? (
          <Swiper
            modules={[A11y, Pagination]}
            slidesPerView={1}
            spaceBetween={24}
            breakpoints={{
              768: { slidesPerView: 2, spaceBetween: 24 },
              1024: { slidesPerView: 3, spaceBetween: 24 },
            }}
            pagination={{ clickable: true }}
            className="!pb-10"
          >
            {[1, 2, 3].map((i) => (
              <SwiperSlide key={`skeleton-${i}`}>
                <div className="space-y-6 animate-pulse">
                  <div className="rounded-[2.5rem] aspect-[4/3] bg-slate-200" />
                  <div className="space-y-3 px-4">
                    <div className="h-4 bg-slate-200 rounded w-1/4" />
                    <div className="h-8 bg-slate-200 rounded w-full" />
                    <div className="h-4 bg-slate-200 rounded w-5/6" />
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        ) : blogs.length === 0 ? (
          <div className="text-center py-16 rounded-[2rem] border border-slate-200 bg-white">
            <p className="text-slate-500 font-medium">
              No articles are available at the moment. Please check back later.
            </p>
          </div>
        ) : (
          <div className="relative">
            {/* (Optional) Custom buttons — uncomment if you want custom nav */}
            {/* <div className="absolute -top-14 right-0 flex items-center gap-2 z-20">
              <button
                ref={prevRef}
                aria-label="Previous"
                className="h-10 w-10 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 transition flex items-center justify-center"
              >
                <i className="fa-solid fa-chevron-left text-sm" />
              </button>
              <button
                ref={nextRef}
                aria-label="Next"
                className="h-10 w-10 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 transition flex items-center justify-center"
              >
                <i className="fa-solid fa-chevron-right text-sm" />
              </button>
            </div> */}

            <Swiper
              modules={[Autoplay, Pagination, Navigation, A11y, Keyboard]}
              autoplay={{ delay: 4000, disableOnInteraction: false, pauseOnMouseEnter: true }}
              loop
              speed={650}
              keyboard={{ enabled: true }}
              slidesPerView={1}
              spaceBetween={24}
              breakpoints={{
                768: { slidesPerView: 2, spaceBetween: 24 },
                1024: { slidesPerView: 3, spaceBetween: 24 },
              }}
              pagination={{ clickable: true }}
              navigation
              // If you want to use the custom buttons above, use:
              // navigation={{ prevEl: prevRef.current, nextEl: nextRef.current }}
              // onBeforeInit={(swiper) => {
              //   // @ts-ignore
              //   swiper.params.navigation.prevEl = prevRef.current;
              //   // @ts-ignore
              //   swiper.params.navigation.nextEl = nextRef.current;
              // }}
              className="!pb-12"
            >
              {blogs.map((blog) => {
                // If you have a URL or slug for article routing, replace '#' with it
                const href =
                  (blog as any).url ||
                  (blog as any).slug ? `/blog/${(blog as any).slug}` : "#";

                return (
                  <SwiperSlide key={blog.id}>
                    <a href={href} className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00548B] rounded-[2.5rem]">
                      <div className="rounded-[2.5rem] mb-6 aspect-[4/3] overflow-hidden border border-slate-100 bg-white shadow-sm relative">
                        <img
                          src={blog.image}
                          alt={blog.title}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>

                      <div className="space-y-3 px-1">
                        <div className="flex items-center gap-3">
                          <span className="text-[10px] font-black uppercase tracking-widest text-indigo-500">
                            {blog.date}
                          </span>
                          {error && (
                            <span className="text-[9px] font-bold text-slate-400 italic">
                              (Cached)
                            </span>
                          )}
                        </div>

                        <h3 className="text-2xl font-bold text-slate-800 group-hover:text-[#00548B] transition-colors leading-tight line-clamp-2">
                          {blog.title}
                        </h3>

                        <p className="text-slate-500 text-sm line-clamp-2 font-medium leading-relaxed">
                          {blog.excerpt}
                        </p>

                        <div className="pt-2 flex items-center gap-2 text-[#00548B] text-xs font-black uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity">
                          Read Article <i className="fa-solid fa-arrow-right-long" />
                        </div>
                      </div>
                    </a>
                  </SwiperSlide>
                );
              })}
            </Swiper>
          </div>
        )}
      </div>
    </section>
  );
};

export default Blog;