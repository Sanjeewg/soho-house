import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

const banners = [
  {
    title: "Smart Air Fryer",
    subtitle: "Sale 20% off all store",
    lineTwo: "Digital 6L Pro 2026",
    image: "/images/products/air-fryer.png",
    href: "/shop/air-fryers",
    bg: "bg-[#f4f1ea]",
    accent: "bg-[#c5a45b]",
    large: true,
  },
  {
    title: "High Speed",
    lineTwo: "Blender Pro",
    subtitle: "Sale 35% off",
    image: "/images/products/blender.png",
    href: "/shop/blenders",
    bg: "bg-[#d9ff3f]",
    accent: "bg-dark",
    large: false,
  },
];

export default function PromoBanners() {
  return (
    <section className="bg-white pb-20">
      <div className="container-main">
        <div className="grid gap-6 lg:grid-cols-3">
          {banners.map((banner, index) => (
            <Link
              key={banner.title}
              href={banner.href}
              className={`promo-reveal group relative min-h-[280px] overflow-hidden rounded-[2rem] ${banner.bg} p-8 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_30px_80px_rgba(15,23,42,0.16)] ${
                banner.large ? "lg:col-span-2" : "lg:col-span-1"
              }`}
              style={{ animationDelay: `${index * 160}ms` }}
            >
              {/* Shine animation */}
              <div className="absolute inset-y-0 -left-1/2 z-20 w-1/3 -skew-x-12 bg-white/45 opacity-0 transition-all duration-700 group-hover:left-[120%] group-hover:opacity-100" />

              {/* Soft circle */}
              <div className="absolute -bottom-20 -right-16 h-72 w-72 rounded-full bg-white/35 transition-all duration-700 group-hover:scale-125" />

              {/* Small badge */}
              <div className="relative z-30 mb-5 inline-flex items-center gap-2 rounded-full border border-white/50 bg-white/45 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-dark backdrop-blur-xl">
                <Sparkles size={14} />
                {banner.subtitle}
              </div>

              {/* Text */}
              <div className="relative z-30 max-w-[58%] md:max-w-[48%]">
                <h3 className="font-heading text-3xl font-bold leading-tight text-dark md:text-4xl">
                  {banner.title}
                  <br />
                  {banner.lineTwo}
                </h3>

                <div className="mt-8 inline-flex items-center gap-3 text-sm font-bold text-dark">
                  <span className="relative">
                    Shop now
                    <span className="absolute -bottom-1 left-0 h-px w-0 bg-dark transition-all duration-300 group-hover:w-full" />
                  </span>

                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-dark text-white transition-all duration-300 group-hover:translate-x-1 group-hover:bg-primary">
                    <ArrowRight size={18} />
                  </span>
                </div>
              </div>

              {/* Product image */}
              <img
                src={banner.image}
                alt={banner.title}
                className={`absolute z-20 object-contain transition-all duration-700 ease-out group-hover:-translate-y-3 group-hover:scale-110 ${
                  banner.large
                    ? "bottom-0 right-3 max-h-[270px] md:right-12 md:max-h-[330px]"
                    : "bottom-4 right-4 max-h-[220px]"
                }`}
              />

              {/* Bottom line */}
              <div
                className={`absolute bottom-0 left-8 h-1 w-20 rounded-full ${banner.accent} transition-all duration-500 group-hover:w-40`}
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}