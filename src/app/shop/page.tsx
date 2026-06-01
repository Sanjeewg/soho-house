"use client";

import { useMemo, useState } from "react";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Filter,
  Grid3X3,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { products } from "@/data/products";
import ProductCard from "@/components/common/ProductCard";

const PRODUCTS_PER_PAGE = 12;

const colourOptions = [
  { label: "Black", className: "bg-neutral-950" },
  { label: "White", className: "bg-white border border-slate-300" },
  { label: "Silver", className: "bg-zinc-300" },
  { label: "Gold", className: "bg-[#C5A45B]" },
  { label: "Natural", className: "bg-[#CBB89D]" },
  { label: "Blue", className: "bg-blue-600" },
  { label: "Green", className: "bg-emerald-600" },
  { label: "Red", className: "bg-red-600" },
];

const filterGroups = [
  {
    title: "Room",
    key: "room",
    options: ["Kitchen", "Living Room", "Bedroom", "Dining", "Laundry"],
  },
  {
    title: "Style",
    key: "style",
    options: ["Modern", "Minimal", "Luxury", "Classic", "Smart Home"],
  },
  {
    title: "Colour",
    key: "colour",
    options: colourOptions.map((item) => item.label),
  },
  {
    title: "Material",
    key: "material",
    options: ["Steel", "Glass", "Wood", "Ceramic", "Plastic"],
  },
  {
    title: "Availability",
    key: "availability",
    options: ["In Stock", "On Sale", "New Arrivals"],
  },
];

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

type FilterState = Record<string, string[]>;

type DecorProduct = (typeof products)[number] & {
  colour?: string;
  color?: string;
  room?: string;
  style?: string;
  material?: string;
};

function getPriceNumber(price: string) {
  return Number(price.replace(/[^0-9.]/g, "")) || 0;
}

function getProductSearchText(product: DecorProduct) {
  return `${product.name} ${product.category} ${product.badge ?? ""}`.toLowerCase();
}

function getFallbackColour(product: DecorProduct) {
  return colourOptions[product.id % colourOptions.length].label;
}

function productMatchesFilter(product: DecorProduct, key: string, value: string) {
  const text = getProductSearchText(product);
  const filter = value.toLowerCase();

  if (filter === "in stock") return true;
  if (filter === "on sale") return Boolean(product.oldPrice || product.badge);
  if (filter === "new arrivals") return true;

  if (key === "colour") {
    const productColour = product.colour ?? product.color ?? getFallbackColour(product);
    return productColour.toLowerCase() === filter;
  }

  if (key === "room" && product.room) {
    return product.room.toLowerCase() === filter;
  }

  if (key === "style" && product.style) {
    return product.style.toLowerCase() === filter;
  }

  if (key === "material" && product.material) {
    return product.material.toLowerCase() === filter;
  }

  return text.includes(filter);
}

export default function ProductFilterPage() {
  const [search, setSearch] = useState("");
  const [selectedPrice, setSelectedPrice] = useState(priceRanges[0]);
  const [sortBy, setSortBy] = useState("newest");
  const [filters, setFilters] = useState<FilterState>({});
  const [filterOpen, setFilterOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const categories = useMemo(() => {
    return Array.from(new Set(products.map((item) => item.category)));
  }, []);

  const allFilterGroups = useMemo(() => {
    return [
      {
        title: "Category",
        key: "category",
        options: categories,
      },
      ...filterGroups,
    ];
  }, [categories]);

  const activeFilterCount =
    Object.values(filters).flat().length +
    (selectedPrice.label !== "All Prices" ? 1 : 0) +
    (search.trim() ? 1 : 0);

  const toggleFilter = (key: string, value: string) => {
    setCurrentPage(1);

    setFilters((prev) => {
      const currentValues = prev[key] ?? [];
      const exists = currentValues.includes(value);

      return {
        ...prev,
        [key]: exists
          ? currentValues.filter((item) => item !== value)
          : [...currentValues, value],
      };
    });
  };

  const removeFilter = (key: string, value: string) => {
    setCurrentPage(1);

    setFilters((prev) => ({
      ...prev,
      [key]: (prev[key] ?? []).filter((item) => item !== value),
    }));
  };

  const clearFilters = () => {
    setSearch("");
    setSelectedPrice(priceRanges[0]);
    setSortBy("newest");
    setFilters({});
    setCurrentPage(1);
  };

  const goToPage = (page: number) => {
    setCurrentPage(page);

    if (typeof window !== "undefined") {
      window.scrollTo({
        top: 350,
        behavior: "smooth",
      });
    }
  };

  const filteredProducts = useMemo(() => {
    let result = [...products] as DecorProduct[];

    if (search.trim()) {
      const query = search.toLowerCase();

      result = result.filter((product) =>
        getProductSearchText(product).includes(query)
      );
    }

    result = result.filter((product) => {
      const productPrice = getPriceNumber(product.price);
      return productPrice >= selectedPrice.min && productPrice <= selectedPrice.max;
    });

    Object.entries(filters).forEach(([key, values]) => {
      if (!values.length) return;

      if (key === "category") {
        result = result.filter((product) => values.includes(product.category));
        return;
      }

      result = result.filter((product) =>
        values.some((value) => productMatchesFilter(product, key, value))
      );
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
  }, [search, selectedPrice, sortBy, filters]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE)
  );

  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;
    return filteredProducts.slice(startIndex, startIndex + PRODUCTS_PER_PAGE);
  }, [filteredProducts, currentPage]);

  const activeChips = Object.entries(filters).flatMap(([key, values]) =>
    values.map((value) => ({ key, value }))
  );

  return (
    <main className="bg-white">
      {/* Page hero */}
      <section className="relative overflow-hidden bg-soft-gray px-4 py-20 text-center md:py-28">
        <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.4em] text-primary">
            SOHO House Collection
          </p>

          <h1 className="font-heading mt-4 text-4xl font-black tracking-tight text-dark md:text-7xl">
            Shop Products
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-muted md:text-base">
            Browse premium home decor, kitchen, smart living and everyday home
            essentials with clean filters.
          </p>
        </div>
      </section>

      <section className="container-main py-12 md:py-16">
        {/* Search and sort */}
        <div className="mb-8 rounded-[2rem] border border-border bg-white p-4 shadow-[0_18px_60px_rgba(15,23,42,0.06)]">
          <div className="flex flex-col gap-4 md:flex-row md:items-center">
            <div className="flex min-w-0 flex-1 items-center gap-3 rounded-2xl bg-soft-gray px-5">
              <Search size={20} className="shrink-0 text-muted" />

              <input
                type="search"
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search decor, appliance, kitchen item..."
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
                Filters
                {activeFilterCount > 0 && (
                  <span className="rounded-full bg-primary px-2 py-0.5 text-xs text-white">
                    {activeFilterCount}
                  </span>
                )}
              </button>

              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(event) => {
                    setSortBy(event.target.value);
                    setCurrentPage(1);
                  }}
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

        <div className="grid gap-8 lg:grid-cols-[300px_1fr]">
          {/* Desktop filters */}
          <aside className="hidden lg:block">
            <FilterPanel
              groups={allFilterGroups}
              filters={filters}
              toggleFilter={toggleFilter}
              selectedPrice={selectedPrice}
              setSelectedPrice={(value) => {
                setSelectedPrice(value);
                setCurrentPage(1);
              }}
              clearFilters={clearFilters}
            />
          </aside>

          {/* Product content */}
          <div>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <p className="flex items-center gap-2 text-sm font-semibold text-muted">
                <Grid3X3 size={17} />
                Showing{" "}
                <span className="font-bold text-dark">
                  {paginatedProducts.length}
                </span>{" "}
                of{" "}
                <span className="font-bold text-dark">
                  {filteredProducts.length}
                </span>{" "}
                products
              </p>

              <div className="flex flex-wrap gap-2">
                {activeChips.map((chip) => (
                  <FilterChip
                    key={`${chip.key}-${chip.value}`}
                    label={chip.value}
                    onRemove={() => removeFilter(chip.key, chip.value)}
                  />
                ))}

                {selectedPrice.label !== "All Prices" && (
                  <FilterChip
                    label={selectedPrice.label}
                    onRemove={() => {
                      setSelectedPrice(priceRanges[0]);
                      setCurrentPage(1);
                    }}
                  />
                )}

                {search && (
                  <FilterChip
                    label={search}
                    onRemove={() => {
                      setSearch("");
                      setCurrentPage(1);
                    }}
                  />
                )}
              </div>
            </div>

            {paginatedProducts.length > 0 ? (
              <>
                <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                  {paginatedProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>

                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  goToPage={goToPage}
                />
              </>
            ) : (
              <div className="flex min-h-[380px] flex-col items-center justify-center rounded-[2rem] border border-dashed border-border bg-soft-gray p-8 text-center">
                <Filter size={42} className="text-muted" />

                <h3 className="font-heading mt-5 text-3xl font-bold text-dark">
                  No products found
                </h3>

                <p className="mt-3 max-w-md text-sm leading-7 text-muted">
                  Try changing your search, colour, filter details, or price
                  range.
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

      {/* Mobile filters */}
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
          className={`absolute bottom-0 left-0 right-0 max-h-[88vh] overflow-y-auto rounded-t-[2rem] bg-white p-5 shadow-[0_-20px_80px_rgba(15,23,42,0.22)] transition-all duration-500 ${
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
            groups={allFilterGroups}
            filters={filters}
            toggleFilter={toggleFilter}
            selectedPrice={selectedPrice}
            setSelectedPrice={(value) => {
              setSelectedPrice(value);
              setCurrentPage(1);
            }}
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
  groups: {
    title: string;
    key: string;
    options: string[];
  }[];
  filters: FilterState;
  toggleFilter: (key: string, value: string) => void;
  selectedPrice: (typeof priceRanges)[number];
  setSelectedPrice: (value: (typeof priceRanges)[number]) => void;
  clearFilters: () => void;
};

function FilterPanel({
  groups,
  filters,
  toggleFilter,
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
          Clear All
        </button>
      </div>

      <div className="space-y-8">
        {groups.map((group) => (
          <div key={group.key}>
            <h3 className="mb-4 flex items-center justify-between text-sm font-bold uppercase tracking-[0.22em] text-dark">
              {group.title}
              <ChevronDown size={16} />
            </h3>

            {group.key === "colour" ? (
              <div className="grid grid-cols-2 gap-3">
                {group.options.map((option) => {
                  const checked = filters[group.key]?.includes(option) ?? false;
                  const colour = colourOptions.find(
                    (item) => item.label === option
                  );

                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => toggleFilter(group.key, option)}
                      className={`flex items-center gap-3 rounded-2xl border px-3 py-3 text-left text-sm font-semibold transition ${
                        checked
                          ? "border-primary bg-soft-blue text-primary"
                          : "border-border bg-white text-muted hover:border-primary hover:text-dark"
                      }`}
                    >
                      <span
                        className={`h-5 w-5 rounded-full shadow-sm ${
                          colour?.className ?? "bg-slate-300"
                        }`}
                      />

                      <span>{option}</span>

                      {checked && (
                        <span className="ml-auto flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white">
                          ✓
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="space-y-3">
                {group.options.map((option) => {
                  const checked = filters[group.key]?.includes(option) ?? false;

                  return (
                    <label
                      key={option}
                      className="flex cursor-pointer items-center gap-3 text-sm font-medium text-muted transition hover:text-dark"
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleFilter(group.key, option)}
                        className="h-5 w-5 rounded border-border accent-primary"
                      />
                      {option}
                    </label>
                  );
                })}
              </div>
            )}
          </div>
        ))}

        <div className="border-t border-border pt-8">
          <h3 className="mb-4 flex items-center justify-between text-sm font-bold uppercase tracking-[0.22em] text-dark">
            Price
            <ChevronDown size={16} />
          </h3>

          <div className="space-y-3">
            {priceRanges.map((range) => (
              <label
                key={range.label}
                className="flex cursor-pointer items-center gap-3 text-sm font-medium text-muted transition hover:text-dark"
              >
                <input
                  type="radio"
                  checked={selectedPrice.label === range.label}
                  onChange={() => setSelectedPrice(range)}
                  className="h-5 w-5 border-border accent-primary"
                />
                {range.label}
              </label>
            ))}
          </div>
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

function Pagination({
  currentPage,
  totalPages,
  goToPage,
}: {
  currentPage: number;
  totalPages: number;
  goToPage: (page: number) => void;
}) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }).map((_, index) => index + 1);

  return (
    <div className="mt-12 flex flex-wrap items-center justify-center gap-2">
      <button
        type="button"
        onClick={() => goToPage(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}
        className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-white text-dark transition hover:border-primary hover:bg-primary hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ChevronLeft size={18} />
      </button>

      {pages.map((page) => (
        <button
          key={page}
          type="button"
          onClick={() => goToPage(page)}
          className={`flex h-11 min-w-[44px] items-center justify-center rounded-full px-4 text-sm font-bold transition ${
            currentPage === page
              ? "bg-primary text-white shadow-[0_10px_25px_rgba(15,23,42,0.18)]"
              : "border border-border bg-white text-dark hover:border-primary hover:text-primary"
          }`}
        >
          {page}
        </button>
      ))}

      <button
        type="button"
        onClick={() => goToPage(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage === totalPages}
        className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-white text-dark transition hover:border-primary hover:bg-primary hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ChevronRight size={18} />
      </button>
    </div>
  );
}