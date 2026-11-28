import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { brand, channels, contact } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Contact",
  description: `WhatsApp or call ${brand.name} on ${contact.phone}.`,
};

export default function ContactPage() {
  return (
    <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-2 md:px-8">
      <div>
        <p className="text-[11px] tracking-[0.28em] text-gold uppercase">{brand.category}</p>
        <h1 className="mt-4 font-display text-5xl text-cream">Contact</h1>
        <p className="mt-6 leading-8 text-muted">
          For orders, payment verification, cancellations or complaints, WhatsApp or call us with
          your order reference, payment date, amount and transaction identification.
        </p>
        <dl className="mt-10 space-y-4 text-sm">
          {channels.map((channel) => (
            <div key={channel.id}>
              <dt className="text-[11px] tracking-[0.18em] text-gold uppercase">{channel.label}</dt>
              <dd className="mt-1">
                <a
                  href={channel.href}
                  className="text-cream hover:text-gold"
                  target={channel.href.startsWith("http") ? "_blank" : undefined}
                  rel={channel.href.startsWith("http") ? "noreferrer" : undefined}
                >
                  {channel.value}
                </a>
              </dd>
            </div>
          ))}
          <div>
            <dt className="text-[11px] tracking-[0.18em] text-gold uppercase">Studio</dt>
            <dd className="mt-1 text-cream">{contact.city}</dd>
          </div>
        </dl>
        <p className="mt-8 text-xs leading-6 text-gold-bright">
          We will never ask for a PIN, password or OTP.
        </p>
      </div>
      <div className="border border-[var(--line)] bg-ink-2 p-6">
        <h2 className="font-display text-3xl text-cream">Write to the house</h2>
        <p className="mt-3 text-sm text-muted">
          Fastest reply is on WhatsApp. Payment disputes can also be taken to the FCCPC, your bank,
          or a competent court.
        </p>
        <a href={contact.whatsappHref} className="btn-gold mt-6 inline-flex" target="_blank" rel="noreferrer">
          Chat on WhatsApp
        </a>
        <div className="mt-8">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
