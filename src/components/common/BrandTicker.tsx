import {
  Bolt,
  CircleDot,
  Cloud,
  Gem,
  Orbit,
  Sparkles,
  Waves,
} from "lucide-react";

const brands = [
  { name: "Pro Line", icon: Bolt },
  { name: "Amsterdam", icon: CircleDot },
  { name: "Luminous", icon: Orbit },
  { name: "Springfield", icon: Waves },
  { name: "Orbitc", icon: Gem },
  { name: "Cloud", icon: Cloud },
  { name: "Nova", icon: Sparkles },
];

export default function BrandTicker() {
  return (
    <section className="bg-white py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-4">
        {/* Small badge */}
        <div className="mb-8 flex justify-center">
          <div className=" bg-white px-5 py-2 text-center shadow-sm">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.25em] text-dark md:text-sm">
              Trusted Appliance Brands
            </p>
          </div>
        </div>

        {/* Ticker */}
        <div className="relative overflow-hidden">
          {/* Left fade */}
          <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-14 bg-gradient-to-r from-white to-transparent md:w-28" />

          {/* Right fade */}
          <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-14 bg-gradient-to-l from-white to-transparent md:w-28" />

          <div className="flex w-max animate-brand-ticker items-center gap-10 md:gap-16">
            {[...brands, ...brands, ...brands, ...brands].map(
              (brand, index) => {
                const Icon = brand.icon;

                return (
                  <div
                    key={`${brand.name}-${index}`}
                    className="flex shrink-0 items-center gap-2 text-slate-500"
                  >
                    <Icon size={22} strokeWidth={1.8} />

                    <span className="whitespace-nowrap text-base font-bold md:text-lg">
                      {brand.name}
                    </span>
                  </div>
                );
              }
            )}
          </div>
        </div>
      </div>
    </section>
  );
}