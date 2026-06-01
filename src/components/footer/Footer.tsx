import { ArrowUp } from "lucide-react";
import MainFooter from "./MainFooter";
import FooterBrandReveal from "./FooterBrandReveal";

export default function Footer() {
  return (
    <footer className="footer-reveal relative mt-auto bg-white">
      {/* Main footer stays above */}
      <div className="footer-reveal__main relative z-20 bg-white">
        <MainFooter />
      </div>

      {/* Brand reveal comes underneath */}
      <FooterBrandReveal />

      <a
        href="#top"
        className="fixed bottom-24 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-dark text-white shadow-lg transition hover:bg-primary md:bottom-6"
        aria-label="Back to top"
      >
        <ArrowUp size={20} />
      </a>
    </footer>
  );
}