"use client";

import Image from "next/image";
import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
  RotateCcw,
  CreditCard,
  Check,
} from "lucide-react";
import ProductCard from "@/components/common/ProductCard";
import { products } from "@/data/products";

const productImages = [
  "/images/products/air-fryer.png",
  "/images/products/blender.png",
  "/images/products/rice-cooker.png",
  "/images/products/coffee-machine.png",
];

const colors = [
  { name: "Matte Black", value: "bg-neutral-950" },
  { name: "Warm Silver", value: "bg-zinc-300" },
  { name: "Soft White", value: "bg-white border border-border" },
];

const capacities = ["4L", "6L", "8L"];

const features = [
  "Rapid air circulation for crispy cooking",
  "Digital touch control with timer",
  "Non-stick removable basket",
  "Energy-saving everyday kitchen use",
];

const services = [
  {
    icon: Truck,
    title: "Fast Delivery",
    text: "Estimated delivery in 3–7 business days.",
  },
  {
    icon: ShieldCheck,
    title: "Warranty Support",
    text: "1-year product warranty included.",
  },
  {
    icon: RotateCcw,
    title: "Easy Returns",
    text: "30-day return option for eligible products.",
  },
  {
    icon: CreditCard,
    title: "Secure Payment",
    text: "Safe checkout with multiple payment methods.",
  },
];

export default function ProductDetailPage() {
  const [activeImage, setActiveImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(colors[0].name);
  const [selectedCapacity, setSelectedCapacity] = useState(capacities[1]);
  const [quantity, setQuantity] = useState(1);

  const handlePrevImage = () => {
    setActiveImage((prev) =>
      prev === 0 ? productImages.length - 1 : prev - 1
    );
  };

  const handleNextImage = () => {
    setActiveImage((prev) =>
      prev === productImages.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <main className="bg-white">
      {/* Product section */}
      <section className="container-main grid gap-10 py-10 lg:grid-cols-[1.1fr_0.9fr] lg:py-16">
        {/* Sticky image side */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="relative overflow-hidden rounded-[2rem] bg-soft-gray p-6 md:p-10">
            {/* Discount badge */}
            <div className="absolute left-6 top-6 z-20 rounded-b-2xl bg-primary px-4 py-3 text-center text-sm font-bold text-white shadow-lg">
              $30
              <br />
              OFF
            </div>

            {/* Main image */}
            <div className="relative flex h-[420px] items-center justify-center md:h-[620px]">
              <Image
                src={productImages[activeImage]}
                alt="SOHO House product"
                width={720}
                height={720}
                priority
                className="max-h-full w-auto object-contain transition-all duration-500"
              />
            </div>

            {/* Arrows */}
            <button
              type="button"
              onClick={handlePrevImage}
              className="absolute left-5 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-dark shadow-lg backdrop-blur transition hover:bg-dark hover:text-white"
              aria-label="Previous image"
            >
              <ChevronLeft size={22} />
            </button>

            <button
              type="button"
              onClick={handleNextImage}
              className="absolute right-5 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-dark shadow-lg backdrop-blur transition hover:bg-dark hover:text-white"
              aria-label="Next image"
            >
              <ChevronRight size={22} />
            </button>

            {/* Thumbnails */}
            <div className="mt-6 flex justify-center gap-3 overflow-x-auto">
              {productImages.map((image, index) => (
                <button
                  key={image}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  className={`flex h-20 w-20 shrink-0 items-center justify-center rounded-xl border bg-white p-2 transition ${
                    activeImage === index
                      ? "border-primary ring-2 ring-primary/20"
                      : "border-border hover:border-primary"
                  }`}
                >
                  <Image
                    src={image}
                    alt={`Product thumbnail ${index + 1}`}
                    width={80}
                    height={80}
                    className="h-full w-full object-contain"
                  />
                </button>
              ))}
            </div>
          </div>

          <p className="mt-5 text-sm text-muted">
            In stock — estimated delivery in 3–7 business days.
          </p>
        </div>

        {/* Scrollable details side */}
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-primary">
            New Arrival
          </p>

          <h1 className="mt-4 font-heading text-4xl font-bold leading-tight text-dark md:text-5xl">
            SOHO Smart Air Fryer Digital 6L Pro
          </h1>

          <div className="mt-4 flex items-center gap-3">
            <div className="flex text-warning">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star key={index} size={18} fill="currentColor" />
              ))}
            </div>
            <span className="text-sm text-muted">138 reviews</span>
          </div>

          <div className="mt-6 flex items-end gap-3">
            <p className="text-4xl font-bold text-dark">$229.99</p>
            <span className="mb-1 rounded bg-primary px-3 py-1 text-xs font-bold text-white">
              Save $30.00
            </span>
          </div>

          <p className="mt-5 max-w-xl leading-7 text-muted">
            A modern kitchen essential made for fast, clean and easy cooking.
            Designed for daily meals, crispy snacks and healthier frying with
            less oil.
          </p>

          {/* Coupon */}
          <div className="mt-7 grid overflow-hidden rounded-2xl border border-primary/20 bg-soft-blue md:grid-cols-[150px_1fr]">
            <div className="bg-primary p-5 text-white">
              <p className="text-sm font-semibold">Save</p>
              <p className="text-3xl font-bold">$30</p>
            </div>

            <div className="p-5">
              <p className="font-bold text-dark">
                Auto-applied discount at checkout.
              </p>
              <p className="mt-1 text-sm text-muted">
                Limited-time home appliance offer.
              </p>
            </div>
          </div>

          {/* Choose color */}
          <div className="mt-8">
            <h3 className="text-lg font-bold text-dark">Choose Colour</h3>

            <div className="mt-4 flex flex-wrap gap-3">
              {colors.map((color) => (
                <button
                  key={color.name}
                  type="button"
                  onClick={() => setSelectedColor(color.name)}
                  className={`flex items-center gap-3 rounded-full border px-4 py-3 text-sm font-semibold transition ${
                    selectedColor === color.name
                      ? "border-primary bg-soft-blue text-primary"
                      : "border-border bg-white text-dark hover:border-primary"
                  }`}
                >
                  <span className={`h-5 w-5 rounded-full ${color.value}`} />
                  {color.name}
                </button>
              ))}
            </div>
          </div>

          {/* Capacity */}
          <div className="mt-8">
            <h3 className="text-lg font-bold text-dark">Choose Capacity</h3>

            <div className="mt-4 grid grid-cols-3 gap-3">
              {capacities.map((capacity) => (
                <button
                  key={capacity}
                  type="button"
                  onClick={() => setSelectedCapacity(capacity)}
                  className={`rounded-xl border px-5 py-4 text-sm font-bold transition ${
                    selectedCapacity === capacity
                      ? "border-primary bg-soft-blue text-primary"
                      : "border-border bg-white text-dark hover:border-primary"
                  }`}
                >
                  {capacity}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div className="mt-8">
            <h3 className="text-lg font-bold text-dark">Quantity</h3>

            <div className="mt-4 flex w-fit items-center overflow-hidden rounded-xl border border-border">
              <button
                type="button"
                onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                className="flex h-12 w-12 items-center justify-center transition hover:bg-soft-gray"
              >
                <Minus size={16} />
              </button>

              <span className="flex h-12 w-14 items-center justify-center font-bold">
                {quantity}
              </span>

              <button
                type="button"
                onClick={() => setQuantity((prev) => prev + 1)}
                className="flex h-12 w-12 items-center justify-center transition hover:bg-soft-gray"
              >
                <Plus size={16} />
              </button>
            </div>
          </div>

          {/* Buttons */}
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              className="flex items-center justify-center gap-2 rounded-xl border border-primary bg-white px-6 py-4 font-bold text-primary transition hover:bg-primary hover:text-white"
            >
              <ShoppingBag size={20} />
              Add to Cart
            </button>

            <button
              type="button"
              className="rounded-xl bg-primary px-6 py-4 font-bold text-white transition hover:bg-dark"
            >
              Buy Now
            </button>
          </div>

          <button
            type="button"
            className="mt-4 flex items-center gap-2 text-sm font-bold text-muted transition hover:text-primary"
          >
            <Heart size={18} />
            Add to Wishlist
          </button>

          {/* Key features */}
          <div className="mt-10 border-t border-border pt-8">
            <h3 className="text-xl font-bold text-dark">Key Features</h3>

            <ul className="mt-5 space-y-3">
              {features.map((feature) => (
                <li key={feature} className="flex gap-3 text-sm text-muted">
                  <Check size={18} className="mt-0.5 shrink-0 text-primary" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="mt-10">
            <h3 className="text-xl font-bold text-dark">Services and Benefits</h3>

            <div className="mt-5 divide-y divide-border rounded-2xl border border-border">
              {services.map((service) => {
                const Icon = service.icon;

                return (
                  <div
                    key={service.title}
                    className="flex gap-4 p-5 transition hover:bg-soft-gray"
                  >
                    <Icon size={22} className="shrink-0 text-primary" />

                    <div>
                      <p className="font-bold text-dark">{service.title}</p>
                      <p className="mt-1 text-sm text-muted">{service.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Normal section, not sticky */}
      <section className="bg-soft-gray py-20">
        <div className="container-main">
          <div className="mb-10 flex items-end justify-between gap-6">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.3em] text-primary">
                Recommended
              </p>

              <h2 className="font-heading mt-3 text-4xl font-bold text-dark">
                You May Also Like
              </h2>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Bottom sticky purchase bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-white/95 px-4 py-4 shadow-[0_-10px_40px_rgba(15,23,42,0.12)] backdrop-blur-xl">
        <div className="container-main flex flex-col items-center justify-between gap-4 md:flex-row">
          <div className="flex items-center gap-3">
            <p className="text-2xl font-bold text-dark">$229.99</p>
            <span className="rounded bg-primary px-3 py-1 text-xs font-bold text-white">
              Save $30.00
            </span>
          </div>

          <div className="grid w-full gap-3 sm:grid-cols-2 md:w-auto">
            <button className="rounded-xl border border-primary px-10 py-3 font-bold text-primary transition hover:bg-primary hover:text-white">
              Add to Cart
            </button>

            <button className="rounded-xl bg-primary px-10 py-3 font-bold text-white transition hover:bg-dark">
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}