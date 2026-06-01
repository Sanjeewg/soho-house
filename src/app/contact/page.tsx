"use client";

import { useState } from "react";
import type { ElementType, FormEvent } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  User,
  MessageSquare,
  ChevronRight,
  CheckCircle2,
  ShieldCheck,
  Truck,
  Headphones,
  Sparkles,
} from "lucide-react";

const contactCards = [
  {
    icon: Phone,
    title: "Call Us",
    value: "+64 000 000 000",
    text: "Speak with our support team.",
  },
  {
    icon: Mail,
    title: "Email Us",
    value: "support@yourstore.com",
    text: "We usually reply within 24 hours.",
  },
  {
    icon: MapPin,
    title: "Visit Store",
    value: "Queenstown, New Zealand",
    text: "Premium home and kitchen essentials.",
  },
];

const supportItems = [
  {
    icon: ShieldCheck,
    title: "Warranty Support",
    text: "Need help with your product warranty or replacement?",
  },
  {
    icon: Truck,
    title: "Delivery Questions",
    text: "Track orders, shipping times, and delivery updates.",
  },
  {
    icon: Headphones,
    title: "Product Advice",
    text: "Ask us before buying. We will help you choose the right product.",
  },
];

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#f8f5ef] pb-28 text-dark md:pb-0">
      {/* HERO */}
      <section className="relative overflow-hidden px-4 pb-12 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pb-16 lg:pt-36">
        <div className="pointer-events-none absolute left-[-160px] top-[-160px] h-[360px] w-[360px] rounded-full bg-white blur-3xl" />
        <div className="pointer-events-none absolute bottom-[-180px] right-[-160px] h-[420px] w-[420px] rounded-full bg-primary/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mx-auto max-w-3xl text-center"
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-primary shadow-sm backdrop-blur">
              <Sparkles size={14} />
              Contact Support
            </div>

            <h1 className="font-heading text-4xl font-bold leading-tight tracking-tight text-dark sm:text-5xl lg:text-6xl">
              We’re Here to Help
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-muted sm:text-lg">
              Have a question about products, delivery, warranty, or your order?
              Send us a message and our team will get back to you.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CONTACT CARDS */}
      <section className="px-4 pb-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {contactCards.map((card, index) => {
              const Icon = card.icon;

              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08 }}
                  className="group rounded-[1.7rem] border border-black/5 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 transition-transform duration-300 group-hover:scale-110">
                    <Icon size={24} className="text-primary" />
                  </div>

                  <h3 className="text-xl font-bold text-dark">{card.title}</h3>

                  <p className="mt-2 break-words font-semibold text-primary">
                    {card.value}
                  </p>

                  <p className="mt-2 text-sm leading-6 text-muted">
                    {card.text}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* MAIN CONTACT AREA */}
      <section className="px-4 pb-14 sm:px-6 lg:px-8 lg:pb-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_420px]">
            {/* FORM */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-[2rem] border border-black/5 bg-white p-5 shadow-sm sm:p-8"
            >
              <div className="mb-8">
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                  Send Message
                </p>

                <h2 className="font-heading text-3xl font-bold text-dark sm:text-4xl">
                  Let’s Talk
                </h2>

                <p className="mt-3 max-w-xl text-sm leading-7 text-muted sm:text-base">
                  Fill out the form below and we’ll contact you as soon as
                  possible.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <InputBox
                    icon={User}
                    label="First Name"
                    placeholder="Enter first name"
                    required
                  />

                  <InputBox
                    icon={User}
                    label="Last Name"
                    placeholder="Enter last name"
                    required
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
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
                  />
                </div>

                <InputBox
                  icon={MessageSquare}
                  label="Subject"
                  placeholder="Product enquiry, order support, warranty..."
                  required
                />

                <div>
                  <label className="mb-2 block text-sm font-semibold text-dark">
                    Message
                  </label>

                  <textarea
                    rows={6}
                    required
                    placeholder="Write your message here..."
                    className="w-full resize-none rounded-2xl border border-border bg-white px-4 py-4 text-sm outline-none transition-all duration-300 focus:border-primary focus:ring-4 focus:ring-primary/10"
                  />
                </div>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 font-bold text-white shadow-lg shadow-primary/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-dark sm:w-fit"
                >
                  <Send size={18} />
                  Send Message
                </button>
              </form>
            </motion.div>

            {/* RIGHT SIDE */}
            <div className="space-y-6">
              {/* STORE INFO */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 }}
                className="rounded-[2rem] bg-dark p-6 text-white shadow-xl sm:p-8"
              >
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                  Store Details
                </p>

                <h2 className="font-heading text-3xl font-bold">
                  Premium Home Store
                </h2>

                <p className="mt-3 text-sm leading-7 text-white/70 sm:text-base">
                  Quality appliances and stylish home essentials for modern
                  living.
                </p>

                <div className="mt-7 space-y-4">
                  <InfoRow icon={MapPin} text="Queenstown, New Zealand" />
                  <InfoRow icon={Mail} text="support@yourstore.com" />
                  <InfoRow icon={Phone} text="+64 000 000 000" />
                  <InfoRow icon={Clock} text="Mon - Sat: 9:00 AM - 6:00 PM" />
                </div>
              </motion.div>

              {/* QUICK SUPPORT */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.14 }}
                className="rounded-[2rem] border border-black/5 bg-white p-5 shadow-sm sm:p-8"
              >
                <h3 className="text-2xl font-bold text-dark">Quick Support</h3>

                <div className="mt-6 space-y-4">
                  {supportItems.map((item) => {
                    const Icon = item.icon;

                    return (
                      <Link
                        key={item.title}
                        href="/contact"
                        className="group flex items-center gap-4 rounded-2xl border border-border p-4 transition-all duration-300 hover:border-primary/40 hover:bg-[#f8f5ef]"
                      >
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                          <Icon size={21} className="text-primary" />
                        </div>

                        <div className="min-w-0 flex-1">
                          <h4 className="font-bold text-dark">{item.title}</h4>
                          <p className="mt-1 text-sm leading-6 text-muted">
                            {item.text}
                          </p>
                        </div>

                        <ChevronRight
                          size={20}
                          className="shrink-0 text-muted transition-transform group-hover:translate-x-1 group-hover:text-primary"
                        />
                      </Link>
                    );
                  })}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* MAP PLACEHOLDER */}
      <section className="px-4 pb-32 sm:px-6 lg:px-8 lg:pb-24">
        <div className="mx-auto max-w-7xl">
          <div className="overflow-hidden rounded-[2rem] border border-black/5 bg-white p-3 shadow-sm sm:p-4">
            <div className="flex min-h-[300px] items-center justify-center rounded-[1.5rem] bg-[#efe9df] text-center sm:min-h-[360px]">
              <div className="max-w-md px-5">
                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-sm">
                  <MapPin size={30} className="text-primary" />
                </div>

                <h3 className="text-2xl font-bold text-dark">
                  Store Location
                </h3>

                <p className="mt-3 text-sm leading-7 text-muted sm:text-base">
                  Add your Google Maps iframe here when your store address is
                  ready.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SUCCESS POPUP */}
      <AnimatePresence>
        {sent && (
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
              className="w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-2xl"
            >
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <CheckCircle2 size={34} className="text-primary" />
              </div>

              <h2 className="text-2xl font-bold text-dark">
                Message Sent Successfully
              </h2>

              <p className="mt-3 text-muted">
                Thank you for contacting us. Our team will reply to you soon.
              </p>

              <button
                type="button"
                onClick={() => setSent(false)}
                className="mt-6 rounded-full bg-dark px-7 py-3 font-semibold text-white transition-colors hover:bg-primary"
              >
                Close
              </button>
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
  icon: ElementType;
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
          className="h-12 w-full rounded-full border border-border bg-white pl-11 pr-4 text-sm outline-none transition-all duration-300 focus:border-primary focus:ring-4 focus:ring-primary/10"
        />
      </div>
    </div>
  );
}

function InfoRow({ icon: Icon, text }: { icon: ElementType; text: string }) {
  return (
    <div className="flex items-center gap-3 text-white/80">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10">
        <Icon size={18} className="text-primary" />
      </div>
      <span className="break-words text-sm">{text}</span>
    </div>
  );
}