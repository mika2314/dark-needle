export default function BrandCarousel() {
  const brands = [
    "NIKE", "ADIDAS", "PUMA", "VANS", "CONVERSE", "JORDAN", "SUPREME", "STUSSY", "OFF-WHITE"
  ];

  return (
    <div className="py-12 border-y border-white/10 overflow-hidden bg-black/50">
      <div className="flex animate-marquee whitespace-nowrap">
        {[...brands, ...brands].map((brand, i) => (
          <span 
            key={i} 
            className="text-4xl md:text-6xl font-display text-white/20 mx-12 hover:text-white/80 transition-colors cursor-default"
          >
            {brand}
          </span>
        ))}
      </div>
    </div>
  );
}
