import Image from "next/image";

export default function TestimonialSection() {
  return (
    <section className="w-full bg-[#0b0b0e] text-white py-20 px-4">
      <div className="max-w-6xl mx-auto border-t border-b opacity-70 border-white/10 relative grid grid-cols-1 md:grid-cols-[auto_1fr_auto] gap-6 items-center">
        
        {/* Left icons */}
        <div className="flex flex-row md:flex-col items-center justify-center gap-4 md:gap-0">
          {["logos/1.png", "logos/2.png", "logos/3.png"].map((src, i) => (
            <div
              key={i}
              className={`w-24 h-24 md:w-[142.33px] md:h-[141.83px] flex items-center justify-center border ${
                i === 0
                  ? "opacity-100 border-white/30"
                  : "opacity-70 border-white/20"
              }`}
            >
              <Image src={src} alt={`icon-${i}`} width={28} height={28} />
            </div>
          ))}
        </div>

        {/* Center text */}
        <div className="text-center max-w-2xl mx-auto">
          <blockquote className="text-lg sm:text-xl md:text-[22px] lg:text-[26px] text-white font-medium leading-snug mb-8">
            "Scout is an indispensable tool for our Engineering, DS and Sales
            teams to engage with our customers. We rely on Scout daily, making
            it an integral part of our operations."
          </blockquote>

          <div className="flex flex-col items-center">
            <div className="w-12 h-12 rounded-full border-2 border-green-500 overflow-hidden mb-3">
              <img
                src="/logos/person.png"
                alt="Vijaye Raji"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="text-[15px] text-white font-medium">Vijaye Raji</div>
            <div className="text-sm text-white">CEO of Statsig</div>
          </div>
        </div>

        {/* Right icons */}
        <div className="flex flex-row md:flex-col items-center justify-center gap-4 md:gap-0">
          {["logos/4.png", "logos/5.png", "logos/5.png"].map((src, i) => (
            <div
              key={i}
              className={`w-24 h-24 md:w-[142.33px] md:h-[141.83px] flex items-center justify-center border opacity-40 border-white/10`}
            >
              <Image src={src} alt={`icon-${i}`} width={28} height={28} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
