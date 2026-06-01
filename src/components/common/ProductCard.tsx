"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Eye,
  Heart,
  MessageCircle,
  ShoppingCart,
  Star,
} from "lucide-react";
import type { Product } from "@/data/products";

type ProductCardProps = {
  product: Product & {
    hoverImage?: string;
    discount?: string;
    badge?: string;
    stock?: string;
    stockStatus?: string;
    outOfStock?: boolean;
  };
  showTimer?: boolean;
};

export default function ProductCard({
  product,
  showTimer = false,
}: ProductCardProps) {
  const productUrl = `/products/${product.id}`;
  const badgeText = product.discount || product.badge;

  const isOutOfStock =
    product.outOfStock ||
    product.stock?.toLowerCase() === "out of stock" ||
    product.stockStatus?.toLowerCase() === "out of stock" ||
    product.badge?.toLowerCase() === "out of stock";

  const handleWhatsAppShare = () => {
    const fullUrl =
      typeof window !== "undefined"
        ? `${window.location.origin}${productUrl}`
        : productUrl;

    const message = encodeURIComponent(
      `Check this product: ${product.name} - ${fullUrl}`
    );

    window.open(`https://wa.me/?text=${message}`, "_blank");
  };

  return (
    <article className="group relative pt-24">
      {/* Floating product image */}
      <Link
        href={productUrl}
        className="absolute left-1/2 top-0 z-20 flex w-[86%] -translate-x-1/2 justify-center transition-all duration-500 group-hover:-translate-y-3 group-hover:scale-[1.04]"
      >
        <Image
          src={product.image}
          alt={product.name}
          width={420}
          height={320}
          className="h-auto max-h-[220px] w-auto object-contain drop-shadow-[0_30px_35px_rgba(20,16,12,0.22)]"
        />

        {product.hoverImage && (
          <Image
            src={product.hoverImage}
            alt={product.name}
            width={420}
            height={320}
            className="absolute h-auto max-h-[220px] w-auto object-contain opacity-0 drop-shadow-[0_30px_35px_rgba(20,16,12,0.22)] transition-all duration-500 group-hover:opacity-100"
          />
        )}
      </Link>

      {/* Main card */}
      <div className="relative overflow-hidden rounded-[2.4rem] border border-black/5 bg-[#f3f4f6] px-5 pb-5 pt-[135px] shadow-sm transition-all duration-500 hover:-translate-y-2 hover:bg-[#eeeeee] hover:shadow-[0_35px_80px_rgba(20,16,12,0.14)] sm:px-6 sm:pb-6">
        {/* Soft shadow under product image */}
        <div className="pointer-events-none absolute left-1/2 top-[195px] h-5 w-44 -translate-x-1/2 rounded-full bg-black/10 blur-xl" />

        {/* Top left badge */}
        <div className="absolute left-4 top-4 z-30 flex flex-col gap-2">
          {isOutOfStock ? (
            <span className="rounded-full bg-red-600 px-4 py-2 text-[11px] font-black uppercase tracking-[0.12em] text-white shadow-lg">
              Out of Stock
            </span>
          ) : badgeText ? (
            <span className="rounded-full bg-dark px-4 py-2 text-[11px] font-black uppercase tracking-[0.12em] text-white shadow-lg">
              {badgeText}
            </span>
          ) : null}
        </div>

        {/* Top right actions */}
        <div className="absolute right-4 top-4 z-30 flex flex-col gap-2">
          <button
            type="button"
            aria-label="Add to wishlist"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-dark shadow-lg ring-1 ring-black/5 transition-all duration-300 hover:bg-primary hover:text-white"
          >
            <Heart size={18} strokeWidth={1.8} />
          </button>

          <Link
            href={productUrl}
            aria-label="Quick view"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-dark shadow-lg ring-1 ring-black/5 transition-all duration-300 hover:bg-primary hover:text-white"
          >
            <Eye size={18} strokeWidth={1.8} />
          </Link>

          <button
            type="button"
            onClick={handleWhatsAppShare}
            aria-label="Share on WhatsApp"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-dark shadow-lg ring-1 ring-black/5 transition-all duration-300 hover:bg-green-600 hover:text-white"
          >
            <MessageCircle size={18} strokeWidth={1.8} />
          </button>
        </div>

        {/* Content */}
        <div className="relative z-10">
          <div className="mb-3">
            <p className="text-sm font-semibold text-muted">
              {product.category}
            </p>

            <Link href={productUrl}>
              <h3 className="mt-2 font-heading line-clamp-2 min-h-[58px] text-2xl font-bold leading-tight text-dark transition-colors duration-300 group-hover:text-primary">
                {product.name}
              </h3>
            </Link>
          </div>

          <StarRating reviews={product.reviews} />

          {/* Price */}
          <div className="mt-5">
            {product.oldPrice && (
              <p className="font-detail text-sm font-semibold text-muted line-through">
                {product.oldPrice}
              </p>
            )}

            <p className="font-price text-3xl font-black leading-none text-primary">
              {product.price}
            </p>

            {showTimer && <DealTimer />}

            {/* Add To Cart appears under price on hover only */}
            <div className="max-h-0 overflow-hidden opacity-0 transition-all duration-500 group-hover:mt-5 group-hover:max-h-24 group-hover:opacity-100">
              <button
                type="button"
                disabled={isOutOfStock}
                className={`flex w-full items-center justify-center gap-2 rounded-full px-5 py-4 text-sm font-black text-white shadow-xl shadow-black/10 transition-all duration-300 ${
                  isOutOfStock
                    ? "cursor-not-allowed bg-muted"
                    : "bg-dark hover:-translate-y-0.5 hover:bg-primary"
                }`}
              >
                <ShoppingCart size={18} />
                {isOutOfStock ? "Out of Stock" : "Add To Cart"}
              </button>
            </div>
          </div>
        </div>

        <div className="absolute inset-x-8 bottom-0 h-[3px] rounded-full bg-primary opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </div>
    </article>
  );
}

function StarRating({ reviews }: { reviews: number }) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex text-warning">
        {Array.from({ length: 5 }).map((_, index) => (
          <Star key={index} size={14} fill="currentColor" strokeWidth={1.7} />
        ))}
      </div>

      <span className="text-xs font-medium text-muted">
        ({reviews} Review)
      </span>
    </div>
  );
}

function DealTimer() {
  const timer = [
    { value: "02", label: "DAY" },
    { value: "12", label: "HRS" },
    { value: "45", label: "MIN" },
    { value: "20", label: "SEC" },
  ];

  return (
    <div className="mt-5 grid grid-cols-4 gap-2">
      {timer.map((item) => (
        <div
          key={item.label}
          className="rounded-2xl bg-white px-2 py-2 text-center ring-1 ring-black/5"
        >
          <p className="font-price text-base font-bold text-dark">
            {item.value}
          </p>

          <p className="text-[9px] font-bold tracking-[0.12em] text-muted">
            {item.label}
          </p>
        </div>
      ))}
    </div>
  );
}