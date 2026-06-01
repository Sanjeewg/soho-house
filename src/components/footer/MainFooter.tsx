import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Heart, Mail } from "lucide-react";

const footerLinks = [
  { label: "About", href: "/about" },
  { label: "Products", href: "/product" },
  { label: "Categories", href: "/categories" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

const socialLinks = [
  { label: "Facebook", href: "#" },
  { label: "Instagram", href: "#" },
  { label: "TikTok", href: "#" },
  { label: "YouTube", href: "#" },
];

export default function MainFooter() {
  return (
    <div className="relative z-20 border-b border-border bg-white ">
      <div className="mx-auto max-w-7xl px-5 py-14 md:px-6 md:py-10">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr]">
          {/* Left side */}
          <div>
            <div className="grid gap-8 md:grid-cols-[180px_1fr]">
              <div className="relative h-[180px] w-[180px] overflow-hidden bg-soft-gray">
                <Image
                  src="/images/footer/footer-room.jpg"
                  alt="SOHO House interior"
                  fill
                  className="object-cover transition duration-700 hover:scale-110"
                />
              </div>

              <div>
                <h2 className="font-heading max-w-xl text-4xl font-bold leading-tight tracking-tight text-dark md:text-5xl">
                  Let’s Bring Your Home to Life.
                </h2>

                <p className="mt-6 max-w-md text-base leading-7 text-muted">
                  Have a question or ready to upgrade your home? We are here to
                  help you choose the right appliances for modern living.
                </p>
              </div>
            </div>

            <div className="mt-12 grid gap-8 text-base text-dark md:grid-cols-3 md:text-lg">
              <div>
                <p>150 Garden Center,</p>
                <p>London 1QZ</p>
                <p className="mt-4">+123456789</p>
              </div>

              <div>
                <a
                  href="mailto:support@sohohouse.com"
                  className="transition hover:text-primary"
                >
                  support@sohohouse.com
                </a>
              </div>

              <div>
                <a
                  href="/contact"
                  className="inline-flex h-9 w-9 items-center justify-center bg-primary text-white transition hover:bg-dark"
                  aria-label="Contact SOHO House"
                >
                  <Mail size={16} />
                </a>
              </div>
            </div>
          </div>

          {/* Right side */}
          <div className="grid gap-10 md:grid-cols-2">
            <nav className="space-y-5">
              {footerLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block text-lg font-medium text-dark transition hover:text-primary"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <nav className="space-y-5">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="flex items-center gap-2 text-lg font-medium text-dark transition hover:text-primary"
                  target="_blank"
                  rel="noreferrer"
                >
                  {link.label}
                  <ArrowUpRight size={16} />
                </a>
              ))}
            </nav>

            <div className="md:col-span-2 md:mt-12">
              <p className="flex items-center gap-2 text-lg text-dark">
                Design by SOHO House
                <Heart size={18} className="fill-sale text-sale" />
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}