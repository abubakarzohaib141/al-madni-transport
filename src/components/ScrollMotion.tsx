"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function ScrollMotion() {
  const pathname = usePathname();

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const elements = document.querySelectorAll(
      "main section:not(#home) :is(h2, article, img, .service-card, .future-card), footer > div",
    );
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        entry.target.classList.toggle("scroll-reveal-visible", entry.isIntersecting);
      }
    });

    elements.forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
      elements.forEach((element) => element.classList.remove("scroll-reveal-visible"));
    };
  }, [pathname]);

  return null;
}
