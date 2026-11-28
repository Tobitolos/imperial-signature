import Link from "next/link";
import { BackToTop } from "@/components/back-to-top";
import { BrandLogo } from "@/components/brand-logo";
import { brand, channels, contact } from "@/lib/brand";

const footerNav = [
  { href: "/clothing", label: "Clothings" },
  { href: "/fragrances", label: "Perfumes" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/payment-policy", label: "Payment policy" },
  { href: "/returns", label: "Returns & refunds" },
] as const;

export function SiteFooter() {
  return (
    <footer id="page-end" className="mt-auto border-t border-[var(--line)] bg-ink-2">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3 md:px-8">
        <div>
          <BrandLogo className="h-20 w-auto" />
          <p className="mt-4 text-[11px] tracking-[0.18em] text-gold uppercase">{brand.category}</p>
          <p className="mt-3 font-display text-xl italic text-gold-bright">{brand.slogan}</p>
        </div>
        <div>
          <p className="text-[11px] tracking-[0.22em] text-gold uppercase">House</p>
          <ul className="mt-4 space-y-2">
            {footerNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm text-cream/85 hover:text-gold">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-[11px] tracking-[0.22em] text-gold uppercase">{contact.city}</p>
          <ul className="mt-4 space-y-2 text-sm">
            {channels.map((channel) => (
              <li key={channel.id}>
                <a
                  href={channel.href}
                  className="text-cream/85 hover:text-gold"
                  target={channel.href.startsWith("http") ? "_blank" : undefined}
                  rel={channel.href.startsWith("http") ? "noreferrer" : undefined}
                >
                  <span className="text-muted">{channel.label}: </span>
                  {channel.value}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="gold-rule" />
      <div className="flex flex-col items-center gap-3 px-5 py-8 text-center md:px-8">
        <p className="text-[11px] tracking-[0.22em] text-gold uppercase">End of page</p>
        <p className="max-w-lg text-sm leading-7 text-muted">
          {brand.name} · {brand.taglineFr}
        </p>
        <BackToTop />
      </div>
    </footer>
  );
}
