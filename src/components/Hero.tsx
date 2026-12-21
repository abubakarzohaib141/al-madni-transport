"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import { imageSources } from "@/lib/data";

const slides = [
  { src: "/destinations/kaaba-at-dawn-2x.webp", alt: "The Kaaba at Masjid al-Haram in Makkah at dawn" },
  { src: imageSources.madinah, alt: "Al-Masjid an-Nabawi in Madinah" },
  { src: imageSources.ziyarat, alt: "Historic landscape near Madinah" },
  { src: imageSources.stariaFleet, alt: "Hyundai Staria passenger van" },
  { src: imageSources.quba, alt: "Quba Mosque in Madinah" },
];

const arrowStyle =
  "grid size-11 place-items-center rounded-full border border-white/70 bg-transparent text-white drop-shadow-md transition-colors hover:border-[#e3c792] hover:text-[#e3c792]";

export default function Hero() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setTimeout(() => {
      setActive((index) => (index + 1) % slides.length);
    }, 6000);

    return () => window.clearTimeout(timer);
  }, [active, paused]);

  function changeSlide(direction: number) {
    setActive((index) => (index + direction + slides.length) % slides.length);
  }

  return (
    <section
      id="home"
      aria-label="Destination photo slider"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative isolate h-svh min-h-[420px] max-h-[860px] overflow-hidden bg-[#e8e1d5]"
    >
      {slides.map((slide, index) => (
        <div
          key={slide.src}
          role="img"
          aria-label={slide.alt}
          aria-hidden={index !== active}
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-700 motion-reduce:transition-none ${index === active ? "opacity-100" : "opacity-0"}`}
        >
          {index === 0 ? (
            <Image
              src={slide.src}
              alt=""
              fill
              sizes="100vw"
              fetchPriority="high"
              loading="eager"
              className="object-cover"
            />
          ) : (
            <Image
              src={slide.src}
              alt=""
              fill
              unoptimized
              fetchPriority="low"
              loading="eager"
              className="object-cover"
            />
          )}
        </div>
      ))}

      <div className="absolute inset-x-5 bottom-6 flex items-center justify-between sm:inset-x-10 sm:bottom-8">
        <button type="button" className={arrowStyle} onClick={() => changeSlide(-1)} aria-label="Previous photo">
          <ArrowLeft size={18} />
        </button>
        <div className="flex items-center bg-transparent px-2 drop-shadow-md">
          {slides.map((slide, index) => (
            <button
              key={slide.src}
              type="button"
              className="grid h-11 w-8 place-items-center rounded-full"
              aria-label={`Show photo: ${slide.alt}`}
              aria-current={index === active ? "true" : undefined}
              onClick={() => setActive(index)}
            >
              <span className={`size-2 rounded-full border border-white ${index === active ? "bg-white" : "bg-transparent"}`} />
            </button>
          ))}
        </div>
        <button type="button" className={arrowStyle} onClick={() => changeSlide(1)} aria-label="Next photo">
          <ArrowRight size={18} />
        </button>
      </div>
    </section>
  );
}
