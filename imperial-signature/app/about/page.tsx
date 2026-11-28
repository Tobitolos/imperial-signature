import type { Metadata } from "next";
import { BrandLogo } from "@/components/brand-logo";
import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  title: "About",
  description: brand.mission,
};

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-3xl px-5 py-16 md:px-8">
      <BrandLogo className="logo-glow h-28 w-auto" />
      <p className="mt-8 text-[11px] tracking-[0.28em] text-gold uppercase">{brand.category}</p>
      <h1 className="mt-4 font-display text-5xl text-cream md:text-6xl">{brand.name}</h1>
      <p className="mt-6 font-display text-3xl italic text-gold-bright">{brand.slogan}</p>
      <p className="mt-4 font-display text-2xl text-cream">{brand.tagline}</p>
      <p className="mt-3 text-sm tracking-[0.08em] text-gold uppercase">{brand.taglineFr}</p>

      <section className="mt-14 space-y-6 text-base leading-8 text-muted">
        <p>{brand.positioning}</p>
        <p>
          Clothing is a unisex house line — fashion for all, finished in black and gold. Perfumes
          are luxury fragrances we present with premium quality and timeless style. Sample SKUs
          stand in until live inventory is confirmed.
        </p>
      </section>

      <section className="mt-14 grid gap-6 sm:grid-cols-2">
        {brand.pillars.map((pillar) => (
          <div key={pillar.id} className="border border-[var(--line)] p-6">
            <p className="text-[11px] tracking-[0.22em] text-gold uppercase">{pillar.label}</p>
          </div>
        ))}
      </section>

      <section className="mt-14 grid gap-8 md:grid-cols-2">
        <div className="border border-[var(--line)] p-6">
          <h2 className="text-[11px] tracking-[0.22em] text-gold uppercase">Vision</h2>
          <p className="mt-4 leading-8 text-cream">{brand.vision}</p>
        </div>
        <div className="border border-[var(--line)] p-6">
          <h2 className="text-[11px] tracking-[0.22em] text-gold uppercase">Mission</h2>
          <p className="mt-4 leading-8 text-cream">{brand.mission}</p>
        </div>
      </section>
    </article>
  );
}
