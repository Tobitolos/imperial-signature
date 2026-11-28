import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { SampleNotice } from "@/components/sample-notice";
import { brand, channels } from "@/lib/brand";
import { featuredProducts } from "@/lib/catalog";

export default function HomePage() {
  const featured = featuredProducts();

  return (
    <div>
      <section className="relative overflow-hidden border-b border-[var(--line)] bg-ink">
        <div className="mx-auto max-w-3xl px-5 py-8 md:px-8 md:py-12">
          <Image
            src="/brand/banner.jpg"
            alt={`${brand.name} — ${brand.category}. ${brand.slogan}. ${brand.taglineFr}`}
            width={1214}
            height={1295}
            className="mx-auto h-auto w-full"
            priority
          />
        </div>
      </section>

      <section className="border-b border-[var(--line)] bg-ink-2">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 sm:grid-cols-2 lg:grid-cols-4 md:px-8">
          {brand.pillars.map((pillar) => (
            <p
              key={pillar.id}
              className="border-t border-gold/40 pt-4 text-center text-[11px] tracking-[0.22em] text-gold uppercase"
            >
              {pillar.label}
            </p>
          ))}
        </div>
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-8 gap-y-3 px-5 pb-10 text-sm md:px-8">
          {channels.map((channel) => (
            <a
              key={channel.id}
              href={channel.href}
              className="text-cream/85 hover:text-gold"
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
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link href="/clothing" className="btn-gold">
            Unisex clothings
          </Link>
          <Link href="/fragrances" className="btn-ghost">
            Luxury fragrances
          </Link>
        </div>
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
