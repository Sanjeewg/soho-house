"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Button from "../../components/common/Button";

const SLIDE_TIME = 5000;

type HeroSlide = {
  smallTitle: string;
  title: string;
  description: string;
  primaryButton: string;
  secondaryButton: string;
  image: string;
  mobileImage: string;
  align: "left" | "center" | "right";
};

const heroSlides: HeroSlide[] = [
  {
    smallTitle: "THE KITCHEN EDIT",
    title: "Modern Cooking",
    description:
      "Upgrade your home with smart kitchen appliances made for everyday cooking.",
    primaryButton: "Shop Appliances",
    secondaryButton: "Shop The Look",
    image: "/images/hero/kitchen-banner-1.jpg",
    mobileImage: "/images/hero/kitchen-banner-1.jpg",
    align: "right",
  },
  {
    smallTitle: "HOME COMFORT COLLECTION",
    title: "Made for Your Home",
    description:
      "Clean, simple and reliable appliances for a better everyday lifestyle.",
    primaryButton: "Shop Collection",
    secondaryButton: "View Products",
    image: "/images/hero/kitchen-banner-2.jpg",
    mobileImage: "/images/hero/mobile-kitchen-banner-2.jpg",
    align: "center",
  },
  {
    smallTitle: "NEW ARRIVALS 2026",
    title: "Smart Kitchen Deals",
    description:
      "Fresh deals on air fryers, blenders, rice cookers and coffee machines.",
    primaryButton: "Shop Deals",
    secondaryButton: "Explore More",
    image: "/images/hero/kitchen-banner-3.jpg",
    mobileImage: "/images/hero/mobile-kitchen-banner-3.jpg",
    align: "left",
  },
];

export default function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) =>
        prev === heroSlides.length - 1 ? 0 : prev + 1
      );
    }, SLIDE_TIME);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative left-1/2 w-screen -translate-x-1/2 overflow-hidden bg-white">
      <div className="relative h-[calc(100svh-90px)] min-h-[900px] w-screen overflow-hidden md:h-[960px] md:min-h-0">
        {heroSlides.map((slide, index) => {
          const isActive = activeSlide === index;

          return (
            <div
              key={slide.title}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                isActive ? "opacity-100" : "pointer-events-none opacity-0" 
              }`}
            >
              {/* Mobile image */}
              <Image
                src={slide.mobileImage}
                alt={slide.title}
                fill
                priority={index === 0}
                sizes="100vw"
                className="object-cover md:hidden"
              />

              {/* Desktop image */}
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                priority={index === 0}
                sizes="100vw"
                className="hidden object-cover md:block "
              />

              {/* Light shade */}
              <div className="absolute inset-0 bg-black/[0.08]" />

              {/* Content */}
              <div
                className={`relative z-10 flex h-full px-4 
                items-end pt-20 pb-32
                md:items-center md:px-16 md:pt-0 md:pb-0 xl:px-24 ${
                  slide.align === "right"
                    ? "justify-center md:justify-end"
                    : slide.align === "left"
                    ? "justify-center md:justify-start"
                    : "justify-center"
                }`}
              >
                <div className="mt-4 w-full max-w-[560px] rounded-2xl bg-white/40 px-5 py-8 text-center shadow-[0_18px_55px_rgba(15,23,42,0.10)] backdrop-blur-sm md:mt-0 md:px-10 md:py-10">
                  <p className="font-detail mb-4 text-xs font-bold uppercase tracking-[0.32em] text-dark md:text-sm">
                    {slide.smallTitle}
                  </p>

                  <h1 className="font-heading text-3xl font-semibold leading-[1.08] tracking-tight text-dark sm:text-4xl md:text-6xl">
                    {slide.title}
                  </h1>

                  <p className="font-detail mx-auto mt-5 max-w-md text-sm leading-7 text-slate-700 sm:text-base md:text-lg">
                    {slide.description}
                  </p>

                  <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                    <Button
                      href="/shop"
                      variant="dark"
                      className="min-w-[190px] rounded-2xl px-8"
                    >
                      {slide.primaryButton}
                    </Button>

                    <Button
                      href="/products"
                      variant="dark"
                      className="min-w-[190px] rounded-2xl px-8 "
                    >
                      {slide.secondaryButton}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* Dots */}
        <div className="absolute bottom-28 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3 md:bottom-8">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setActiveSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              className={`h-2.5 rounded-full transition-all ${
                activeSlide === index
                  ? "w-8 bg-white"
                  : "w-2.5 bg-white/40 hover:bg-white/70"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}