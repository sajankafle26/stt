"use client";
import React, { useEffect, useState } from "react";
import { Partner } from "@/types";
// Swiper
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, A11y } from "swiper/modules";
import "swiper/css";

// Optional: If you already had apiService, keep it:
import { apiService } from "@/services/apiService";

// Local fallback (used if API returns nothing)
const FALLBACK_PARTNERS: Partner[] = [
  // Replace with your own brand assets if you want
  { id: "p1", name: "Partner One", logoUrl: "https://sangalotech.com/wp-content/uploads/2025/02/1.png" },
  { id: "p2", name: "Partner Two", logoUrl: "https://sangalotech.com/wp-content/uploads/2025/02/2.png" },
  { id: "p3", name: "Partner Three", logoUrl: "https://sangalotech.com/wp-content/uploads/2025/02/3.png" },
  { id: "p4", name: "Partner Four", logoUrl: "https://sangalotech.com/wp-content/uploads/2025/02/4.png" },
  { id: "p5", name: "Partner Five", logoUrl: "https://sangalotech.com/wp-content/uploads/2025/02/5.png" },
  { id: "p6", name: "Partner Six", logoUrl: "https://sangalotech.com/wp-content/uploads/2025/02/6.png" },
  { id: "p7", name: "Partner Seven", logoUrl: "https://sangalotech.com/wp-content/uploads/2025/02/7.png" },
  { id: "p8", name: "Partner Eight", logoUrl: "https://sangalotech.com/wp-content/uploads/2025/02/8.png" },
];

const TrustedBy = () => {
  const [partners, setPartners] = useState<Partner[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPartners = async () => {
      try {
        // If you implement the API route below, you can do:
        // const res = await fetch("/api/partners", { cache: "no-store" });
        // const data = await res.json();

        // Or keep your existing service:
        const data = await apiService.getPartners();
        setPartners((data && data.length > 0 ? data : FALLBACK_PARTNERS) as Partner[]);
      } catch (err) {
        console.error("Partners Fetch Error:", err);
        setPartners(FALLBACK_PARTNERS);
      } finally {
        setLoading(false);
      }
    };
    fetchPartners();
  }, []);

  if (loading || partners.length === 0) return null;

  return (
    <section className="py-16 bg-white overflow-hidden border-t">
      <div className="max-w-[1200px] mx-auto px-4 mb-10 text-center">
        <h3 className="text-2xl font-bold text-gray-800">Trusted By Industry Leaders</h3>
        <p className="text-gray-500 italic text-sm">
          Empowering organizations across the nation with tech innovation.
        </p>
      </div>

      <div className="relative">
        {/* Fading Edges */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-40 bg-gradient-to-l from-white to-transparent z-10" />

        <Swiper
          modules={[Autoplay, A11y]}
          loop
          speed={5000}               // smooth continuous feel
          autoplay={{ delay: 0, disableOnInteraction: false }}
          slidesPerView={2}
          spaceBetween={32}
          breakpoints={{
            640: { slidesPerView: 3, spaceBetween: 40 },
            1024: { slidesPerView: 5, spaceBetween: 56 },
          }}
          className="!px-10"
        >
          {/* We render twice to emulate an infinite marquee feel */}
          {[...partners, ...partners].map((partner, i) => (
            <SwiperSlide key={`${partner.id}-${i}`} className="!w-auto">
              <img
                src={partner.logoUrl}
                alt={partner.name}
                title={partner.name}
                className="h-14 w-auto grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition duration-500 cursor-pointer object-contain"
                loading="lazy"
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default TrustedBy;