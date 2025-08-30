"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Mousewheel } from "swiper/modules";
import "swiper/css";
import "swiper/css/autoplay";
import "swiper/css/navigation";

import logo1 from "@/public/assets/lawyer1-Photoroom.png";
import logo2 from "@/public/assets/lawyer2-Photoroom.png";
import logo3 from "@/public/assets/lawyer3-Photoroom.png";
import logo5 from "@/public/assets/lawyer5-Photoroom.png";

// Correct logo array
const logos = [logo1, logo2, logo3, logo5];

export default function LogoSlider() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    // Fallback static logos (no Swiper on server-side)
    return (
      <section className="w-full py-10 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex justify-center space-x-8 flex-wrap">
            {logos.map((logo, i) => (
              <div key={i} className="flex items-center justify-center">
                <Image
                  src={logo}
                  alt={`Logo ${i + 1}`}
                  width={120}
                  height={120}
                  className="object-contain hover:scale-110 transition-transform duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="w-full py-10 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <Swiper
          modules={[Autoplay, Navigation, Mousewheel]}
          slidesPerView={3}
          spaceBetween={30}
          speed={800}
          grabCursor={true}
          simulateTouch={true}
          draggable={true}
          mousewheel={{
            forceToAxis: true,
            sensitivity: 0.5,
          }}
          autoplay={{
            delay: 2000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          loop={true}
          breakpoints={{
            320: { slidesPerView: 2 },
            640: { slidesPerView: 3 },
            768: { slidesPerView: 4 },
            1024: { slidesPerView: 4 },
          }}
          className="py-4"
        >
          {logos.map((logo, i) => (
            <SwiperSlide key={i}>
              <div className="flex items-center justify-center p-4">
                <div className="relative w-32 h-32 transition-all duration-300 hover:scale-110">
                  <Image
                    src={logo}
                    alt={`Logo ${i + 1}`}
                    fill
                    className="object-contain"
                    sizes="(max-width: 768px) 100px, 128px"
                  />
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
