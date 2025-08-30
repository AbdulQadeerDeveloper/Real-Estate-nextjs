"use client";
import Image from "next/image";
import lawyer1 from "@/public/assets/imgi_1_news1.jpg.webp";
import lawyer2 from "@/public/assets/imgi_1_news1.jpg.webp";

export default function LawyerSection() {
  const cards = [
    {
      id: 1,
      category: "Tax | Information",
      title: "Our lawyers offer clients a range of integrated global",
      desc: "Bring to the table win-win survival strategies to ensure proactive domination. At the end of the day, going forward.",
      img: lawyer1,
    },
    {
      id: 2,
      category: "Tax | Information",
      title: "Our lawyers offer clients a range of integrated global",
      desc: "Bring to the table win-win survival strategies to ensure proactive domination. At the end of the day, going forward.",
      img: lawyer2,
    },
  ];

  return (
    <section className="py-16 px-6 md:px-16 bg-white">
      {/* Section Title */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h2 className="relative inline-block text-[#03da03] text-[42px] font-semibold mb-6 after:content-[''] after:absolute after:left-0 after:bottom-[-5px] after:h-[2.5px] after:w-3/4 after:bg-[#e6b241] after:rounded-[10px] after:transition-all after:duration-300 hover:after:w-full">
          Recent News
        </h2>

        <p className="text-[#6B5A5A] text-[16px] leading-[30px] font-light">
          Bring to the table win-win survival strategies to ensure proactive
          domination. At the end of the day, going forward, a new.
        </p>
      </div>

      {/* Cards */}
      <div className="grid md:grid-cols-2 gap-12">
        {cards.map((card) => (
          <div key={card.id} className="relative w-full">
            {/* Image with custom radius */}
            <div className="w-full h-64 relative">
              <Image
                src={card.img}
                alt={card.title}
                fill
                className="object-cover rounded-t-[80px]"
              />
            </div>

            {/* Caption Box */}
            <div className="relative bg-white w-[80%] p-8 mt-[-100px] ml-auto shadow-md">
              <span className="block text-[#B40000] text-[16px] font-medium mb-4">
                {card.category}
              </span>
              <h3 className="text-xl font-semibold mb-3 leading-snug text-[#2D0000]">
                <a href="#" className="hover:text-[#B40000] transition">
                  {card.title}
                </a>
              </h3>
              <p className="text-[#6B5A5A] text-[16px] leading-[28px] font-light mb-4">
                {card.desc}
              </p>
              <a
                href="#"
                className="text-[#2D0000] font-medium text-[16px] relative inline-block hover:text-[#B40000] 
             before:content-[''] before:absolute before:left-0 before:bottom-[-8px] 
             before:w-full before:h-[2px] before:bg-[#B40000]"
              >
                Read More
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
