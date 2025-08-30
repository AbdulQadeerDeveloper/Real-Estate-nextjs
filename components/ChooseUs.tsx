export default function ChooseUs() {
  return (
    <section className="w-full py-20 bg-[#f8f4f4]">
      <div className="max-w-[750px] mx-auto px-6 text-center">
        <h2 className="relative inline-block text-[#03da03] text-[42px] font-semibold mb-6 after:content-[''] after:absolute after:left-0 after:bottom-[-5px] after:h-[2.5px] after:w-3/4 after:bg-[#e6b241] after:rounded-[10px] after:transition-all after:duration-300 hover:after:w-full">
          Why Choose Us?
        </h2>
        <p className="text-[#2D0000] text-xl font-normal mb-4">
          At{" "}
          <span className="font-semibold text-gray-900">Wakeel Law Firm</span>,
          we provide trusted legal guidance with integrity and expertise. Our
          commitment is simple — to protect your rights.
        </p>
        <p className="text-[#6B5A5A] text-lg font-light leading-relaxed mb-10">
          With years of proven expertise in civil, criminal, corporate, and
          international law, we bring clarity to complex cases and provide
          practical solutions that truly protect your interests.
        </p>

        <a
          href="#"
          className="relative inline-block px-10 py-5 text-white bg-[#ca9d3e] font-medium overflow-hidden group rounded-md"
        >
          <span className="relative z-10">Learn More</span>
          <span className="absolute inset-0 bg-[#FF6F00] scale-x-0 origin-left transition-transform duration-500 ease-in-out group-hover:scale-x-100"></span>
        </a>
      </div>
    </section>
  );
}
