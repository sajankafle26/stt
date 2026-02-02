"use client";
import React, { useState, useEffect } from "react";
import { FaCalendarCheck, FaClock, FaArrowRightLong } from "react-icons/fa6";
import { apiService } from "@/services/apiService";
import { UpcomingBatch } from "@/types";

// Swiper
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, A11y, Keyboard } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const InteractiveBatchCard: React.FC<{ batch: UpcomingBatch; getSeatPercentage: (l: number) => number; }> = ({ batch, getSeatPercentage }) => {
  const cardRef = React.useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState(
    "perspective(1000px) rotateX(0deg) rotateY(0deg)"
  );
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;
    setTransform(
      `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02,1.02,1.02)`
    );
    setGlowPos({ x: (x / rect.width) * 100, y: (y / rect.height) * 100 });
  };

  const handleMouseLeave = () => {
    setTransform(
      "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)"
    );
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform }}
      className="group bg-white rounded-[3rem] p-10 border border-slate-100 transition-all duration-300 relative flex flex-col shadow-xl shadow-slate-200/40 hover:shadow-2xl hover:shadow-[#00548B]/10 overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity pointer-events-none duration-500"
        style={{
          background: `radial-gradient(circle at ${glowPos.x}% ${glowPos.y}%, #00548B, transparent 60%)`,
        }}
      />
      <div className="mb-5 relative z-10">
        <div className="flex items-center gap-2 mb-4">
          <span className="bg-green-50 text-green-600 px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-[0.1em] border border-green-100">
            {batch.status}
          </span>
        </div>
        <h3 className="text-2xl font-black text-slate-900 group-hover:text-[#00548B] transition-colors leading-tight">
          {batch.courseTitle}
        </h3>
      </div>

      <div className="grid grid-cols-2 gap-1 mb-2 pt-6 border-t border-slate-50 relative z-10">
        <div className="space-y-1">
          <span className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] block">
            Date Launch
          </span>
          <div className="flex items-center gap-2 font-bold text-slate-700">
            <FaCalendarCheck className="text-[#00548B] text-sm" />
            <span className="text-sm">{batch.startDate}</span>
          </div>
        </div>
        <div className="space-y-1">
          <span className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] block">
            Schedule
          </span>
          <div className="flex items-center gap-2 font-bold text-slate-700">
            <FaClock className="text-[#00548B] text-sm" />
            <span className="text-sm">{batch.time.split("-")[0]}</span>
          </div>
        </div>
      </div>

      <div className="mt-1 relative z-10">
        <a
          href={`https://wa.me/9851228383`}
          className="group/btn relative flex items-center justify-center gap-3 w-full bg-slate-900 text-white py-5 rounded-[1.8rem] font-black text-xs tracking-[0.2em] uppercase overflow-hidden hover:bg-[#00548B] transition-all duration-500 active:scale-95"
        >
          <span className="relative z-10 flex items-center gap-3">
            Confirm Enrollment
            <FaArrowRightLong className="transition-transform duration-500 group-hover/btn:translate-x-2" />
          </span>
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-500" />
        </a>
      </div>
    </div>
  );
};

const UpcomingBatches = () => {
  const [batches, setBatches] = useState<UpcomingBatch[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const init = async () => {
      try {
        const batchData = await apiService.getBatches();
        setBatches(batchData || []);
      } finally {
        setLoading(false);
      }
    };
    init();
  }, []);

  const getSeatPercentage = (left: number) => {
    const total = 20;
    return ((total - left) / total) * 100;
  };

  return (
    <section
      id="upcoming-batches"
      className="py-20 px-4 bg-slate-50 relative overflow-hidden min-h-screen"
    >
      <div className="absolute top-0 right-0 w-[420px] h-[420px] bg-[#00548B]/5 blur-[120px] rounded-full pointer-events-none -translate-y-1/2" />

      <div className="max-w-[1200px] mx-auto relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-blue-100/50 text-[#00548B] px-3 py-1.5 rounded-full border border-blue-200/50">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
              </span>
              <span className="text-[10px] font-black uppercase tracking-widest">
                Real-Time Batch Availability
              </span>
            </div>

            <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
              Upcoming{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00548B] to-blue-500">
                Live Lab
              </span>{" "}
              Batches
            </h2>
          </div>
        </div>

        {/* === MOBILE: Swiper === */}
        <div className="md:hidden">
          {loading ? (
            <Swiper
              modules={[A11y, Pagination]}
              slidesPerView={1}
              spaceBetween={16}
              pagination={{ clickable: true }}
              className="!pb-10"
            >
              {[1, 2, 3].map((i) => (
                <SwiperSlide key={`skeleton-${i}`}>
                  <div className="h-[420px] bg-white rounded-2xl animate-pulse" />
                </SwiperSlide>
              ))}
            </Swiper>
          ) : (
            <Swiper
              modules={[Autoplay, Pagination, A11y, Keyboard]}
              slidesPerView={1}
              spaceBetween={16}
              autoplay={{ delay: 3500, disableOnInteraction: false, pauseOnMouseEnter: true }}
              keyboard={{ enabled: true }}
              pagination={{ clickable: true }}
              loop={batches.length > 1}
              className="!pb-10"
            >
              {batches.map((batch) => (
                <SwiperSlide key={batch.id}>
                  <InteractiveBatchCard
                    batch={batch}
                    getSeatPercentage={getSeatPercentage}
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          )}
        </div>

        {/* === DESKTOP/TABLET: Grid === */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading
            ? [1, 2, 3].map((i) => (
                <div key={`grid-skel-${i}`} className="h-[420px] bg-white rounded-2xl animate-pulse" />
              ))
            : batches.map((batch) => (
                <InteractiveBatchCard
                  key={batch.id}
                  batch={batch}
                  getSeatPercentage={getSeatPercentage}
                />
              ))}
        </div>
      </div>
    </section>
  );
};

export default UpcomingBatches;