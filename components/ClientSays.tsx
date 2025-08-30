"use client";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import banner from "@/public/assets/imgi_1_section_bg1.jpg.webp";
import photo from "@/public/assets/imgi_5_h4.png";

const testimonials = [
  {
    text: "Our professional leadership team is truly committed to producing the best results for our clients very successfully.",
    name: "Reuben Sandwich",
    role: "CEO of Colorlib",
    image: photo,
  },
  {
    text: "They handled my case with great care and dedication. Highly recommended!",
    name: "Sophia Loren",
    role: "Entrepreneur",
    image: photo,
  },
  {
    text: "Professional, trustworthy, and efficient legal solutions every single time.",
    name: "Michael Jordan",
    role: "Business Owner",
    image: photo,
  },
];

export default function ClientSays() {
  return (
    <section className="relative w-full bg-white">
      {/* Background Image */}
      <div className="relative w-full h-[500px]">
        <Image
          src={banner}
          alt="Lawyer Background"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      {/* Content Overlay */}
      <div className="absolute top-0 left-0 w-full h-full flex items-center justify-end px-6 lg:px-16">
        <div className="max-w-xl text-white">
          <Swiper
            modules={[Autoplay]}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            loop
          >
            {testimonials.map((t, i) => (
              <SwiperSlide key={i}>
                <h2 className="text-3xl font-bold text-[#03da03] mb-6 flex items-center">
                  <span className="w-10 h-[2px]  bg-[#ca9d3e] mr-3"></span>
                  What Client Says
                </h2>
                <p className="text-lg md:text-xl leading-relaxed mb-6">
                  {t.text}
                </p>
                <div className="flex items-center space-x-4">
                  <Image
                    src={t.image}
                    alt={t.name}
                    width={50}
                    height={50}
                    className="rounded-full"
                  />
                  <div>
                    <p className="font-semibold">{t.name}</p>
                    <p className="text-sm text-gray-300">{t.role}</p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
