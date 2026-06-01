"use client";

import { useMemo, useState } from "react";
import {
  ChevronDown,
  Grid3X3,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { products } from "@/data/products";
import ProductCard from "@/components/common/ProductCard";

const priceRanges = [
  { label: "All Prices", min: 0, max: Infinity },
  { label: "Under $100", min: 0, max: 100 },
  { label: "$100 - $250", min: 100, max: 250 },
  { label: "$250 - $500", min: 250, max: 500 },
  { label: "Above $500", min: 500, max: Infinity },
];

const sortOptions = [
  { label: "Newest", value: "newest" },
  { label: "Price Low to High", value: "price-low" },
  { label: "Price High to Low", value: "price-high" },
  { label: "Most Reviewed", value: "reviews" },
];

function getPriceNumber(price: string) {
  return Number(price.replace(/[^0-9.]/g, "")) || 0;
}

export default function ProductFilterPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedPrice, setSelectedPrice] = useState(priceRanges[0]);
  const [sortBy, setSortBy] = useState("newest");
  const [filterOpen, setFilterOpen] = useState(false);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(products.map((item) => item.category)));
    return ["All", ...unique];
  }, []);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (search.trim()) {
      const query = search.toLowerCase();

      result = result.filter(
        (product) =>
          product.name.toLowerCase().includes(query) ||
          product.category.toLowerCase().includes(query)
      );
    }

    if (selectedCategory !== "All") {
      result = result.filter((product) => product.category === selectedCategory);
    }

    result = result.filter((product) => {
      const price = getPriceNumber(product.price);
      return price >= selectedPrice.min && price <= selectedPrice.max;
    });

    if (sortBy === "price-low") {
      result.sort((a, b) => getPriceNumber(a.price) - getPriceNumber(b.price));
    }

    if (sortBy === "price-high") {
      result.sort((a, b) => getPriceNumber(b.price) - getPriceNumber(a.price));
    }

    if (sortBy === "reviews") {
      result.sort((a, b) => b.reviews - a.reviews);
    }

    return result;
  }, [search, selectedCategory, selectedPrice, sortBy]);

  const clearFilters = () => {
    setSearch("");
    setSelectedCategory("All");
    setSelectedPrice(priceRanges[0]);
    setSortBy("newest");
  };

  return (
    <main className="bg-white">
   
  {/* Header */}
<section className="relative overflow-hidden bg-soft-gray px-4 pt-28 pb-14 text-center md:pt-32 md:pb-16">
  <div className="absolute left-1/2 top-6 h-56 w-56 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />

  <div className="relative z-10 mx-auto max-w-3xl">
    <p className="text-[11px] font-bold uppercase tracking-[0.35em] text-primary">
      SOHO House Collection
    </p>

    <h1 className="font-heading mt-3 text-4xl font-black tracking-tight text-dark sm:text-5xl md:text-6xl">
      Shop Products
    </h1>

    <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-muted md:text-base">
      Browse premium kitchen and home appliances made for everyday modern living.
    </p>
  </div>
</section>

      <section className="container-main py-12 md:py-16">
        {/* Top search / sort bar */}
        <div className="mb-8 rounded-[2rem] border border-border bg-white p-4 shadow-[0_18px_60px_rgba(15,23,42,0.06)]">
          <div className="flex flex-col gap-4 md:flex-row md:items-center">
            <div className="flex min-w-0 flex-1 items-center gap-3 rounded-2xl bg-soft-gray px-5">
              <Search size={20} className="shrink-0 text-muted" />

              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search air fryer, blender, rice cooker..."
                className="min-w-0 flex-1 bg-transparent py-4 text-sm text-dark outline-none placeholder:text-muted"
              />
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setFilterOpen(true)}
                className="flex h-12 items-center gap-2 rounded-2xl border border-border px-5 text-sm font-bold text-dark transition hover:border-primary hover:text-primary lg:hidden"
              >
                <SlidersHorizontal size={18} />
                Filter
              </button>

              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="h-12 appearance-none rounded-2xl border border-border bg-white pl-5 pr-11 text-sm font-bold text-dark outline-none transition hover:border-primary"
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>

                <ChevronDown
                  size={18}
                  className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
          {/* Desktop filter */}
          <aside className="hidden lg:block">
            <FilterPanel
              categories={categories}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              selectedPrice={selectedPrice}
              setSelectedPrice={setSelectedPrice}
              clearFilters={clearFilters}
            />
          </aside>

          {/* Product grid */}
          <div>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <p className="flex items-center gap-2 text-sm font-semibold text-muted">
                <Grid3X3 size={17} />
                Showing{" "}
                <span className="font-bold text-dark">
                  {filteredProducts.length}
                </span>{" "}
                products
              </p>

              <div className="flex flex-wrap gap-2">
                {selectedCategory !== "All" && (
                  <FilterChip
                    label={selectedCategory}
                    onRemove={() => setSelectedCategory("All")}
                  />
                )}

                {selectedPrice.label !== "All Prices" && (
                  <FilterChip
                    label={selectedPrice.label}
                    onRemove={() => setSelectedPrice(priceRanges[0])}
                  />
                )}

                {search && (
                  <FilterChip label={search} onRemove={() => setSearch("")} />
                )}
              </div>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="flex min-h-[360px] flex-col items-center justify-center rounded-[2rem] border border-dashed border-border bg-soft-gray p-8 text-center">
                <h3 className="font-heading text-3xl font-bold text-dark">
                  No products found
                </h3>

                <p className="mt-3 max-w-md text-sm leading-7 text-muted">
                  Try changing your search, category, or price range.
                </p>

                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-6 rounded-full bg-dark px-6 py-3 text-sm font-bold text-white transition hover:bg-primary"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Mobile filter drawer */}
      <div
        className={`fixed inset-0 z-[999] bg-dark/40 backdrop-blur-sm transition lg:hidden ${
          filterOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <button
          type="button"
          onClick={() => setFilterOpen(false)}
          className="absolute inset-0"
          aria-label="Close filters"
        />

        <div
          className={`absolute bottom-0 left-0 right-0 rounded-t-[2rem] bg-white p-5 shadow-[0_-20px_80px_rgba(15,23,42,0.22)] transition-all duration-500 ${
            filterOpen ? "translate-y-0" : "translate-y-full"
          }`}
        >
          <div className="mb-5 flex items-center justify-between">
            <h3 className="font-heading text-2xl font-bold text-dark">
              Filters
            </h3>

            <button
              type="button"
              onClick={() => setFilterOpen(false)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-soft-gray text-dark"
            >
              <X size={20} />
            </button>
          </div>

          <FilterPanel
            categories={categories}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            selectedPrice={selectedPrice}
            setSelectedPrice={setSelectedPrice}
            clearFilters={clearFilters}
          />

          <button
            type="button"
            onClick={() => setFilterOpen(false)}
            className="mt-5 w-full rounded-2xl bg-primary py-4 text-sm font-bold text-white"
          >
            Show {filteredProducts.length} Products
          </button>
        </div>
      </div>
    </main>
  );
}

type FilterPanelProps = {
  categories: string[];
  selectedCategory: string;
  setSelectedCategory: (value: string) => void;
  selectedPrice: (typeof priceRanges)[number];
  setSelectedPrice: (value: (typeof priceRanges)[number]) => void;
  clearFilters: () => void;
};

function FilterPanel({
  categories,
  selectedCategory,
  setSelectedCategory,
  selectedPrice,
  setSelectedPrice,
  clearFilters,
}: FilterPanelProps) {
  return (
    <div className="rounded-[2rem] border border-border bg-white p-6 shadow-[0_18px_60px_rgba(15,23,42,0.06)]">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="font-heading text-2xl font-bold text-dark">Filters</h2>

        <button
          type="button"
          onClick={clearFilters}
          className="text-xs font-bold uppercase tracking-[0.18em] text-primary"
        >
          Clear
        </button>
      </div>

      <div>
        <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.22em] text-muted">
          Category
        </h3>

        <div className="space-y-2">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left text-sm font-bold transition ${
                selectedCategory === category
                  ? "bg-dark text-white"
                  : "bg-soft-gray text-dark hover:bg-soft-blue hover:text-primary"
              }`}
            >
              {category}
              <span
                className={`h-2 w-2 rounded-full ${
                  selectedCategory === category ? "bg-primary" : "bg-border"
                }`}
              />
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 border-t border-border pt-8">
        <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.22em] text-muted">
          Price Range
        </h3>

        <div className="space-y-2">
          {priceRanges.map((range) => (
            <button
              key={range.label}
              type="button"
              onClick={() => setSelectedPrice(range)}
              className={`flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left text-sm font-bold transition ${
                selectedPrice.label === range.label
                  ? "bg-primary text-white"
                  : "bg-soft-gray text-dark hover:bg-soft-blue hover:text-primary"
              }`}
            >
              {range.label}
              {selectedPrice.label === range.label && <span>✓</span>}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function FilterChip({
  label,
  onRemove,
}: {
  label: string;
  onRemove: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onRemove}
      className="flex items-center gap-2 rounded-full bg-soft-gray px-4 py-2 text-xs font-bold text-dark transition hover:bg-primary hover:text-white"
    >
      {label}
      <X size={14} />
    </button>
  );
}