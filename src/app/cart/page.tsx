"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  Minus,
  Plus,
  Trash2,
  ShoppingBag,
  ShieldCheck,
  Truck,
  CreditCard,
  Tag,
} from "lucide-react";
import { products } from "@/data/products";

type CartItem = {
  id: string | number;
  name: string;
  category: string;
  image: string;
  price: string;
  quantity: number;
};

function priceToNumber(price: string) {
  return Number(price.replace(/[^0-9.]/g, "")) || 0;
}

export default function CartPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>(
    products.slice(0, 3).map((product) => ({
      id: product.id,
      name: product.name,
      category: product.category,
      image: product.image,
      price: product.price,
      quantity: 1,
    }))
  );

  const [coupon, setCoupon] = useState("");

  const updateQuantity = (id: string | number, type: "plus" | "minus") => {
    setCartItems((items) =>
      items.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity:
                type === "plus"
                  ? item.quantity + 1
                  : Math.max(1, item.quantity - 1),
            }
          : item
      )
    );
  };

  const removeItem = (id: string | number) => {
    setCartItems((items) => items.filter((item) => item.id !== id));
  };

  const subtotal = useMemo(() => {
    return cartItems.reduce(
      (total, item) => total + priceToNumber(item.price) * item.quantity,
      0
    );
  }, [cartItems]);

  const shipping = subtotal > 250 || subtotal === 0 ? 0 : 19;
  const discount = coupon.toLowerCase() === "luxury10" ? subtotal * 0.1 : 0;
  const total = subtotal + shipping - discount;

  return (
    <main className="min-h-screen bg-[#f8f5ef]">
      <section className="py-10 sm:py-16">
        <div className="container-main">
          {/* Back Link */}
          <Link
            href="/products"
            className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-muted transition-colors hover:text-dark"
          >
            <ChevronLeft size={18} />
            Continue Shopping
          </Link>

          {/* Header */}
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-primary">
                Your Selection
              </p>

              <h1 className="font-heading text-4xl font-bold tracking-tight text-dark sm:text-5xl">
                Shopping Cart
              </h1>

              <p className="mt-4 max-w-xl text-base leading-7 text-muted">
                Review your selected premium home essentials before checkout.
              </p>
            </div>

            <div className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-dark shadow-sm ring-1 ring-black/5">
              <ShoppingBag size={18} className="text-primary" />
              {cartItems.length} Items
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-[1fr_420px]">
            {/* Cart Items */}
            <div className="space-y-5">
              <AnimatePresence>
                {cartItems.length > 0 ? (
                  cartItems.map((item, index) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -80 }}
                      transition={{ duration: 0.35, delay: index * 0.05 }}
                      className="group rounded-3xl bg-white p-5 shadow-sm ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-6"
                    >
                      <div className="grid gap-5 sm:grid-cols-[150px_1fr]">
                        {/* Image */}
                        <div className="relative flex h-40 items-center justify-center overflow-hidden rounded-2xl bg-[#f3eee6] p-5">
                          <Image
                            src={item.image}
                            alt={item.name}
                            width={220}
                            height={220}
                            className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-110"
                          />
                        </div>

                        {/* Details */}
                        <div className="flex flex-col justify-between gap-5">
                          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                            <div>
                              <p className="text-sm text-muted">
                                {item.category}
                              </p>

                              <h2 className="mt-1 text-xl font-bold text-dark">
                                {item.name}
                              </h2>

                              <p className="mt-3 text-lg font-bold text-primary">
                                {item.price}
                              </p>
                            </div>

                            <button
                              onClick={() => removeItem(item.id)}
                              className="flex h-10 w-10 items-center justify-center rounded-full bg-red-50 text-red-500 transition-colors hover:bg-red-100"
                              aria-label="Remove item"
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>

                          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                            {/* Quantity */}
                            <div className="flex w-fit items-center rounded-full border border-border bg-white p-1">
                              <button
                                onClick={() => updateQuantity(item.id, "minus")}
                                className="flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-[#f3eee6]"
                                aria-label="Decrease quantity"
                              >
                                <Minus size={16} />
                              </button>

                              <span className="w-10 text-center font-bold text-dark">
                                {item.quantity}
                              </span>

                              <button
                                onClick={() => updateQuantity(item.id, "plus")}
                                className="flex h-9 w-9 items-center justify-center rounded-full bg-dark text-white transition-colors hover:bg-primary"
                                aria-label="Increase quantity"
                              >
                                <Plus size={16} />
                              </button>
                            </div>

                            {/* Item Total */}
                            <div className="text-left sm:text-right">
                              <p className="text-sm text-muted">Item Total</p>
                              <p className="text-xl font-bold text-dark">
                                $
                                {(
                                  priceToNumber(item.price) * item.quantity
                                ).toFixed(2)}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-3xl bg-white p-10 text-center shadow-sm ring-1 ring-black/5"
                  >
                    <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#f3eee6]">
                      <ShoppingBag className="text-primary" size={28} />
                    </div>

                    <h2 className="text-2xl font-bold text-dark">
                      Your cart is empty
                    </h2>

                    <p className="mx-auto mt-3 max-w-md text-muted">
                      Add your favourite appliances and home essentials to start
                      your order.
                    </p>

                    <Link
                      href="/products"
                      className="mt-6 inline-flex rounded-full bg-dark px-7 py-3 font-semibold text-white transition-colors hover:bg-primary"
                    >
                      Shop Products
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Order Summary */}
            <motion.aside
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="h-fit rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5 lg:sticky lg:top-28"
            >
              <h2 className="text-2xl font-bold text-dark">Order Summary</h2>

              <div className="mt-6 space-y-4 border-b border-border pb-6">
                <div className="flex items-center justify-between text-muted">
                  <span>Subtotal</span>
                  <span className="font-semibold text-dark">
                    ${subtotal.toFixed(2)}
                  </span>
                </div>

                <div className="flex items-center justify-between text-muted">
                  <span>Shipping</span>
                  <span className="font-semibold text-dark">
                    {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
                  </span>
                </div>

                <div className="flex items-center justify-between text-muted">
                  <span>Discount</span>
                  <span className="font-semibold text-primary">
                    -${discount.toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Coupon */}
              <div className="mt-6">
                <label className="mb-2 block text-sm font-semibold text-dark">
                  Promo Code
                </label>

                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag
                      size={17}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
                    />
                    <input
                      value={coupon}
                      onChange={(e) => setCoupon(e.target.value)}
                      placeholder="Try LUXURY10"
                      className="h-12 w-full rounded-full border border-border bg-white pl-11 pr-4 text-sm outline-none transition-colors focus:border-primary"
                    />
                  </div>

                  <button className="rounded-full bg-dark px-5 text-sm font-semibold text-white transition-colors hover:bg-primary">
                    Apply
                  </button>
                </div>
              </div>

              {/* Total */}
              <div className="mt-6 rounded-2xl bg-[#f8f5ef] p-5">
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-dark">Total</span>
                  <span className="text-3xl font-bold text-dark">
                    ${total.toFixed(2)}
                  </span>
                </div>

                <p className="mt-2 text-sm text-muted">
                  Taxes calculated at checkout.
                </p>
              </div>

              <button className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-dark">
                <CreditCard size={19} />
                Proceed to Checkout
              </button>

              {/* Trust Info */}
              <div className="mt-6 grid gap-3">
                <div className="flex items-center gap-3 rounded-2xl border border-border p-4">
                  <Truck size={20} className="text-primary" />
                  <div>
                    <p className="font-semibold text-dark">Fast Delivery</p>
                    <p className="text-sm text-muted">
                      Free shipping over $250
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-2xl border border-border p-4">
                  <ShieldCheck size={20} className="text-primary" />
                  <div>
                    <p className="font-semibold text-dark">Secure Payment</p>
                    <p className="text-sm text-muted">
                      Protected checkout experience
                    </p>
                  </div>
                </div>
              </div>
            </motion.aside>
          </div>
        </div>
      </section>
    </main>
  );
}