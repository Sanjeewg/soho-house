"use client";

import Link from "next/link";
import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ChevronDown,
  Search,
  ShoppingBag,
  UserRound,
  X,
} from "lucide-react";
import Logo from "./Logo";
import { products } from "@/data/products";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/product" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export default function DesktopNavbar() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [categoriesOpen, setCategoriesOpen] = useState(false);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const closeTimer = useRef<NodeJS.Timeout | null>(null);
  const router = useRouter();

  const categories = useMemo(() => {
    const uniqueCategories = Array.from(
      new Set(products.map((item) => item.category).filter(Boolean))
    );

    return [
      {
        label: "All Categories",
        href: "/product",
      },
      ...uniqueCategories.map((category) => ({
        label: category,
        href: `/product?category=${encodeURIComponent(category)}`,
      })),
    ];
  }, []);

  const openCategoriesMenu = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
    }

    setCategoriesOpen(true);
  };

  const closeCategoriesMenu = () => {
    closeTimer.current = setTimeout(() => {
      setCategoriesOpen(false);
    }, 160);
  };

  useEffect(() => {
    if (searchOpen) {
      inputRef.current?.focus();
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [searchOpen]);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSearchOpen(false);
        setCategoriesOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const query = searchValue.trim();

    if (!query) return;

    setSearchOpen(false);
    router.push(`/search?q=${encodeURIComponent(query)}`);
  };

  return (
    <>
      {/* Glass Navbar */}
      <header className="fixed left-0 right-0 top-0 z-[900] hidden lg:block">
        <div className="mx-auto mt-4 max-w-7xl px-4">
          <div className="flex h-20 items-center justify-between rounded-full border border-white/40 bg-white/65 px-7 shadow-[0_20px_60px_rgba(15,23,42,0.12)] backdrop-blur-2xl">
            {/* Logo */}
            <Link href="/" className="shrink-0">
              <Logo />
            </Link>

            {/* Navigation links */}
            <nav className="ml-10 flex flex-1 items-center justify-end gap-8">
              <Link
                href="/"
                className="font-detail text-[13px] font-bold uppercase tracking-[0.22em] text-dark transition hover:text-primary"
              >
                Home
              </Link>

              <Link
                href="/product"
                className="font-detail text-[13px] font-bold uppercase tracking-[0.22em] text-dark transition hover:text-primary"
              >
                Products
              </Link>

              {/* Main Navbar Categories Dropdown */}
              <div
                className="relative"
                onMouseEnter={openCategoriesMenu}
                onMouseLeave={closeCategoriesMenu}
              >
                <button
                  type="button"
                  className="flex items-center gap-1.5 font-detail text-[13px] font-bold uppercase tracking-[0.22em] text-dark transition hover:text-primary"
                >
                  Categories
                  <ChevronDown
                    size={15}
                    strokeWidth={2}
                    className={`transition-transform duration-300 ${
                      categoriesOpen ? "rotate-180 text-primary" : ""
                    }`}
                  />
                </button>

                {categoriesOpen && (
                  <div
                    className="absolute left-1/2 top-full z-[999] mt-5 w-64 -translate-x-1/2 rounded-[1.5rem] border border-white/50 bg-white/95 p-2 shadow-[0_24px_70px_rgba(15,23,42,0.18)] backdrop-blur-2xl"
                    onMouseEnter={openCategoriesMenu}
                    onMouseLeave={closeCategoriesMenu}
                  >
                    {categories.map((category) => (
                      <Link
                        key={category.href}
                        href={category.href}
                        onClick={() => setCategoriesOpen(false)}
                        className="group flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-bold text-dark transition hover:bg-[#f3f4f6] hover:text-primary"
                      >
                        <span>{category.label}</span>

                        <span className="h-1.5 w-1.5 rounded-full bg-border transition group-hover:bg-primary" />
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href="/blog"
                className="font-detail text-[13px] font-bold uppercase tracking-[0.22em] text-dark transition hover:text-primary"
              >
                Blog
              </Link>

              <Link
                href="/contact"
                className="font-detail text-[13px] font-bold uppercase tracking-[0.22em] text-dark transition hover:text-primary"
              >
                Contact
              </Link>
            </nav>

            {/* Right icons */}
            <div className="ml-10 flex items-center gap-4">
              {/* Search icon */}
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-white/55 text-dark shadow-sm backdrop-blur-xl transition-all duration-300 hover:bg-primary hover:text-white hover:shadow-[0_12px_30px_rgba(15,23,42,0.18)]"
                aria-label="Open search"
              >
                <Search size={20} strokeWidth={1.8} />
              </button>

              {/* Account icon */}
              <Link
                href="/account"
                className="group flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-white/55 text-dark shadow-sm backdrop-blur-xl transition-all duration-300 hover:bg-primary hover:text-white hover:shadow-[0_12px_30px_rgba(15,23,42,0.18)]"
                aria-label="My account"
              >
                <UserRound
                  size={21}
                  strokeWidth={1.8}
                  className="transition-transform duration-300 group-hover:scale-110"
                />
              </Link>

              {/* Cart icon */}
              <Link
                href="/cart"
                className="group relative flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-white/55 text-dark shadow-sm backdrop-blur-xl transition-all duration-300 hover:bg-primary hover:text-white hover:shadow-[0_12px_30px_rgba(15,23,42,0.18)]"
                aria-label="Cart"
              >
                <ShoppingBag
                  size={21}
                  strokeWidth={1.8}
                  className="transition-transform duration-300 group-hover:scale-110"
                />

                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-sale text-[10px] font-bold text-white shadow-md">
                  0
                </span>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Glass Search Overlay */}
      {searchOpen && (
        <div className="fixed inset-0 z-[9999] hidden items-center justify-center bg-dark/45 px-6 backdrop-blur-lg lg:flex">
          {/* Click outside to close */}
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            className="absolute inset-0 cursor-default"
            aria-label="Close search"
          />

          <div className="relative z-10 w-full max-w-3xl overflow-hidden rounded-[2rem] border border-white/30 bg-white/25 p-8 shadow-[0_30px_100px_rgba(15,23,42,0.45)] backdrop-blur-2xl">
            {/* Glass shine effects */}
            <div className="pointer-events-none absolute -left-20 -top-20 h-56 w-56 rounded-full bg-white/35 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-primary/25 blur-3xl" />

            {/* Close button */}
            <button
              type="button"
              onClick={() => setSearchOpen(false)}
              className="absolute right-5 top-5 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-white/45 text-dark shadow-sm backdrop-blur-xl transition hover:bg-primary hover:text-white"
              aria-label="Close search"
            >
              <X size={20} />
            </button>

            <div className="relative z-10 mb-7 text-center">
              <p className="font-detail text-sm font-bold uppercase tracking-[0.35em] text-primary">
                Search Store
              </p>

              <h2 className="font-heading mt-3 text-4xl font-bold text-white drop-shadow">
                What are you looking for?
              </h2>

              <p className="mt-3 text-sm text-white/80">
                Search kitchen, laundry, cooling and cleaning appliances.
              </p>
            </div>

            {/* Search form */}
            <form
              onSubmit={handleSearch}
              className="relative z-10 flex overflow-hidden rounded-full border border-white/40 bg-white/70 shadow-[0_15px_40px_rgba(15,23,42,0.15)] backdrop-blur-xl transition focus-within:border-primary"
            >
              <input
                ref={inputRef}
                type="search"
                value={searchValue}
                onChange={(event) => setSearchValue(event.target.value)}
                placeholder="Search products..."
                className="min-w-0 flex-1 bg-transparent px-7 py-5 text-base text-dark outline-none placeholder:text-muted"
              />

              <button
                type="submit"
                className="flex items-center gap-2 bg-dark px-8 font-bold text-white transition hover:bg-primary"
              >
                <Search size={20} />
                Search
              </button>
            </form>

            {/* Quick search tags */}
            <div className="relative z-10 mt-6 flex flex-wrap justify-center gap-3">
              {categories.slice(1, 5).map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => setSearchValue(item.label)}
                  className="rounded-full border border-white/40 bg-white/35 px-4 py-2 text-sm font-semibold text-white backdrop-blur-xl transition hover:bg-white hover:text-primary"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}