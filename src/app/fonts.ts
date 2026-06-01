import { Playfair_Display, Inter } from "next/font/google";

/** Headings — titles, hero, section names */
export const fontHeading = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-heading",
  display: "swap",
});

/** Body & details — paragraphs, prices, labels, nav */
export const fontBody = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const fontVariables = `${fontHeading.variable} ${fontBody.variable}`;
