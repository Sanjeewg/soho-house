"use client";

import { useRef, useState } from "react";
import type { PointerEvent } from "react";
import { products } from "@/data/products";
import { ProductCard } from "@/components/common";

export default function NewArrivals() {
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const startX = useRef(0);
  const scrollLeft = useRef(0);

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (!carouselRef.current) return;

    setIsDragging(true);
    startX.current = e.pageX - carouselRef.current.offsetLeft;
    scrollLeft.current = carouselRef.current.scrollLeft;

    carouselRef.current.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !carouselRef.current) return;

    e.preventDefault();

    const x = e.pageX - carouselRef.current.offsetLeft;
    const walk = (x - startX.current) * 1.4;

    carouselRef.current.scrollLeft = scrollLeft.current - walk;
  };

  const stopDragging = () => {
    setIsDragging(false);
  };

  return (
    <section className="bg-white py-20">
      <div className="container-main">
        {/* Center title */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="font-detail text-sm font-bold uppercase tracking-[0.35em] text-primary">
            Fresh Picks
          </p>

          <h2 className="font-heading mt-3 text-3xl font-bold tracking-tight text-dark md:text-5xl">
            New <span className="text-primary">Arrivals</span>
          </h2>

          <p className="font-detail mx-auto mt-4 max-w-xl text-sm leading-7 text-muted md:text-base">
            Explore the latest kitchen and home appliances selected for modern
            living, everyday comfort and smarter routines.
          </p>
        </div>

        {/* Carousel */}
        <div
          ref={carouselRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={stopDragging}
          onPointerLeave={stopDragging}
          className={`no-scrollbar flex snap-x snap-mandatory select-none gap-6 overflow-x-auto scroll-smooth pb-4 ${
            isDragging ? "cursor-grabbing" : "cursor-grab"
          }`}
        >
          {products.map((product) => (
            <div
              key={product.id}
              className="
                shrink-0 snap-start
                basis-full
                sm:basis-[calc((100%_-_24px)/2)]
                lg:basis-[calc((100%_-_72px)/4)]
              "
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}