import type { Metadata } from "next";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import Script from "next/script";
import { Suspense } from "react";
import { CartProvider } from "@/components/cart-provider";
import { ScrollToTop } from "@/components/scroll-to-top";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { brand } from "@/lib/brand";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: `${brand.name} · ${brand.slogan}`,
    template: `%s · ${brand.name}`,
  },
  description: `${brand.category}. ${brand.tagline} ${brand.taglineFr}`,
  openGraph: {
    title: `${brand.name} · ${brand.slogan}`,
    description: brand.positioning,
    images: ["/brand/logo.png"],
  },
};

const themeScript = `(function(){try{var t=localStorage.getItem("is-theme");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t);}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-theme="dark"
      className={`${outfit.variable} ${cormorant.variable} h-full`}
    >
      <body className="flex min-h-full flex-col bg-ink font-sans text-cream antialiased">
        <Script id="is-theme" strategy="beforeInteractive">
          {themeScript}
        </Script>
        <CartProvider>
          <Suspense fallback={null}>
            <SiteHeader />
          </Suspense>
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <ScrollToTop />
        </CartProvider>
      </body>
    </html>
  );
}
