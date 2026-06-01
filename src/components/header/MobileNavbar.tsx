"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ChevronRight, Search } from "lucide-react";
import Logo from "./Logo";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

type MobileNavbarProps = {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
};

function AnimatedMenuButton({
  isOpen,
  onClick,
}: {
  isOpen: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="relative flex h-10 w-10 items-center justify-center rounded-full bg-soft-blue text-dark shadow-sm backdrop-blur-xl transition hover:bg-primary hover:text-white active:scale-95"
      aria-label={isOpen ? "Close menu" : "Open menu"}
      aria-expanded={isOpen}
    >
      <span
        className={`absolute h-[2px] w-5 rounded-full bg-current transition-all duration-300 ${
          isOpen ? "translate-y-0 rotate-45" : "-translate-y-2 rotate-0"
        }`}
      />

      <span
        className={`absolute h-[2px] w-5 rounded-full bg-current transition-all duration-300 ${
          isOpen ? "scale-x-0 opacity-0" : "scale-x-100 opacity-100"
        }`}
      />

      <span
        className={`absolute h-[2px] w-5 rounded-full bg-current transition-all duration-300 ${
          isOpen ? "translate-y-0 -rotate-45" : "translate-y-2 rotate-0"
        }`}
      />
    </button>
  );
}

export default function MobileNavbar({
  isOpen,
  onOpen,
  onClose,
}: MobileNavbarProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const router = useRouter();

  const openSearch = () => {
    onClose();
    setSearchOpen(true);
  };

  const closeSearch = () => {
    setSearchOpen(false);
  };

  const handleMenuClick = () => {
    if (isOpen) {
      onClose();
    } else {
      onOpen();
    }
  };

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const query = searchValue.trim();
    if (!query) return;

    setSearchOpen(false);
    router.push(`/search?q=${encodeURIComponent(query)}`);
  };

  return (
    <>
      {/* Mobile floating navbar */}
      <div className="fixed left-0 right-0 top-0 z-[150] px-4 pt-4 lg:hidden">
        <div className="flex h-[62px] items-center justify-between rounded-full border border-border bg-white px-4 shadow-[0_14px_45px_rgba(15,23,42,0.12)] backdrop-blur-2xl">
          <Link href="/" aria-label="Home" onClick={onClose}> 
            <Logo />
          </Link>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={openSearch}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-soft-blue text-dark shadow-sm backdrop-blur-xl transition hover:bg-primary hover:text-white active:scale-95"
              aria-label="Open search"
            >
              <Search size={21} strokeWidth={1.8} />
            </button>

            <AnimatedMenuButton isOpen={isOpen} onClick={handleMenuClick} />
          </div>
        </div>
      </div>

      {/* Top white menu sheet */}
      <div
        className={`fixed left-0 right-0 top-0 min-h-full z-[140] bg-white shadow-[0_25px_80px_rgba(15,23,42,0.16)] transition-all duration-500 ease-out lg:hidden ${
          isOpen
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-full opacity-0"
        }`}
      >
        <div className="px-6 pb-6 pt-28">
          <nav className="divide-y divide-border">
            {navLinks.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={onClose}
                style={{
                  transitionDelay: isOpen ? `${index * 110}ms` : "0ms",
                }}
                className={`group flex items-center justify-between py-4 text-[15px] font-semibold text-dark transition-all duration-700 ease-out hover:text-primary ${
                  isOpen
                    ? "translate-y-0 opacity-100 blur-0"
                    : "-translate-y-5 opacity-0 blur-sm"
                }`}
              >
                <span>{link.label}</span>

                <ChevronRight
                  size={18}
                  strokeWidth={1.8}
                  className="translate-x-3 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                />
              </Link>
            ))}
          </nav>

          <div
            style={{
              transitionDelay: isOpen ? `${navLinks.length * 110}ms` : "0ms",
            }}
            className={`border-t border-border pt-6 transition-all duration-700 ease-out ${
              isOpen
                ? "translate-y-0 opacity-100 blur-0"
                : "-translate-y-5 opacity-0 blur-sm"
            }`}
          >
            <div className="flex flex-col gap-3">
              <button
                type="button"
                className="rounded-full border border-border bg-white px-6 py-3 text-sm font-semibold text-dark transition hover:bg-soft-blue"
              >
                Sign In
              </button>
              <button
                type="button"
                className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-dark"
              >
                Sign Up
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Background overlay only behind menu */}
      <button
        type="button"
        onClick={onClose}
        className={`fixed inset-0 z-[130] bg-dark/35 backdrop-blur-sm transition-all duration-500 lg:hidden ${
          isOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        aria-label="Close menu overlay"
      />

      {/* Search overlay */}
      <div
        className={`fixed inset-0 z-[999] bg-dark/45 px-5 backdrop-blur-md transition-all duration-500 lg:hidden ${
          searchOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <button
          type="button"
          onClick={closeSearch}
          className="absolute inset-0 cursor-default"
          aria-label="Close search overlay"
        />

        <div
          className={`relative z-10 mx-auto mt-28 max-w-md rounded-[2rem] border border-border bg-white p-6 shadow-[0_25px_80px_rgba(15,23,42,0.28)] backdrop-blur-2xl transition-all duration-500 ${
            searchOpen
              ? "translate-y-0 opacity-100 blur-0"
              : "-translate-y-6 opacity-0 blur-sm"
          }`}
        >
          <button
            type="button"
            onClick={closeSearch}
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-soft-gray text-dark transition hover:bg-primary hover:text-white"
            aria-label="Close search"
          >
            <span className="absolute h-[2px] w-5 rotate-45 rounded-full bg-current" />
            <span className="absolute h-[2px] w-5 -rotate-45 rounded-full bg-current" />
          </button>

          <div className="mb-6 pr-10">
            <p className="text-xs font-bold uppercase tracking-[0.35em] text-primary">
              Search Store
            </p>

            <h2 className="font-heading mt-3 text-2xl font-bold text-dark">
              Find your appliance
            </h2>

            <p className="mt-2 text-sm leading-6 text-muted">
              Search kitchen, laundry, cooling and cleaning products.
            </p>
          </div>

          <form
            onSubmit={handleSearch}
            className="overflow-hidden rounded-2xl border border-border bg-soft-blue shadow-sm"
          >
            <div className="flex items-center">
              <input
                type="search"
                value={searchValue}
                onChange={(event) => setSearchValue(event.target.value)}
                placeholder="Search products..."
                className="min-w-0 flex-1 bg-transparent px-5 py-4 text-sm text-dark outline-none placeholder:text-muted"
                autoFocus
              />

              <button
                type="submit"
                className="flex h-full items-center justify-center bg-primary px-5 py-4 text-white transition hover:bg-dark"
                aria-label="Search"
              >
                <Search size={20} />
              </button>
            </div>
          </form>

          <div className="mt-5 flex flex-wrap gap-2">
            {["Air Fryers", "Blenders", "Rice Cookers", "Coffee Machines"].map(
              (item, index) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setSearchValue(item)}
                  style={{
                    transitionDelay: searchOpen ? `${index * 90}ms` : "0ms",
                  }}
                  className={`rounded-full border border-border bg-soft-gray px-4 py-2 text-xs font-semibold text-muted transition-all duration-500 hover:border-primary hover:bg-soft-blue hover:text-primary ${
                    searchOpen
                      ? "translate-y-0 opacity-100 blur-0"
                      : "translate-y-3 opacity-0 blur-sm"
                  }`}
                >
                  {item}
                </button>
              )
            )}
          </div>
        </div>
      </div>
    </>
  );
}