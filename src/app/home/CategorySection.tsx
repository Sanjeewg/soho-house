"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import type { PointerEvent, MouseEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { categories } from "@/data/products";

function makeSlug(name: string) {
  return name
    .toLowerCase()
    .replaceAll("&", "and")
    .replaceAll(" ", "-");
}

export default function CategorySection() {
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const startX = useRef(0);
  const scrollLeft = useRef(0);
  const hasMoved = useRef(false);

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (!carouselRef.current) return;

    setIsDragging(true);
    hasMoved.current = false;

    startX.current = e.pageX - carouselRef.current.offsetLeft;
    scrollLeft.current = carouselRef.current.scrollLeft;

    carouselRef.current.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !carouselRef.current) return;

    e.preventDefault();

    const x = e.pageX - carouselRef.current.offsetLeft;
    const walk = (x - startX.current) * 1.35;

    if (Math.abs(walk) > 6) {
      hasMoved.current = true;
    }

    carouselRef.current.scrollLeft = scrollLeft.current - walk;
  };

  const stopDragging = () => {
    setIsDragging(false);

    setTimeout(() => {
      hasMoved.current = false;
    }, 80);
  };

  const stopLinkClickWhileDragging = (e: MouseEvent<HTMLAnchorElement>) => {
    if (hasMoved.current) {
      e.preventDefault();
    }
  };

  return (
    <section className="overflow-hidden bg-white py-16 md:py-24">
      <div className="w-full px-4 md:px-8">
        <div className="mx-auto mb-12 max-w-3xl text-center md:mb-16">
          <p className="font-detail text-xs font-bold uppercase tracking-[0.4em] text-primary md:text-sm">
            Browse Collections
          </p>

          <h2 className="font-heading mt-3 text-4xl font-bold tracking-tight text-dark md:text-6xl">
            Shop by <span className="text-primary">Category</span>
          </h2>

          <p className="font-detail mx-auto mt-4 max-w-2xl text-sm leading-7 text-muted md:text-base">
            Explore kitchen and home appliance collections designed for modern
            living, everyday comfort and smarter home routines.
          </p>
        </div>

        <div
          ref={carouselRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={stopDragging}
          onPointerLeave={stopDragging}
          className={`no-scrollbar flex snap-x snap-mandatory select-none gap-5 overflow-x-auto scroll-smooth pb-8 ${
            isDragging ? "cursor-grabbing" : "cursor-grab"
          }`}
        >
          {categories.map((item, index) => {
            const slug = item.slug ?? makeSlug(item.name);

            return (
              <Link
                key={item.name}
                href={`/category/${slug}`}
                onClick={stopLinkClickWhileDragging}
                style={{
                  animationDelay: `${index * 90}ms`,
                }}
                className="
                  category-card-pop group relative shrink-0 snap-start pt-20
                  basis-[calc((100%_-_20px)/2)]
                  sm:basis-[calc((100%_-_40px)/3)]
                  lg:basis-[calc((100%_-_80px)/5)]
                "
              >
                {/* Floating image */}
                <div className="pointer-events-none absolute left-1/2 top-0 z-20 flex w-[86%] -translate-x-1/2 justify-center transition-all duration-700 group-hover:-translate-y-3 group-hover:scale-[1.06]">
                  <img
                    src={item.image}
                    alt={item.name}
                    draggable={false}
                    className="h-auto max-h-[170px] w-auto -translate-y-2 scale-[1.04] object-contain drop-shadow-[0_28px_34px_rgba(20,16,12,0.20)] transition-all duration-700 group-hover:-translate-y-3 group-hover:scale-[0.86] md:max-h-[210px] md:translate-y-0 md:scale-100"
                  />
                </div>

                {/* Main card */}
                <div className="relative overflow-hidden rounded-[2.3rem] border border-black/5 bg-white px-4 pb-5 pt-[115px] shadow-sm transition-all duration-500 hover:-translate-y-2
                 hover:shadow-[0_35px_85px_rgba(0,16,12,0.14)] md:px-5 md:pt-[145px]">
                 {/* SOHO / HOUSE effect - visible on mobile, hover on desktop */}
<div className="pointer-events-none absolute left-1/2 top-14 z-0 w-[190px] -translate-x-1/2 opacity-100 transition-all duration-700 md:top-16 md:w-[270px] md:opacity-0 md:group-hover:opacity-100">
  <span className="block font-heading text-[2.6rem] font-black uppercase leading-none tracking-[0.18em] text-dark/30 md:text-[3.7rem] md:text-dark/20">
    SOHO
  </span>

  <span className="ml-14 block font-heading text-[2.35rem] font-black uppercase leading-none tracking-[0.16em] text-primary/40 md:ml-24 md:text-[3.3rem]">
    HOUSE
  </span>
</div>

                  {/* soft image shadow only */}
                  <div className="pointer-events-none absolute left-1/2 top-[165px] h-5 w-36 -translate-x-1/2 rounded-full bg-black/10 blur-xl md:top-[215px] md:w-44" />

                  {/* top right arrow */}
                  <div className="absolute right-4 top-4 z-30 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-white text-dark opacity-100 shadow-lg ring-1 ring-black/5 transition-all duration-500 group-hover:translate-y-0 group-hover:bg-primary group-hover:text-white md:opacity-0 md:group-hover:opacity-100">
                    <ArrowUpRight size={18} />
                  </div>

                  {/* Content */}
                  <div className="relative z-20">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted">
                      {item.count} Product
                    </p>

                    <h3 className="font-heading mt-2 line-clamp-2 min-h-[56px] text-xl font-bold leading-tight text-dark transition-colors duration-300 group-hover:text-primary md:text-2xl">
                      {item.name}
                    </h3>

                    <div className="mt-5 h-[2px] w-10 rounded-full bg-primary transition-all duration-500 group-hover:w-20" />
                  </div>

                  <div className="absolute inset-x-8 bottom-0 h-[3px] rounded-full bg-primary opacity-100 transition-opacity duration-300 md:opacity-0 md:group-hover:opacity-100" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}