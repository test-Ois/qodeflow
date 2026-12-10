import type { Metadata } from "next";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import SmoothScroll from "../components/SmoothScroll";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Qodeflow Technologies | Engineering What’s Next", template: "%s | Qodeflow" },
  description: "We design, build and scale digital products, custom software and intelligent business solutions",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <SmoothScroll>
          <SiteHeader />
          {children}
          <SiteFooter />
        </SmoothScroll>
      </body>
    </html>
  );
}
