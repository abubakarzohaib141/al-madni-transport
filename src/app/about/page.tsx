
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CarFront,
  Clock3,
  MapPin,
  Plane,
  ShieldCheck,
  Users,
} from "lucide-react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TravelOffers from "@/components/TravelOffers";
import { imageSources } from "@/lib/data";

const reasons = [
  {
    icon: CarFront,
    title: "Private & Comfortable Rides",
    description:
      "Enjoy the privacy and comfort of your own vehicle without sharing your journey with strangers.",
  },
  {
    icon: MapPin,
    title: "Makkah & Madinah Transfers",
    description:
      "Convenient private transportation between the Holy Cities, arranged around your schedule.",
  },
  {
    icon: Plane,
    title: "Airport Pickup & Drop-off",
    description:
      "Reliable transportation to and from Jeddah Airport and other airport terminals.",
  },
  {
    icon: Users,
    title: "Family & Group Transportation",
    description:
      "Travel together with suitable transportation for families, small groups and individual pilgrims.",
  },
  {
    icon: Clock3,
    title: "Flexible Travel Stops",
    description:
      "Take time for prayer, refreshments and personal convenience along your journey.",
  },
  {
    icon: MapPin,
    title: "Ziyarat & Custom Journeys",
    description:
      "Visit important destinations with transportation arranged around your travel itinerary.",
  },
  {
    icon: ShieldCheck,
    title: "Easy WhatsApp Booking",
    description:
      "Contact us directly, share your travel details and receive assistance with your journey.",
  },
];

const whatsappUrl =
  "https://wa.me/966532129325?text=Assalamu%20Alaikum%2C%20I%20would%20like%20to%20enquire%20about%20transportation.";

export default function AboutPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#F7F5EF]">
      <Navbar />

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#4C3025]">
        <div className="absolute inset-0">
          <div
            className="about-hero-image absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url("${imageSources.makkah}")`,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/15" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" />
        </div>

        <div className="relative mx-auto flex min-h-[510px] max-w-[1320px] items-center px-6 pb-16 pt-36 sm:min-h-[590px] sm:px-10 lg:px-12">
          <div className="about-reveal max-w-[760px]">
            <span className="text-[9px] font-bold tracking-[0.24em] text-[#D6B47E]">
              AL MADNI TRANSPORT & TRAVEL
            </span>

            <h1 className="mt-7 font-[var(--font-cormorant)] text-6xl font-medium leading-[0.98] text-white sm:text-7xl lg:text-[88px]">
              About Al Madni
              <br />
              <span className="italic text-[#D6B47E]">
                Transport & Travel.
              </span>
            </h1>

            <p className="mt-6 text-[11px] font-bold tracking-[0.18em] text-white/90 sm:text-xs">
              YOUR JOURNEY, OUR CARE.
            </p>

            <p className="mt-5 max-w-[470px] text-[12px] leading-8 text-white/75">
              Private airport pickups, intercity transfers, and guided Ziyarat for pilgrims and visitors travelling through Jeddah, Makkah, and Madinah.
            </p>

<Link
  href="/#booking"
  className="mt-8 inline-flex min-h-[50px] items-center gap-3 bg-[#704A38] px-7 text-[10px] font-bold !text-white transition-all duration-300 hover:bg-[#8A6048]"
  style={{ color: "#FFFFFF" }}
>
  Plan Your Journey
  <ArrowUpRight size={16} />
</Link>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
        <div className="mx-auto grid max-w-[1220px] items-center gap-12 lg:grid-cols-[1fr_0.9fr] lg:gap-20">
          <div className="about-reveal">
            <span className="text-[9px] font-bold tracking-[0.22em] text-[#A17B55]">
              WHO WE ARE
            </span>

            <h2 className="mt-5 font-[var(--font-cormorant)] text-5xl font-medium leading-[1.05] text-[#4C3025] sm:text-6xl">
              From your airport pickup
              <span className="italic text-[#A17B55]"> to your Ziyarat.</span>
            </h2>

            <div className="mt-7 space-y-4 text-sm leading-7 text-[#62554A]">
              <p>
                Tell us where you arrive, where you are staying, and which sites you want to visit. We can arrange a private transfer from Jeddah Airport, a ride between Makkah and Madinah, or transport for your Ziyarat itinerary.
              </p>

              <p>
                Male and female Ziyarat guides are available. Include your guide preference and the sites you want to visit when requesting a quote.
              </p>
            </div>
          </div>

          <div className="about-reveal about-delay-2 relative">
            <div className="relative h-[340px] overflow-hidden bg-[#EDE7DD] sm:h-[430px]">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 hover:scale-105"
                style={{
                  backgroundImage: `url("${imageSources.stariaFleet}")`,
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" />
              <span className="absolute bottom-6 left-6 text-[10px] font-bold tracking-[0.2em] text-white">
                HYUNDAI STARIA
              </span>
            </div>

            <div className="absolute -bottom-5 -left-3 hidden h-24 w-24 border-b border-l border-[#B8955C] sm:block" />
            <div className="absolute -right-3 -top-3 hidden h-24 w-24 border-r border-t border-[#B8955C] sm:block" />
          </div>
        </div>
      </section>

      <section className="px-6 pb-16 sm:px-10 sm:pb-24">
        <div className="mx-auto max-w-[1220px] border-t border-[#704A38]/20 pt-10">
          <h2 className="font-[var(--font-cormorant)] text-4xl font-semibold sm:text-5xl">Who we travel with</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {[
              ["Umrah pilgrims", "Arrange airport pickup, transfers between the Holy Cities, and visits to Ziyarat sites."],
              ["Families and private groups", "Choose a vehicle based on your group size and luggage, from private sedans to a 26-seat Toyota Coaster."],
              ["Travel agents", "Share your client itinerary and group size with us to ask about special agent rates."],
            ].map(([title, description]) => (
              <article key={title} className="rounded-xl border border-[#704A38]/15 bg-[#FFFEFA] p-6">
                <h3 className="font-[var(--font-cormorant)] text-2xl font-semibold text-[#4C3025]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#62554A]">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <TravelOffers />

      {/* DESTINATIONS */}
      <section className="bg-[#F0EBE2] px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
        <div className="mx-auto max-w-[1220px]">
          <div className="about-reveal mb-12 max-w-[650px]">
            <span className="text-[9px] font-bold tracking-[0.22em] text-[#A17B55]">
              TRAVEL WITH PEACE OF MIND
            </span>

            <h2 className="mt-4 font-[var(--font-cormorant)] text-5xl font-medium text-[#4C3025] sm:text-6xl">
              Across the Holy Cities.
            </h2>

            <p className="mt-4 text-[11px] leading-7 text-[#786F66]">
              Whether you are arriving at the airport, travelling
              between cities or planning a Ziyarat journey, we are
              here to help make your travel easier.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <Link
              href="/ziyarat/makkah"
              className="about-reveal group relative min-h-[340px] overflow-hidden bg-[#4C3025] sm:min-h-[410px]"
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
                style={{
                  backgroundImage: `url("${imageSources.makkah}")`,
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-9">
                <span className="text-[9px] font-bold tracking-[0.2em] text-white/70">
                  DESTINATION 01
                </span>
                <h3 className="mt-2 font-[var(--font-cormorant)] text-6xl text-white">
                  Makkah
                </h3>
                <div className="mt-5 flex items-center justify-between border-t border-white/25 pt-4">
                  <span className="text-[10px] font-bold text-white">
                    Explore Makkah Ziyarat
                  </span>
                  <span className="flex size-10 items-center justify-center rounded-full border border-white/60 text-white transition-all duration-300 group-hover:rotate-45 group-hover:bg-white group-hover:text-[#4C3025]">
                    <ArrowUpRight size={18} />
                  </span>
                </div>
              </div>
            </Link>

            <Link
              href="/ziyarat/madinah"
              className="about-reveal about-delay-2 group relative min-h-[340px] overflow-hidden bg-[#4C3025] sm:min-h-[410px]"
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
                style={{
                  backgroundImage: `url("${imageSources.madinah}")`,
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-9">
                <span className="text-[9px] font-bold tracking-[0.2em] text-white/70">
                  DESTINATION 02
                </span>
                <h3 className="mt-2 font-[var(--font-cormorant)] text-6xl text-white">
                  Madinah
                </h3>
                <div className="mt-5 flex items-center justify-between border-t border-white/25 pt-4">
                  <span className="text-[10px] font-bold text-white">
                    Explore Madinah Ziyarat
                  </span>
                  <span className="flex size-10 items-center justify-center rounded-full border border-white/60 text-white transition-all duration-300 group-hover:rotate-45 group-hover:bg-white group-hover:text-[#4C3025]">
                    <ArrowUpRight size={18} />
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
        <div className="mx-auto max-w-[1220px]">
          <div className="about-reveal mx-auto mb-14 max-w-[650px] text-center">
            <span className="text-[9px] font-bold tracking-[0.22em] text-[#A17B55]">
              THE AL MADNI DIFFERENCE
            </span>

            <h2 className="mt-4 font-[var(--font-cormorant)] text-5xl font-medium text-[#4C3025] sm:text-6xl">
              Why Choose Al Madni?
            </h2>

            <p className="mt-4 text-[11px] leading-7 text-[#786F66]">
              Thoughtful transportation services designed around
              your comfort, convenience and travel needs.
            </p>
          </div>

          <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map((reason, index) => {
              const Icon = reason.icon;

              return (
                <div
                  key={reason.title}
                  className="about-reveal group border-t border-[#704A38]/15 pt-6"
                  style={{
                    animationDelay: `${index * 90}ms`,
                  }}
                >
                  <div className="flex size-11 items-center justify-center rounded-full bg-[#F0EBE2] text-[#A17B55] transition-all duration-300 group-hover:bg-[#4C3025] group-hover:text-white">
                    <Icon size={19} strokeWidth={1.5} />
                  </div>

                  <h3 className="mt-5 font-[var(--font-cormorant)] text-2xl font-semibold text-[#4C3025]">
                    {reason.title}
                  </h3>

                  <p className="mt-3 text-[11px] leading-7 text-[#786F66]">
                    {reason.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* OUR COMMITMENT */}
      <section className="relative overflow-hidden bg-[#4C3025] px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
        <div className="absolute -right-20 -top-24 size-80 rounded-full border border-white/10" />
        <div className="absolute -right-10 -top-14 size-60 rounded-full border border-white/10" />

        <div className="about-reveal relative mx-auto grid max-w-[1220px] gap-10 md:grid-cols-[0.8fr_1.2fr] md:items-center">
          <div>
            <span className="text-[9px] font-bold tracking-[0.22em] text-[#D6B47E]">
              OUR COMMITMENT
            </span>

            <h2 className="mt-5 font-[var(--font-cormorant)] text-5xl font-medium leading-tight text-white sm:text-6xl">
              Your comfort is
              <span className="italic text-[#D6B47E]"> our priority.</span>
            </h2>
          </div>

          <div>
            <p className="text-[12px] leading-8 text-white/75">
              Your comfort, convenience and satisfaction matter
              to us. We are committed to providing personalised
              transportation, attention to detail and transparent
              communication throughout your journey.
            </p>

            <p className="mt-5 text-[12px] leading-8 text-white/75">
              From your first enquiry to reaching your destination,
              we want your experience with Al Madni Transport &
              Travel to feel welcoming, simple and comfortable.
            </p>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-5 py-20 text-center sm:px-8 sm:py-28">
        <div className="about-reveal mx-auto max-w-[720px]">
          <MapPin size={25} className="mx-auto text-[#A17B55]" />

          <span className="mt-5 block text-[9px] font-bold tracking-[0.22em] text-[#A17B55]">
            LET US TAKE CARE OF THE JOURNEY
          </span>

          <h2 className="mt-5 font-[var(--font-cormorant)] text-5xl font-medium text-[#4C3025] sm:text-6xl">
            Ready to Book Your Journey?
          </h2>

          <p className="mx-auto mt-5 max-w-[490px] text-[11px] leading-8 text-[#786F66]">
            Travelling to Makkah, Madinah or Jeddah? Let us take
            care of your transportation while you focus on your
            journey.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/#booking"
              className="inline-flex min-h-[52px] items-center justify-center gap-3 bg-[#704A38] px-7 text-[10px] font-bold text-white transition-all duration-300 hover:bg-[#8A6048]"
              style={{ color: "#FFFFFF" }}
            >
              Book Your Ride Today
              <ArrowRight size={16} />
            </Link>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[52px] items-center justify-center gap-3 border border-[#704A38]/30 px-7 text-[10px] font-bold text-[#4C3025] transition-all duration-300 hover:border-[#704A38] hover:bg-[#F0EBE2]"
            >
              Contact Us on WhatsApp
              <ArrowUpRight size={16} />
            </a>
          </div>

          <p className="mt-5 text-[9px] tracking-wide text-[#918478]">
            AL MADNI TRANSPORT & TRAVEL — MAKING EVERY JOURNEY MORE COMFORTABLE.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
