import Link from "next/link";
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
    <footer className="mt-auto border-t border-[var(--line)] bg-ink-2">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3 md:px-8">
        <div>
          <BrandLogo className="h-16 w-auto" />
          <p className="mt-4 font-display text-2xl tracking-[0.16em] text-cream uppercase">
            {brand.name}
          </p>
          <p className="mt-2 text-[11px] tracking-[0.18em] text-gold uppercase">{brand.category}</p>
          <p className="mt-3 font-display text-xl italic text-gold-bright">{brand.slogan}</p>
          <p className="mt-3 max-w-sm text-sm leading-7 text-muted">{brand.taglineFr}</p>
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
                <a href={channel.href} className="text-cream/85 hover:text-gold" target={channel.href.startsWith("http") ? "_blank" : undefined} rel={channel.href.startsWith("http") ? "noreferrer" : undefined}>
                  <span className="text-muted">{channel.label}: </span>
                  {channel.value}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-[var(--line)] px-5 py-5 text-center text-[11px] tracking-[0.16em] text-muted uppercase md:px-8">
        {brand.name} · {brand.category} · Nigeria · Consumer rights reserved, including FCCPC
      </div>
    </footer>
  );
}
