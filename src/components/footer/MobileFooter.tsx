"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { LucideIcon } from "lucide-react";
import { Home, ShoppingBag, ShoppingCart, Heart, UserRound } from "lucide-react";

type NavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
};

const navItems: NavItem[] = [
  { label: "Home", href: "/", icon: Home },
  { label: "Shop", href: "/shop", icon: ShoppingBag },
  { label: "Cart", href: "/cart", icon: ShoppingCart },
  { label: "Wishlist", href: "/wishlist", icon: Heart },
  { label: "Account", href: "/account", icon: UserRound },
];

function getActiveIndex(pathname: string): number {
  if (pathname.startsWith("/cart")) return 2;
  if (pathname.startsWith("/account")) return 4;
  if (pathname.startsWith("/wishlist")) return 3;
  if (pathname.startsWith("/shop")) return 1;
  if (pathname === "/") return 0;
  return 0;
}

export default function MobileFooter() {
  const pathname = usePathname() ?? "";
  const [activeIndex, setActiveIndex] = useState(() => getActiveIndex(pathname));

  // Sync with URL after navigation — does not reset on click before route changes
  useEffect(() => {
    setActiveIndex(getActiveIndex(pathname));
  }, [pathname]);

  const ActiveIcon = navItems[activeIndex].icon;

  return (
    <>
      <div className="h-28 md:hidden" aria-hidden />

      <nav
        className="fixed bottom-0 left-0 right-0 z-[999] block md:hidden"
        aria-label="Mobile navigation"
      >
        <div className="mx-auto max-w-md px-5 pb-5">
          <div className="relative overflow-visible rounded-full border border-border bg-white pt-3 shadow-[0_8px_32px_rgba(15,23,42,0.14)]">
            <div className="relative h-14 grid grid-cols-5">
              {/* Slides one column at a time — never jumps back to start */}
              <div
                className="pointer-events-none absolute inset-y-0 left-0 z-20 w-1/5 transition-transform duration-300 ease-[cubic-bezier(0.34,1.2,0.64,1)]"
                style={{ transform: `translateX(${activeIndex * 100}%)` }}
                aria-hidden
              >
                <div className="mx-auto flex h-[52px] w-[52px] -translate-y-[38%] items-center justify-center rounded-2xl bg-primary shadow-[0_8px_24px_rgba(184,142,68,0.4)]">
                  <ActiveIcon size={22} strokeWidth={2.2} className="text-white" />
                </div>
              </div>

              {navItems.map((item, index) => {
                const active = index === activeIndex;
                const Icon = item.icon;

                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    aria-label={item.label}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setActiveIndex(index)}
                    className="relative z-10 flex items-center justify-center active:scale-95 transition-transform duration-150"
                  >
                    <Icon
                      size={22}
                      strokeWidth={1.75}
                      className={`transition-opacity duration-200 ${
                        active ? "opacity-0" : "text-dark"
                      }`}
                    />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
