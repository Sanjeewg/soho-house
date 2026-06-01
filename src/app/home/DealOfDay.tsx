"use client";

import { useMemo, useState } from "react";
import { products } from "@/data/products";
import ProductCard from "../../components/common/ProductCard";
import Button from "../../components/common/Button";

const ITEMS_PER_SLIDE = 3;

export default function DealOfDay() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const productSlides = useMemo(() => {
    const slides = [];

    for (let i = 0; i < products.length; i += ITEMS_PER_SLIDE) {
      slides.push(products.slice(i, i + ITEMS_PER_SLIDE));
    }

    return slides;
  }, []);

  const totalSlides = productSlides.length;

  return (
    <section className="bg-soft-blue py-20">
      <div className="container-main">
        {/* Heading */}
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-primary">
            Limited Time Offers
          </p>

          <h2 className="font-heading text-3xl font-bold text-dark sm:text-4xl lg:text-5xl">
            Deal of <span className="text-primary">The Day</span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-muted">
            Save more on selected home appliances and kitchen essentials before
            today’s deals are gone.
          </p>
        </div>

        {/* Carousel */}
        <div className="relative">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{
                transform: `translateX(-${currentSlide * 100}%)`,
              }}
            >
              {productSlides.map((slide, slideIndex) => (
                <div key={slideIndex} className="w-full flex-shrink-0">
                  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {slide.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        showTimer
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom controls */}
        <div className="mt-8 grid items-center gap-5 md:grid-cols-3">
          <div />

          {/* Dots */}
          {totalSlides > 1 ? (
            <div className="flex justify-center gap-2">
              {productSlides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`h-2.5 rounded-full transition-all ${
                    currentSlide === index
                      ? "w-8 bg-primary"
                      : "w-2.5 bg-primary/30 hover:bg-primary/60"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          ) : (
            <div />
          )}

          {/* Bottom right button */}
          <div className="flex justify-center md:justify-end">
            <Button href="/deals" variant="primary">
              View All Deals
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}