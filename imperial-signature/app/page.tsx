import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";
import { ProductCard } from "@/components/product-card";
import { SampleNotice } from "@/components/sample-notice";
import { brand, channels } from "@/lib/brand";
import { featuredProducts } from "@/lib/catalog";

export default function HomePage() {
  const featured = featuredProducts();

  return (
    <div>
      <section className="relative overflow-hidden border-b border-[var(--line)]">
        <div className="hero-glow pointer-events-none absolute inset-0" />
        <div className="relative mx-auto flex max-w-4xl flex-col items-center px-5 py-20 text-center md:px-8 md:py-28">
          <BrandLogo className="logo-glow h-40 w-auto md:h-56" priority />
          <p className="fade-up mt-8 text-[11px] tracking-[0.32em] text-gold uppercase">
            {brand.category}
          </p>
          <h1 className="fade-up-delay mt-5 font-display text-5xl italic leading-none text-cream md:text-7xl">
            {brand.slogan}
          </h1>
          <p className="fade-up-late mt-6 max-w-xl text-base leading-8 text-muted md:text-lg">
            {brand.tagline}
          </p>
          <p className="fade-up-late mt-3 text-sm tracking-[0.12em] text-gold uppercase">
            {brand.taglineFr}
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href="/clothing" className="btn-gold">
              Unisex clothings
            </Link>
            <Link href="/fragrances" className="btn-ghost">
              Luxury fragrances
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-[var(--line)] bg-ink-2">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:grid-cols-2 lg:grid-cols-4 md:px-8">
          {brand.pillars.map((pillar, index) => (
            <p
              key={pillar.id}
              className="fade-up border-t border-gold/40 pt-5 text-center text-[11px] tracking-[0.22em] text-gold uppercase"
              style={{ animationDelay: `${index * 80}ms` }}
            >
              {pillar.label}
            </p>
          ))}
        </div>
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-8 gap-y-3 px-5 pb-12 text-sm md:px-8">
          {channels.map((channel) => (
            <a
              key={channel.id}
              href={channel.href}
              className="text-cream/85 transition hover:text-gold"
              target={channel.href.startsWith("http") ? "_blank" : undefined}
              rel={channel.href.startsWith("http") ? "noreferrer" : undefined}
            >
              <span className="text-[11px] tracking-[0.16em] text-gold uppercase">{channel.label}</span>
              <span className="ml-2">{channel.value}</span>
            </a>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8">
        <SampleNotice />
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-24 md:px-8">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] tracking-[0.24em] text-gold uppercase">{brand.slogan}</p>
            <h2 className="mt-2 font-display text-4xl text-cream">The sample edit</h2>
          </div>
          <Link href="/clothing" className="hidden text-xs tracking-[0.18em] text-gold uppercase sm:inline">
            View clothings
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
