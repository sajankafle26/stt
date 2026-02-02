"use client";
import React, { useEffect, useRef, useState } from "react";
import { Testimonial } from "@/types/Testimonial";
import { apiService } from "@/services/apiService";

// Swiper
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation, A11y } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

// ✅ Fallback testimonials if API returns empty
const DEFAULT_TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Aarav Shrestha",
    course: "MERN Stack",
    quote:
      "Hands-on labs and mentor code reviews helped me bridge theory to production. Landed a junior dev role within a month.",
    placement: "Junior Developer @Local Startup",
    image: "https://i.pravatar.cc/150?u=aarav",
    // @ts-ignore
    rating: 5,
  },
  {
    id: "t2",
    name: "Prerana Karki",
    course: "UI/UX Design",
    quote:
      "From wireframes to dev-ready handoffs, the process was industry-aligned. My portfolio finally clicked for recruiters.",
    placement: "Product Designer (Internship) @Design Studio",
    image: "https://i.pravatar.cc/150?u=prerana",
    // @ts-ignore
    rating: 5,
  },
  {
    id: "t3",
    name: "Suman Rai",
    course: "Digital Marketing",
    quote:
      "Live campaigns and analytics reviews were the best part. I now run performance ads for three clients.",
    placement: "Performance Marketer @Freelance",
    image: "https://i.pravatar.cc/150?u=suman",
    // @ts-ignore
    rating: 4.5,
  },
  {
    id: "t4",
    name: "Nisha Adhikari",
    course: "Robotics & IoT",
    quote:
      "Hardware + firmware + dashboards in one track. The lab access made it truly practical.",
    placement: "Embedded Intern @Electronics Co.",
    image: "https://i.pravatar.cc/150?u=nisha",
    // @ts-ignore
    rating: 5,
  },
  {
    id: "t5",
    name: "Bibek Thapa",
    course: "Web Design",
    quote:
      "Tight feedback loops and real client briefs. I started freelancing with confidence.",
    placement: "Frontend Freelancer",
    image: "https://i.pravatar.cc/150?u=bibek",
    // @ts-ignore
    rating: 4.5,
  },
  {
    id: "t6",
    name: "Saraswati Maharjan",
    course: "Data Science",
    quote:
      "Projects were grounded in real datasets. Interview prep support was a big plus.",
    placement: "Data Analyst Trainee @Finance Firm",
    image: "https://i.pravatar.cc/150?u=saraswati",
    // @ts-ignore
    rating: 5,
  },
];

const Testimonials = () => {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // Swiper nav refs (custom buttons)
  const prevRef = useRef<HTMLButtonElement | null>(null);
  const nextRef = useRef<HTMLButtonElement | null>(null);

  // ---------------- Background spotlight (throttled with rAF) ----------------
  const sectionRef = useRef<HTMLElement | null>(null);
  const rafRef = useRef<number | null>(null);

  const handleSectionMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const mx = (((e.clientX - rect.left) / rect.width) * 100).toFixed(2) + "%";
    const my = (((e.clientY - rect.top) / rect.height) * 100).toFixed(2) + "%";

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      el.style.setProperty("--mx", mx);
      el.style.setProperty("--my", my);
    });
  };

  useEffect(() => {
    // Cleanup rAF on unmount
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);
  // --------------------------------------------------------------------------

  useEffect(() => {
    const fetchTestimonials = async () => {
      setLoading(true);
      setError(false);
      try {
        const data = await apiService.getTestimonials();
        setTestimonials(
          ((data && data.length > 0 ? data : DEFAULT_TESTIMONIALS) as Testimonial[])
        );
      } catch (e) {
        console.error("Testimonial Fetch Error:", e);
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchTestimonials();
  }, []);

  const renderStars = (rating = 5) => {
    const stars = [];
    const full = Math.floor(rating);
    const half = rating % 1 !== 0;
    for (let i = 1; i <= 5; i++) {
      if (i <= full) {
        stars.push(<i key={i} className="fa-solid fa-star text-xs text-yellow-500" />);
      } else if (i === full + 1 && half) {
        stars.push(
          <i key={i} className="fa-solid fa-star-half-stroke text-xs text-yellow-500" />
        );
      } else {
        stars.push(<i key={i} className="fa-regular fa-star text-xs text-slate-500" />);
      }
    }
    return stars;
  };

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      onMouseMove={handleSectionMouseMove}
      className="py-24 bg-slate-900 px-6 relative overflow-hidden"
      // Spotlight driven by CSS variables --mx/--my with safe defaults
      style={{
        // Base subtle spot highlight over the dark bg; adjust size/alpha to taste
        backgroundImage:
          "radial-gradient(260px 260px at var(--mx, 50%) var(--my, 50%), rgba(59,130,246,0.16), rgba(59,130,246,0.06) 42%, rgba(0,0,0,0) 68%)",
        backgroundBlendMode: "screen",
      }}
    >
      {/* Soft brand glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-[1400px] mx-auto relative z-10">
        {/* Header */}
        <div className="text-center space-y-4 mb-20">
          <div className="inline-block bg-blue-500/10 text-blue-400 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] border border-blue-500/20">
            Success Stories
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-white leading-tight">
            What Our <span className="text-[#00548B]">Students</span> Say
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto font-medium">
            Discover how Sangalo Tech has helped students across Nepal bridge the gap
            between education and employment.
          </p>
        </div>

        {/* Loading */}
        {loading ? (
          <div className="grid md:grid-cols-3 gap-10">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="p-10 rounded-[3rem] bg-white/5 border border-white/5 animate-pulse space-y-8"
              >
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((j) => (
                    <div key={j} className="w-4 h-4 bg-slate-700 rounded-full" />
                  ))}
                </div>
                <div className="space-y-3">
                  <div className="h-4 bg-slate-700 rounded w-full" />
                  <div className="h-4 bg-slate-700 rounded w-5/6" />
                  <div className="h-4 bg-slate-700 rounded w-4/6" />
                </div>
                <div className="flex items-center gap-4 pt-6">
                  <div className="w-14 h-14 bg-slate-700 rounded-2xl" />
                  <div className="space-y-2 flex-1">
                    <div className="h-4 bg-slate-700 rounded w-1/2" />
                    <div className="h-3 bg-slate-700 rounded w-1/3" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="text-center py-16 bg-white/5 rounded-[3rem] border border-white/10">
            <i className="fa-solid fa-cloud-bolt text-4xl text-slate-500 mb-4 block" />
            <p className="text-slate-400 font-medium">
              We couldn't load the success stories right now.
            </p>
            <button
              onClick={() => window.location.reload()}
              className="mt-4 text-blue-400 font-bold hover:underline"
            >
              Retry Connection
            </button>
          </div>
        ) : testimonials.length === 0 ? (
          <div className="text-center py-20 bg-white/5 rounded-[3rem] border border-dashed border-white/10">
            <i className="fa-solid fa-comments text-4xl text-slate-700 mb-4 block" />
            <p className="text-slate-500 font-medium italic">
              New student reviews are being moderated.
              <br />
              Check back soon to see our latest graduate feedback!
            </p>
          </div>
        ) : (
          <div className="relative">
            {/* Custom nav buttons */}
            <div className="absolute -top-14 right-0 flex items-center gap-2 z-20">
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
            </div>

            <Swiper
              modules={[Autoplay, Pagination, Navigation, A11y]}
              autoplay={{ delay: 4000, disableOnInteraction: false, pauseOnMouseEnter: true }}
              loop
              speed={700}
              spaceBetween={24}
              slidesPerView={1}
              breakpoints={{
                768: { slidesPerView: 2, spaceBetween: 24 },
                1024: { slidesPerView: 3, spaceBetween: 24 },
              }}
              pagination={{ clickable: true }}
              navigation={{
                prevEl: prevRef.current,
                nextEl: nextRef.current,
              }}
              onBeforeInit={(swiper) => {
                // @ts-ignore
                swiper.params.navigation.prevEl = prevRef.current;
                // @ts-ignore
                swiper.params.navigation.nextEl = nextRef.current;
              }}
              className="!pb-12"
            >
              {testimonials.map((testimonial) => {
                const displayImg =
                  (testimonial as any).imageUrl ||
                  (testimonial as any).image ||
                  `https://i.pravatar.cc/150?u=${testimonial.name}`;
                // @ts-ignore
                const rating = Number((testimonial as any).rating ?? 5);

                return (
                  <SwiperSlide key={testimonial.id || (testimonial as any)._id}>
                    <div
                      className="glass-card p-10 rounded-[3rem] border border-white/5 hover:border-blue-500/30 transition-all duration-500 group relative flex flex-col h-full bg-white/5 backdrop-blur-xl shadow-2xl"
                      // Optional: per-card subtle spotlight tied to section --mx/--my
                      style={{
                        backgroundImage:
                          "radial-gradient(180px 180px at var(--mx, 50%) var(--my, 50%), rgba(59,130,246,0.10), rgba(59,130,246,0.04) 45%, rgba(0,0,0,0) 70%)",
                        backgroundBlendMode: "screen",
                      }}
                    >
                      <div className="absolute top-8 right-10 text-6xl text-blue-500/10 group-hover:text-blue-500/20 transition-colors">
                        <i className="fa-solid fa-quote-right" />
                      </div>

                      <div className="flex-grow space-y-6">
                        <div className="flex items-center gap-2 text-yellow-500">
                          {renderStars(rating)}
                        </div>
                        <p className="text-slate-300 text-lg leading-relaxed italic">
                          “{testimonial.quote}”
                        </p>
                      </div>

                      <div className="mt-10 pt-8 border-t border-white/5 flex items-center gap-5">
                        <img
                          src={displayImg}
                          alt={testimonial.name}
                          className="w-16 h-16 rounded-2xl object-cover border-2 border-white/10 group-hover:scale-110 transition-transform"
                        />
                        <div>
                          <h4 className="font-black text-white text-lg leading-tight">
                            {testimonial.name}
                          </h4>
                          <p className="text-blue-400 text-[10px] font-black uppercase tracking-widest mb-1">
                            {testimonial.course}
                          </p>
                          {testimonial.placement && (
                            <div className="flex items-center gap-1.5 text-slate-500 text-[10px] font-bold">
                              <i className="fa-solid fa-briefcase" /> {testimonial.placement}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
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

export default Testimonials;
