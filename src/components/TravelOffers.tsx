import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const offers = [
  { title: "30% off", detail: "Book a full package" },
  { title: "10% off", detail: "Book at least one month before your trip" },
  { title: "Travel agent discount", detail: "Ask for special rates for your clients or groups" },
];

export default function TravelOffers() {
  return (
    <section id="travel-offers" aria-labelledby="travel-offers-title" className="scroll-mt-24 bg-[#4C3025] px-6 py-14 text-[#FFFEFA] sm:px-10 sm:py-20">
      <div className="mx-auto max-w-[1220px]">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <h2 id="travel-offers-title" className="font-[var(--font-cormorant)] text-4xl font-semibold sm:text-5xl">Booking offers</h2>
            <p className="mt-2 text-sm leading-6 text-white/85">Ask us to confirm which offer applies when you request a quote.</p>
          </div>
          <Link href="/#booking" className="inline-flex min-h-11 items-center gap-3 rounded-full bg-[#FFFEFA] px-5 text-sm font-bold text-[#4C3025]! transition-colors hover:bg-[#E3C792]">
            Request a quote <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-8 grid gap-3 md:grid-cols-3">
          {offers.map((offer) => (
            <article key={offer.title} className="rounded-xl border border-white/20 bg-white/5 p-6">
              <h3 className="font-[var(--font-cormorant)] text-3xl font-semibold text-[#E3C792]">{offer.title}</h3>
              <p className="mt-2 text-sm leading-6 text-white/90">{offer.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
