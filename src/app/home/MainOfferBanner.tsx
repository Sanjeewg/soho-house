"use client";

import { useState, useEffect } from "react";
import Button from "../../components/common/Button";

interface Banner {
  id: number;
  category: string;
  title: string;
  subtitle: string;
  originalPrice: string;
  salePrice: string;
  discount: string;
  image: string;
  href: string;
}

const banners: Banner[] = [
  {
    id: 1,
    category: "Kitchen Collection 2026",
    title: "Digital Air Fryer Family Combo",
    subtitle: "Premium kitchen appliance",
    originalPrice: "$320.00",
    salePrice: "$288.00",
    discount: "-35%",
    image: "/images/hero/main-offer.png",
    href: "/shop",
  },
  {
    id: 2,
    category: "Smart Living 2026",
    title: "Smart Rice Cooker Pro",
    subtitle: "Advanced cooking technology",
    originalPrice: "$159.00",
    salePrice: "$120.00",
    discount: "-25%",
    image: "/images/hero/main-offer.png",
    href: "/shop",
  },
  {
    id: 3,
    category: "Chef Collection 2026",
    title: "High Speed Kitchen Blender",
    subtitle: "Professional grade blender",
    originalPrice: "$129.00",
    salePrice: "$99.50",
    discount: "-23%",
    image: "/images/hero/main-offer.png",
    href: "/shop",
  },
];

export default function MainOfferBanner() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoplay, setIsAutoplay] = useState(true);

  useEffect(() => {
    if (!isAutoplay) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % banners.length);
    }, 5000); // Auto-slide every 5 seconds

    return () => clearInterval(timer);
  }, [isAutoplay]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setIsAutoplay(false);
    setTimeout(() => setIsAutoplay(true), 5000);
  };

  const currentBanner = banners[currentIndex];

  return (
    <section className="bg-white py-20">
      <div className="container-main">
        <div
          className="relative overflow-hidden rounded-md bg-primary p-10 text-white md:p-16 transition-all duration-700"
          onMouseEnter={() => setIsAutoplay(false)}
          onMouseLeave={() => setIsAutoplay(true)}
        >
          {/* Animated content */}
          <div className="relative z-10 max-w-xl">
            <p className="font-bold uppercase tracking-wider text-white/80 animate-fade-in">
              {currentBanner.category}
            </p>

            <h2 className="mt-4 text-4xl font-extrabold leading-tight md:text-6xl animate-fade-in">
              {currentBanner.title}
            </h2>

            <div className="mt-6 animate-fade-in">
              <p className="text-white/70 line-through">
                {currentBanner.originalPrice}
              </p>
              <p className="text-4xl font-bold">{currentBanner.salePrice}</p>
            </div>

            <Button href={currentBanner.href} variant="dark" className="mt-8">
              Shop Now
            </Button>
          </div>

          {/* Discount badge */}
          <div className="absolute right-10 top-10 flex h-28 w-28 items-center justify-center rounded-full bg-sale text-3xl font-bold">
            {currentBanner.discount}
          </div>

          {/* Product image */}
          <img
            src={currentBanner.image}
            alt={currentBanner.title}
            className="absolute bottom-0 right-0 hidden max-h-[420px] object-contain md:block transition-all duration-700"
          />

          <span className="absolute bottom-4 left-6 text-[180px] font-black text-white/5">
            SALE
          </span>
        </div>

        {/* Carousel indicators */}
        <div className="mt-8 flex justify-center gap-3">
          {banners.map((banner, index) => (
            <button
              key={banner.id}
              onClick={() => goToSlide(index)}
              className={`h-3 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? "w-8 bg-primary"
                  : "w-3 bg-gray-300 hover:bg-gray-400"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        :global(.animate-fade-in) {
          animation: fadeIn 0.5s ease-in;
        }
      `}</style>
    </section>
  );
}
