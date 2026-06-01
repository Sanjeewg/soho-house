"use client";

import { useMemo, useState } from "react";
import type { ProductTab } from "@/data/products";
import { getProductsByTab } from "@/data/products";
import { ProductCard } from "@/components/common";

const tabs: {
  id: ProductTab;
  label: string;
  subLabel: string;
}[] = [
  {
    id: "new",
    label: "New Arrivals",
    subLabel: "Freshly added",
  },
  {
    id: "featured",
    label: "Featured Picks",
    subLabel: "Hand selected",
  },
  {
    id: "top-seller",
    label: "Best Sellers",
    subLabel: "Most loved",
  },
];

export default function TrendingProducts() {
  const [activeTab, setActiveTab] = useState<ProductTab>("new");

  const visibleProducts = useMemo(
    () => getProductsByTab(activeTab).slice(0, 8),
    [activeTab]
  );

  return (
    <section className="bg-white py-20">
      <div className="container-main">
        {/* Center Heading */}
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-primary">
            Shop What’s Popular
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-dark sm:text-4xl lg:text-5xl">
            Trending <span className="text-primary">Products</span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-muted sm:text-lg">
            Explore our latest kitchen and home essentials, carefully selected
            for quality, design, and everyday performance.
          </p>
        </div>

        {/* Premium Tabs */}
        <div className="mb-12 flex justify-center px-4">
          <div className="flex w-full flex-wrap items-center justify-center gap-2 rounded-full border border-black/10 bg-[#f8f5ef] p-1 shadow-sm sm:w-auto sm:gap-3 sm:p-2">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  aria-pressed={isActive}
                  className={`rounded-full px-3 py-2 text-left transition-all duration-300 sm:px-5 sm:py-3 md:px-6 ${
                    isActive
                      ? "bg-dark text-white shadow-md"
                      : "text-muted hover:bg-white hover:text-dark"
                  }`}
                >
                  <span className="block text-xs font-semibold sm:text-sm md:text-base">
                    {tab.label}
                  </span>
                  <span
                    className={`block text-xs ${
                      isActive ? "text-white/70" : "text-muted"
                    }`}
                  >
                    {tab.subLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid */}
        <div
          key={activeTab}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {visibleProducts.length === 0 && (
          <p className="py-12 text-center text-muted">
            No products in this category.
          </p>
        )}
      </div>
    </section>
  );
}