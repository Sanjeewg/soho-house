import Image from "next/image";
import Link from "next/link";

type LogoProps = {
  className?: string;
  height?: number;
};

export default function Logo({ className = "", height = 80 }: LogoProps) {
  return (
    <Link href="/" className={`inline-flex shrink-0 items-center ${className}`}>
      <Image
        src="/images/logo/logo.png"
        alt="SOHO House"
        width={Math.round(height * 2.2)}
        height={height}
        priority
        className="h-auto w-auto max-h-[52px] object-contain object-left"
        style={{ maxHeight: height }}
      />
    </Link>
  );
}
