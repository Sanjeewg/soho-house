"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  CreditCard,
  LockKeyhole,
  Truck,
  ShieldCheck,
  MapPin,
  Mail,
  Phone,
  User,
  Home,
  CheckCircle2,
  ShoppingBag,
} from "lucide-react";
import { products } from "@/data/products";

type CheckoutItem = {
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

export default function CheckoutPage() {
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [deliveryMethod, setDeliveryMethod] = useState("standard");
  const [orderPlaced, setOrderPlaced] = useState(false);

  const checkoutItems: CheckoutItem[] = products.slice(0, 3).map((product) => ({
    id: product.id,
    name: product.name,
    category: product.category,
    image: product.image,
    price: product.price,
    quantity: 1,
  }));

  const subtotal = useMemo(() => {
    return checkoutItems.reduce(
      (total, item) => total + priceToNumber(item.price) * item.quantity,
      0
    );
  }, [checkoutItems]);

  const shipping = deliveryMethod === "express" ? 29 : subtotal > 250 ? 0 : 19;
  const tax = subtotal * 0.15;
  const total = subtotal + shipping + tax;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setOrderPlaced(true);
  };

  return (
    <main className="min-h-screen bg-[#f8f5ef]">
      <section className="py-10 sm:py-16">
        <div className="container-main">
          {/* Back */}
          <Link
            href="/cart"
            className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-muted transition-colors hover:text-dark"
          >
            <ChevronLeft size={18} />
            Back to Cart
          </Link>

          {/* Header */}
          <div className="mb-10 text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-primary">
              Secure Checkout
            </p>

            <h1 className="font-heading text-4xl font-bold tracking-tight text-dark sm:text-5xl">
              Complete Your Order
            </h1>

            <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-muted">
              Enter your delivery and payment details to confirm your premium
              home essentials order.
            </p>
          </div>

          {/* Checkout Steps */}
          <div className="mx-auto mb-12 grid max-w-3xl grid-cols-3 gap-3">
            {[
              { label: "Cart", icon: ShoppingBag },
              { label: "Checkout", icon: CreditCard },
              { label: "Confirm", icon: CheckCircle2 },
            ].map((step, index) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.label}
                  className={`rounded-2xl p-4 text-center shadow-sm ring-1 ring-black/5 ${
                    index === 1
                      ? "bg-dark text-white"
                      : "bg-white text-dark"
                  }`}
                >
                  <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                    <Icon
                      size={19}
                      className={index === 1 ? "text-white" : "text-primary"}
                    />
                  </div>
                  <p className="text-sm font-bold">{step.label}</p>
                </div>
              );
            })}
          </div>

          <form
            onSubmit={handleSubmit}
            className="grid gap-8 lg:grid-cols-[1fr_420px]"
          >
            {/* Left Form */}
            <div className="space-y-8">
              {/* Contact Details */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5 sm:p-8"
              >
                <h2 className="mb-6 text-2xl font-bold text-dark">
                  Contact Details
                </h2>

                <div className="grid gap-5 sm:grid-cols-2">
                  <InputBox
                    icon={User}
                    label="First Name"
                    placeholder="Udaya"
                    required
                  />
                  <InputBox
                    icon={User}
                    label="Last Name"
                    placeholder="Warman"
                    required
                  />
                  <InputBox
                    icon={Mail}
                    label="Email Address"
                    type="email"
                    placeholder="example@email.com"
                    required
                  />
                  <InputBox
                    icon={Phone}
                    label="Phone Number"
                    type="tel"
                    placeholder="+64 000 000 000"
                    required
                  />
                </div>
              </motion.div>

              {/* Delivery Address */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 }}
                className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5 sm:p-8"
              >
                <h2 className="mb-6 text-2xl font-bold text-dark">
                  Delivery Address
                </h2>

                <div className="grid gap-5">
                  <InputBox
                    icon={Home}
                    label="Street Address"
                    placeholder="House number, street name"
                    required
                  />

                  <div className="grid gap-5 sm:grid-cols-2">
                    <InputBox
                      icon={MapPin}
                      label="City"
                      placeholder="Queenstown"
                      required
                    />
                    <InputBox
                      icon={MapPin}
                      label="Post Code"
                      placeholder="9300"
                      required
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-dark">
                      Order Notes
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Any delivery notes or special instructions..."
                      className="w-full rounded-2xl border border-border bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                    />
                  </div>
                </div>
              </motion.div>

              {/* Delivery Method */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12 }}
                className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5 sm:p-8"
              >
                <h2 className="mb-6 text-2xl font-bold text-dark">
                  Delivery Method
                </h2>

                <div className="grid gap-4 sm:grid-cols-2">
                  <OptionCard
                    active={deliveryMethod === "standard"}
                    title="Standard Delivery"
                    description="3 to 5 business days"
                    price={subtotal > 250 ? "Free" : "$19.00"}
                    onClick={() => setDeliveryMethod("standard")}
                  />

                  <OptionCard
                    active={deliveryMethod === "express"}
                    title="Express Delivery"
                    description="1 to 2 business days"
                    price="$29.00"
                    onClick={() => setDeliveryMethod("express")}
                  />
                </div>
              </motion.div>

              {/* Payment */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.16 }}
                className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5 sm:p-8"
              >
                <h2 className="mb-6 text-2xl font-bold text-dark">
                  Payment Method
                </h2>

                <div className="mb-6 grid gap-4 sm:grid-cols-2">
                  <OptionCard
                    active={paymentMethod === "card"}
                    title="Credit / Debit Card"
                    description="Visa, Mastercard, Amex"
                    price="Secure"
                    onClick={() => setPaymentMethod("card")}
                  />

                  <OptionCard
                    active={paymentMethod === "bank"}
                    title="Bank Transfer"
                    description="Manual payment option"
                    price="Available"
                    onClick={() => setPaymentMethod("bank")}
                  />
                </div>

                {paymentMethod === "card" && (
                  <div className="grid gap-5">
                    <InputBox
                      icon={CreditCard}
                      label="Card Number"
                      placeholder="1234 5678 9012 3456"
                      required
                    />

                    <div className="grid gap-5 sm:grid-cols-2">
                      <InputBox
                        icon={CreditCard}
                        label="Expiry Date"
                        placeholder="MM / YY"
                        required
                      />
                      <InputBox
                        icon={LockKeyhole}
                        label="CVV"
                        placeholder="123"
                        required
                      />
                    </div>
                  </div>
                )}

                {paymentMethod === "bank" && (
                  <div className="rounded-2xl bg-[#f8f5ef] p-5 text-sm text-muted">
                    After placing the order, bank payment details will be shown
                    on the confirmation page.
                  </div>
                )}
              </motion.div>
            </div>

            {/* Right Summary */}
            <motion.aside
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="h-fit rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5 lg:sticky lg:top-28"
            >
              <h2 className="text-2xl font-bold text-dark">Order Summary</h2>

              <div className="mt-6 space-y-5">
                {checkoutItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-4 rounded-2xl border border-border p-3"
                  >
                    <div className="relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#f3eee6] p-2">
                      <Image
                        src={item.image}
                        alt={item.name}
                        width={120}
                        height={120}
                        className="h-full w-full object-contain"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-muted">{item.category}</p>
                      <h3 className="mt-1 line-clamp-1 font-bold text-dark">
                        {item.name}
                      </h3>
                      <div className="mt-2 flex items-center justify-between">
                        <p className="text-sm text-muted">
                          Qty: {item.quantity}
                        </p>
                        <p className="font-bold text-primary">{item.price}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 space-y-4 border-t border-border pt-6">
                <SummaryRow label="Subtotal" value={`$${subtotal.toFixed(2)}`} />
                <SummaryRow
                  label="Shipping"
                  value={shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
                />
                <SummaryRow label="GST / Tax" value={`$${tax.toFixed(2)}`} />
              </div>

              <div className="mt-6 rounded-2xl bg-[#f8f5ef] p-5">
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-dark">Total</span>
                  <span className="text-3xl font-bold text-dark">
                    ${total.toFixed(2)}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-dark"
              >
                <LockKeyhole size={19} />
                Place Order
              </button>

              <div className="mt-6 grid gap-3">
                <TrustBox
                  icon={ShieldCheck}
                  title="Secure Checkout"
                  text="Your payment details are protected."
                />
                <TrustBox
                  icon={Truck}
                  title="Fast Delivery"
                  text="Tracked shipping for every order."
                />
              </div>
            </motion.aside>
          </form>
        </div>
      </section>

      {/* Success Popup */}
      <AnimatePresence>
        {orderPlaced && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 px-5 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="max-w-md rounded-3xl bg-white p-8 text-center shadow-2xl"
            >
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <CheckCircle2 size={34} className="text-primary" />
              </div>

              <h2 className="text-2xl font-bold text-dark">
                Order Placed Successfully
              </h2>

              <p className="mt-3 text-muted">
                Thank you. Your order has been received and is now being
                processed.
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/"
                  className="flex-1 rounded-full bg-dark px-6 py-3 font-semibold text-white transition-colors hover:bg-primary"
                >
                  Back Home
                </Link>

                <button
                  type="button"
                  onClick={() => setOrderPlaced(false)}
                  className="flex-1 rounded-full border border-border px-6 py-3 font-semibold text-dark transition-colors hover:bg-[#f8f5ef]"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

function InputBox({
  icon: Icon,
  label,
  placeholder,
  type = "text",
  required = false,
}: {
  icon: React.ElementType;
  label: string;
  placeholder: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-dark">
        {label}
      </label>

      <div className="relative">
        <Icon
          size={17}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
        />

        <input
          type={type}
          required={required}
          placeholder={placeholder}
          className="h-12 w-full rounded-full border border-border bg-white pl-11 pr-4 text-sm outline-none transition-colors focus:border-primary"
        />
      </div>
    </div>
  );
}

function OptionCard({
  active,
  title,
  description,
  price,
  onClick,
}: {
  active: boolean;
  title: string;
  description: string;
  price: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-2xl border p-5 text-left transition-all duration-300 ${
        active
          ? "border-primary bg-primary/10 ring-2 ring-primary/20"
          : "border-border bg-white hover:border-primary/40"
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="font-bold text-dark">{title}</h3>
          <p className="mt-1 text-sm text-muted">{description}</p>
        </div>

        <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-primary">
          {price}
        </span>
      </div>
    </button>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between text-muted">
      <span>{label}</span>
      <span className="font-semibold text-dark">{value}</span>
    </div>
  );
}

function TrustBox({
  icon: Icon,
  title,
  text,
}: {
  icon: React.ElementType;
  title: string;
  text: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-border p-4">
      <Icon size={20} className="text-primary" />
      <div>
        <p className="font-semibold text-dark">{title}</p>
        <p className="text-sm text-muted">{text}</p>
      </div>
    </div>
  );
}