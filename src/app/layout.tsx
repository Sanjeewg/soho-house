import type { Metadata } from "next";
import Header from "@/components/header";
import { Footer, MobileFooter } from "@/components/footer";
import { fontVariables } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "SOHO House | Premium Home Appliances",
  description:
    "Shop premium home appliances — kitchen, laundry, cooling, and cleaning at SOHO House.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      id="top"
      className={`${fontVariables} h-full scroll-smooth`}
    >
      <body className="flex min-h-full flex-col bg-white font-body text-slate-800 antialiased">
        <Header />
        <main className="relative z-10 flex-1 bg-white">
          {children}
        </main>
        {/* Desktop footer */}
        <Footer />
        {/* Mobile bottom footer */}
        <MobileFooter />
      </body>
    </html>
  );
}