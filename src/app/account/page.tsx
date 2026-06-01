"use client";

import { useState } from "react";
import type { ElementType, FormEvent } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  CheckCircle,
  Eye,
  EyeOff,
  Heart,
  Home,
  Lock,
  Mail,
  Package,
  Shield,
  ShoppingBag,
  Sparkles,
  Truck,
  User,
} from "lucide-react";

export default function AccountPage() {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [showPassword, setShowPassword] = useState(false);
  const [success, setSuccess] = useState(false);

  const isSignIn = mode === "signin";

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSuccess(true);
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#f8f5ef] text-dark">
      <section className="relative px-4 pb-16 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pb-24 lg:pt-36">
        {/* Background glow */}
        <div className="pointer-events-none absolute left-[-220px] top-[-220px] h-[520px] w-[520px] rounded-full bg-white blur-3xl" />
        <div className="pointer-events-none absolute right-[-220px] top-24 h-[560px] w-[560px] rounded-full bg-primary/15 blur-3xl" />
        <div className="pointer-events-none absolute bottom-[-260px] left-1/3 h-[520px] w-[520px] rounded-full bg-white/80 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <div className="grid overflow-hidden rounded-[2.8rem] bg-white/60 shadow-[0_35px_100px_rgba(20,16,12,0.12)] ring-1 ring-black/5 backdrop-blur-xl lg:grid-cols-[1.08fr_520px]">
            {/* LEFT PANEL */}
            <motion.div
              initial={{ opacity: 0, x: -28 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55 }}
              className="relative hidden min-h-[720px] overflow-hidden bg-dark p-10 text-white lg:block"
            >
              <AnimatedDecorBackground />

              <div className="relative z-10 flex h-full flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-[0.24em] text-primary backdrop-blur">
                    <Sparkles size={15} />
                    Soho House Account
                  </div>

                  <h1 className="mt-8 max-w-2xl font-heading text-6xl font-bold leading-tight tracking-tight">
                    Your premium home shopping space.
                  </h1>

                  <p className="mt-6 max-w-xl text-base leading-8 text-white/70">
                    Sign in to manage orders, save favourite decor products,
                    track deliveries, and enjoy a smoother checkout experience.
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <GlassStat icon={Package} title="Orders" text="Track easily" />
                  <GlassStat icon={Heart} title="Wishlist" text="Save items" />
                  <GlassStat icon={Truck} title="Delivery" text="Fast updates" />
                </div>
              </div>
            </motion.div>

            {/* RIGHT PANEL */}
            <motion.div
              initial={{ opacity: 0, x: 28 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="relative overflow-hidden bg-[#fbf8f2] p-5 sm:p-8 lg:p-10"
            >
              <div className="pointer-events-none absolute right-[-120px] top-[-120px] h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
              <div className="pointer-events-none absolute bottom-[-120px] left-[-120px] h-72 w-72 rounded-full bg-white blur-3xl" />

              {/* Mobile header */}
              <div className="relative z-10 mb-7 lg:hidden">
                <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-primary">
                  <Sparkles size={14} />
                  Soho House
                </div>

                <h1 className="mt-5 font-heading text-4xl font-bold leading-tight text-dark">
                  Premium shopping starts here.
                </h1>

                <p className="mt-3 text-sm leading-7 text-muted">
                  Track orders, save favourites, and checkout faster.
                </p>
              </div>

              <div className="relative z-10 flex min-h-full items-center justify-center">
                <div className="w-full max-w-md">
                  {/* Trust row */}
                  <div className="mb-5 grid grid-cols-3 gap-3">
                    <TrustItem icon={Shield} label="Secure" />
                    <TrustItem icon={ShoppingBag} label="Orders" />
                    <TrustItem icon={Home} label="Decor" />
                  </div>

                  <div className="overflow-hidden rounded-[2.4rem] border border-white/80 bg-white/90 p-5 shadow-2xl shadow-black/5 ring-1 ring-black/5 backdrop-blur-xl sm:p-7">
                    {/* Toggle */}
                    <div className="mb-8 grid grid-cols-2 rounded-full bg-[#eee7dc] p-1.5">
                      <button
                        type="button"
                        onClick={() => setMode("signin")}
                        className={`rounded-full px-4 py-3 text-sm font-black transition-all duration-300 ${
                          isSignIn
                            ? "bg-dark text-white shadow-lg"
                            : "text-muted hover:text-dark"
                        }`}
                      >
                        Sign In
                      </button>

                      <button
                        type="button"
                        onClick={() => setMode("signup")}
                        className={`rounded-full px-4 py-3 text-sm font-black transition-all duration-300 ${
                          !isSignIn
                            ? "bg-dark text-white shadow-lg"
                            : "text-muted hover:text-dark"
                        }`}
                      >
                        Register
                      </button>
                    </div>

                    <AnimatePresence mode="wait">
                      <motion.div
                        key={mode}
                        initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
                        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        exit={{ opacity: 0, y: -18, filter: "blur(6px)" }}
                        transition={{ duration: 0.28 }}
                      >
                        <div className="mb-7">
                          <p className="mb-2 text-xs font-black uppercase tracking-[0.24em] text-primary">
                            {isSignIn ? "Welcome Back" : "New Customer"}
                          </p>

                          <h2 className="font-heading text-4xl font-bold text-dark">
                            {isSignIn ? "Login securely" : "Create account"}
                          </h2>

                          <p className="mt-3 text-sm leading-6 text-muted">
                            {isSignIn
                              ? "Access your orders, wishlist, and saved shopping details."
                              : "Create your profile for faster checkout and order tracking."}
                          </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-5">
                          {!isSignIn && (
                            <InputBox
                              icon={User}
                              label="Full Name"
                              placeholder="Enter your full name"
                              required
                            />
                          )}

                          <InputBox
                            icon={Mail}
                            label="Email Address"
                            type="email"
                            placeholder="example@email.com"
                            required
                          />

                          <PasswordBox
                            label="Password"
                            placeholder="Enter password"
                            showPassword={showPassword}
                            setShowPassword={setShowPassword}
                          />

                          {!isSignIn && (
                            <PasswordBox
                              label="Confirm Password"
                              placeholder="Confirm password"
                              showPassword={showPassword}
                              setShowPassword={setShowPassword}
                              hideToggle
                            />
                          )}

                          <div className="flex items-center justify-between gap-4 text-sm">
                            <label className="flex cursor-pointer items-center gap-2 text-muted">
                              <input
                                type="checkbox"
                                className="h-4 w-4 rounded border-black/20 accent-current"
                              />
                              Remember me
                            </label>

                            {isSignIn && (
                              <Link
                                href="/forgot-password"
                                className="font-bold text-primary transition-colors hover:text-dark"
                              >
                                Forgot?
                              </Link>
                            )}
                          </div>

                          <button
                            type="submit"
                            className="group flex w-full items-center justify-center gap-2 rounded-full bg-dark px-7 py-4 text-sm font-black uppercase tracking-[0.14em] text-white shadow-xl shadow-black/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary"
                          >
                            {isSignIn ? "Sign In" : "Create Account"}
                            <ArrowRight
                              size={18}
                              className="transition-transform group-hover:translate-x-1"
                            />
                          </button>
                        </form>

                        <div className="my-7 flex items-center gap-4">
                          <div className="h-px flex-1 bg-black/10" />
                          <span className="text-xs font-black uppercase tracking-[0.2em] text-muted">
                            or
                          </span>
                          <div className="h-px flex-1 bg-black/10" />
                        </div>

                        <button
                          type="button"
                          className="flex w-full items-center justify-center gap-3 rounded-full border border-black/10 bg-[#f8f5ef] px-7 py-4 font-bold text-dark transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/30 hover:bg-primary/10"
                        >
                          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-xs font-black text-primary shadow-sm">
                            G
                          </span>
                          Continue with Google
                        </button>

                        <p className="mt-6 text-center text-sm text-muted">
                          {isSignIn
                            ? "Don’t have an account?"
                            : "Already have an account?"}{" "}
                          <button
                            type="button"
                            onClick={() =>
                              setMode(isSignIn ? "signup" : "signin")
                            }
                            className="font-black text-primary transition-colors hover:text-dark"
                          >
                            {isSignIn ? "Create one" : "Sign in"}
                          </button>
                        </p>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Success Modal */}
      <AnimatePresence>
        {success && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 px-5 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 18 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 18 }}
              className="max-w-md rounded-[2rem] bg-[#fbf8f2] p-8 text-center shadow-2xl"
            >
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <CheckCircle size={34} className="text-primary" />
              </div>

              <h2 className="font-heading text-3xl font-bold text-dark">
                {isSignIn ? "Signed In Successfully" : "Account Created"}
              </h2>

              <p className="mt-3 text-sm leading-7 text-muted">
                This is a frontend UI demo. Connect it to your authentication
                backend when ready.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/"
                  className="flex-1 rounded-full bg-dark px-6 py-3 font-bold text-white transition-colors hover:bg-primary"
                >
                  Back Home
                </Link>

                <button
                  type="button"
                  onClick={() => setSuccess(false)}
                  className="flex-1 rounded-full border border-black/10 bg-white px-6 py-3 font-bold text-dark transition-colors hover:bg-[#f8f5ef]"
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

function AnimatedDecorBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[#17130f]" />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(194,139,51,0.35),transparent_18%),radial-gradient(circle_at_75%_25%,rgba(255,255,255,0.12),transparent_20%),radial-gradient(circle_at_50%_80%,rgba(194,139,51,0.18),transparent_30%)]" />

      <motion.div
        animate={{ y: [0, -18, 0], rotate: [0, 4, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-20 top-20 h-44 w-44 rounded-full bg-primary/25 blur-sm"
      />

      <motion.div
        animate={{ y: [0, 18, 0], rotate: [0, -4, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-16 top-28 h-32 w-32 rounded-full bg-white/10"
      />

      <motion.div
        animate={{ x: [0, 20, 0], y: [0, -8, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-28 right-24 h-32 w-56 rounded-[2rem] border border-white/10 bg-white/10 backdrop-blur-xl"
      />

      <motion.div
        animate={{ x: [0, -16, 0], y: [0, 12, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-44 left-20 h-24 w-44 rounded-[2rem] border border-primary/20 bg-primary/15 backdrop-blur-xl"
      />

      <div className="absolute bottom-0 left-0 right-0 h-56 bg-gradient-to-t from-black/80 to-transparent" />
    </div>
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
      <label className="mb-2 block text-sm font-bold text-dark">{label}</label>

      <div className="relative">
        <Icon
          size={17}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
        />

        <input
          type={type}
          required={required}
          placeholder={placeholder}
          className="h-14 w-full rounded-2xl border border-black/10 bg-[#fbf8f2] pl-11 pr-4 text-sm outline-none transition-all duration-300 placeholder:text-muted/70 focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10"
        />
      </div>
    </div>
  );
}

function PasswordBox({
  label,
  placeholder,
  showPassword,
  setShowPassword,
  hideToggle = false,
}: {
  label: string;
  placeholder: string;
  showPassword: boolean;
  setShowPassword: (value: boolean) => void;
  hideToggle?: boolean;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-bold text-dark">{label}</label>

      <div className="relative">
        <Lock
          size={17}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
        />

        <input
          type={showPassword ? "text" : "password"}
          required
          placeholder={placeholder}
          className="h-14 w-full rounded-2xl border border-black/10 bg-[#fbf8f2] pl-11 pr-12 text-sm outline-none transition-all duration-300 placeholder:text-muted/70 focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10"
        />

        {!hideToggle && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-muted transition-colors hover:text-dark"
            aria-label="Toggle password visibility"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
    </div>
  );
}

function TrustItem({ icon: Icon, label }: { icon: ElementType; label: string }) {
  return (
    <div className="flex items-center justify-center gap-2 rounded-2xl bg-white/80 px-3 py-3 text-xs font-bold text-muted shadow-sm ring-1 ring-black/5">
      <Icon size={15} className="text-primary" />
      {label}
    </div>
  );
}

function GlassStat({
  icon: Icon,
  title,
  text,
}: {
  icon: ElementType;
  title: string;
  text: string;
}) {
  return (
    <div className="rounded-[1.6rem] bg-white/10 p-5 backdrop-blur-xl ring-1 ring-white/10">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10">
        <Icon size={22} className="text-primary" />
      </div>

      <h3 className="font-bold text-white">{title}</h3>
      <p className="mt-1 text-xs leading-5 text-white/60">{text}</p>
    </div>
  );
}