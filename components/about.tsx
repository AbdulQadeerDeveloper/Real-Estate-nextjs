"use client";
import React from "react";
import Image from "next/image";
import { aboutData } from "../components/shared/aboutData";
import WhyChooseUs from "./aboutq";

export default function AboutPage() {
  const data = aboutData;

  return (
    <>
      {/* Hero Section */}
      <div className="relative pt-32 pb-20 h-[10rem] md:h-[20rem] w-full">
        <Image
          src={data.imageurl}
          alt="About Wakeel Law"
          fill
          className="object-cover"
          priority
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-black opacity-60 z-10"></div>

        {/* Hero Content */}
        <div className="relative z-20 max-w-5xl mx-auto text-white flex flex-col justify-center h-full px-6 md:px-12 text-left">
          <h1 className="text-4xl md:text-5xl font-bold leading-snug">
            About Wakeel Law Firm
          </h1>
          <p className="mt-4 text-lg md:text-xl max-w-2xl">
            Trusted legal experts providing justice, fairness, and professional
            representation for clients across national and international law.
          </p>
        </div>
      </div>

      {/* About Content Section */}
      <WhyChooseUs />
    </>
  );
}
