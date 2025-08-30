"use client";
import Image from "next/image";
import leftimage from "@/public/assets/imgi_1_about1.jpg.webp";
import signation from "@/public/assets/imgi_1_signature.png.webp";
import ChooseUs from "./ChooseUs";
import BrandLogo from "./logo";
import ClientSays from "./ClientSays";
import TaxInformation from "./TaxInformation";

export default function WhyChooseUs() {
  return (
    <>
      <section className="max-w-[1100px] mx-auto py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
          {/* Left Side Image */}
          <div className="relative w-full h-[500px]">
            <Image
              src={leftimage}
              alt="About Wakeel Law"
              fill
              className="object-cover rounded-tl-[100px] rounded-br-[100px] shadow-lg"
              priority
            />

            {/* Experience Badge */}
            <div className="absolute bottom-[-18px] right-[-35px] w-[194px] h-[171px] bg-[#ca9d3e] text-white text-center p-[18px] shadow-lg flex flex-col items-center justify-center">
              <h2 className="text-5xl font-bold leading-none">15</h2>
              <p className="text-sm uppercase tracking-wide">
                Years of <br /> Experience
              </p>
            </div>
          </div>

          {/* Right Side Text */}
          <div className="flex flex-col justify-between h-full">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#2D0000] mb-6 leading-snug">
                Legal Expertise You Can Trust – Top Lawyers Making the
                Difference
              </h2>
              <p className="text-lg text-[#6B5A5A] mb-6 italic">
                Our professional leadership team is truly committed to producing
                the best results for our clients successfully.
              </p>
              <p className="text-[#6B5A5A] mb-6 leading-relaxed">
                At Wakeel Law Firm, we believe every client deserves justice and
                fair representation. With years of expertise in national and
                international law, we provide reliable legal guidance to
                individuals, businesses, and organizations.
              </p>
            </div>

            {/* Signature / CEO */}
            <div>
              <p className="text-[#2D0000] font-semibold">
                Reuben Sandwich -{" "}
                <span className="text-gray-500">CEO of Wakeel Law</span>
              </p>
              <div className="mt-2 w-40">
                <Image
                  src={signation}
                  alt="Signature"
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      <ChooseUs />
      <BrandLogo />
      <ClientSays />
      <TaxInformation />
    </>
  );
}
