"use client";
import React, { useState, useEffect, useRef } from "react";

// Types & data
import { VideoCourse } from "@/types";
import { apiService } from "@/services/apiService";
import { VIDEO_COURSES } from "@/constants";

// Swiper
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation, A11y, Keyboard } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const VideoMarketplace = () => {
  const [videoCourses, setVideoCourses] = useState<VideoCourse[]>([]);
  const [previewVideo, setPreviewVideo] = useState<VideoCourse | null>(null);
  const [loading, setLoading] = useState(true);

  // (Optional) custom nav buttons if you prefer brand-styled arrows
  // const prevRef = useRef<HTMLButtonElement | null>(null);
  // const nextRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      try {
        const data = await apiService.getVideoCourses();
        setVideoCourses(data.length > 0 ? data : VIDEO_COURSES);
      } catch (e) {
        setVideoCourses(VIDEO_COURSES);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating || 5);
    const hasHalfStar = (rating || 5) % 1 !== 0;

    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(<i key={i} className="fa-solid fa-star text-yellow-400 text-[10px]"></i>);
      } else if (i === fullStars + 1 && hasHalfStar) {
        stars.push(
          <i key={i} className="fa-solid fa-star-half-stroke text-yellow-400 text-[10px]"></i>
        );
      } else {
        stars.push(<i key={i} className="fa-regular fa-star text-slate-600 text-[10px]"></i>);
      }
    }
    return stars;
  };

  return (
    <section id="videos" className="py-24 bg-[#0a1118] px-6 relative overflow-hidden">
      {/* ===== Background Layers ===== */}
      {/* Corner brand glow */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#00548B]/10 blur-[120px] rounded-full pointer-events-none" />

      {/* Subtle grid lines */}
      <div className="absolute inset-0 pointer-events-none -z-0 opacity-[0.18]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.15)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.15)_1px,transparent_1px)] bg-[size:28px_28px]" />
      </div>

      {/* Soft vignette */}
      <div
        className="pointer-events-none absolute inset-0 -z-0"
        style={{
          background: "radial-gradient(800px 400px at 50% -20%, rgba(0,0,0,0.35), transparent 60%)",
        }}
      />

      {/* ===== Content ===== */}
      <div className="max-w-[1400px] mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
          <div className="space-y-4">
            <div className="inline-block bg-indigo-500/10 text-indigo-400 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] border border-indigo-500/20">
              On-Demand Mastery
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-[1.1]">
              Premium <span className="text-[#00548B]">Video</span> Masterclasses
            </h2>
            <p className="text-slate-400 max-w-2xl font-medium">
              Can't join live sessions? Learn at your own pace with our industry-led video courses.
              High-quality production, lifetime access, and digital certificates included.
            </p>
          </div>
          <a
            href="#"
            className="hidden md:flex items-center gap-3 text-indigo-400 font-black hover:text-white transition-colors uppercase text-xs tracking-widest pb-4"
          >
            View All Series <i className="fa-solid fa-arrow-right"></i>
          </a>
        </div>

        {/* ===== Swiper ===== */}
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
            className="!pb-12"
          >
            {[1, 2, 3].map((i) => (
              <SwiperSlide key={`skeleton-${i}`}>
                <div className="h-96 bg-slate-900/40 rounded-[2.5rem] animate-pulse"></div>
              </SwiperSlide>
            ))}
          </Swiper>
        ) : videoCourses.length === 0 ? (
          <div className="text-center py-16 rounded-[2rem] border border-slate-800 bg-slate-900/30 text-slate-300">
            No video courses available at the moment. Please check back later.
          </div>
        ) : (
          <div className="relative">
            {/* Optional custom nav buttons */}
            {/* <div className="absolute -top-14 right-0 flex items-center gap-2 z-20">
              <button
                ref={prevRef}
                aria-label="Previous"
                className="h-10 w-10 rounded-xl bg-white/10 border border-white/20 text-white hover:bg-white/20 transition flex items-center justify-center"
              >
                <i className="fa-solid fa-chevron-left text-sm" />
              </button>
              <button
                ref={nextRef}
                aria-label="Next"
                className="h-10 w-10 rounded-xl bg-white/10 border border-white/20 text-white hover:bg-white/20 transition flex items-center justify-center"
              >
                <i className="fa-solid fa-chevron-right text-sm" />
              </button>
            </div> */}

            <Swiper
              modules={[Autoplay, Pagination, Navigation, A11y, Keyboard]}
              autoplay={{ delay: 3800, disableOnInteraction: false, pauseOnMouseEnter: true }}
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
              // To use the custom buttons above, uncomment this and the refs:
              // navigation={{ prevEl: prevRef.current, nextEl: nextRef.current }}
              // onBeforeInit={(swiper) => {
              //   // @ts-ignore
              //   swiper.params.navigation.prevEl = prevRef.current;
              //   // @ts-ignore
              //   swiper.params.navigation.nextEl = nextRef.current;
              // }}
              className="!pb-12"
            >
              {videoCourses.map((course) => (
                <SwiperSlide key={course.id}>
                  <div className="bg-slate-900/40 border border-slate-800 rounded-[2.5rem] overflow-hidden group hover:border-indigo-500/30 transition-all duration-500 hover:-translate-y-2 flex flex-col h-full">
                    <div
                      className="relative aspect-video overflow-hidden cursor-pointer"
                      onClick={() => setPreviewVideo(course)}
                    >
                      <img
                        src={course.thumbnail}
                        alt={course.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30 group-hover:scale-110 transition-transform">
                          <i className="fa-solid fa-play text-white text-2xl ml-1"></i>
                        </div>
                      </div>
                      <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center pointer-events-none">
                        <span className="bg-indigo-600 text-white text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-widest">
                          {course.category}
                        </span>
                        <div className="flex items-center gap-1.5 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-white text-[10px] font-bold">
                          <div className="flex gap-0.5 mr-1">{renderStars(course.rating)}</div>
                          <span>{course.rating || 5}</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-8 flex-grow flex flex-col">
                      <div className="flex items-center gap-3 mb-4 text-[10px] font-black uppercase tracking-widest text-slate-500">
                        <span>{course.lessons} Lessons</span>
                        <span className="w-1 h-1 bg-slate-700 rounded-full"></span>
                        <span>{course.totalHours} Hours</span>
                        <span className="w-1 h-1 bg-slate-700 rounded-full"></span>
                        <div className="flex gap-0.5">{renderStars(course.rating)}</div>
                      </div>

                      <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-indigo-400 transition-colors leading-tight">
                        {course.title}
                      </h3>
                      <p className="text-sm text-slate-400 font-medium mb-6">By {course.instructor}</p>

                      <div className="mt-auto pt-6 border-t border-slate-800 space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="space-y-1">
                            {course.originalPrice > 0 && (
                              <span className="block text-[10px] font-black text-slate-500 uppercase line-through opacity-50">
                                Rs. {course.originalPrice}
                              </span>
                            )}
                            <span className="text-2xl font-black text-indigo-400 tracking-tighter">
                              Rs. {course.price}
                            </span>
                          </div>
                          <a
                            href={`https://wa.me/9851228383?text=I%20want%20to%20buy%20the%20${encodeURIComponent(
                              course.title
                            )}%20video%20course.`}
                            target="_blank"
                            className="bg-slate-800 text-white hover:bg-indigo-600 px-6 py-3 rounded-xl font-bold transition-all flex items-center gap-2 shadow-lg active:scale-95"
                          >
                            Buy Access
                          </a>
                        </div>
                        <div className="flex items-center gap-2 opacity-40 grayscale group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500">
                          <span className="text-[8px] font-black uppercase tracking-widest text-slate-500">
                            Accepted:
                          </span>
                          <div className="flex gap-2 text[10px] font-black">
                            <span className="text-[#60bb46]">eSewa</span>
                            <span className="text-[#5c2d91]">Khalti</span>
                            <span className="text-[#e31e24]">fonepay</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        )}
      </div>

      {/* ===== Preview Modal ===== */}
      {previewVideo && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-950/90 backdrop-blur-xl animate-in fade-in duration-300">
          <div className="bg-slate-900 w-full max-w-4xl rounded-[3rem] overflow-hidden shadow-4xl border border-slate-800 relative">
            <button
              onClick={() => setPreviewVideo(null)}
              className="absolute top-6 right-6 w-12 h-12 bg-white/10 hover:bg-white/20 text-white rounded-full flex items-center justify-center z-50 transition-colors"
              aria-label="Close preview"
            >
              <i className="fa-solid fa-xmark text-xl"></i>
            </button>

            <div className="aspect-video w-full bg-black">
              <video src={previewVideo.previewUrl} className="w-full h-full" controls autoPlay />
            </div>

            <div className="p-10 space-y-6">
              <div className="space-y-2">
                <div className="flex items-center gap-3 mb-1">
                  <h3 className="text-3xl font-black text-white">
                    {previewVideo.title} (Preview)
                  </h3>
                  <div className="flex gap-0.5 items-center bg-white/5 px-3 py-1 rounded-full">
                    {renderStars(previewVideo.rating)}
                    <span className="text-white text-xs font-bold ml-2">
                      {previewVideo.rating || 5}
                    </span>
                  </div>
                </div>
                <p className="text-slate-400 leading-relaxed max-w-2xl font-medium text-sm">
                  Watch this sample lesson to experience our teaching methodology. Full access includes
                  project files, source code, and lifetime updates.
                </p>
              </div>

              <div className="flex flex-col md:flex-row items-center gap-8 pt-4 border-t border-slate-800">
                <a
                  href={`https://wa.me/9851228383?text=I%20want%20to%20buy%20the%20${encodeURIComponent(
                    previewVideo.title
                  )}%20video%20course.`}
                  className="w-full md:w-auto bg-indigo-600 text-white px-10 py-4 rounded-2xl font-black hover:bg-indigo-500 transition shadow-xl shadow-indigo-500/20 active:scale-95 flex items-center justify-center gap-3"
                >
                  <i className="fa-solid fa-lock-open"></i> Unlock Full Access
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default VideoMarketplace;