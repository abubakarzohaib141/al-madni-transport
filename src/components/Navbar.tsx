"use client";

import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Menu,
  X,
} from "lucide-react";

import Brand from "@/components/Brand";
import { navItems } from "@/lib/data";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      {/* FIXED NAVIGATION CONTAINER */}
      <div className="fixed inset-x-0 top-0 z-[100]">
        {/* MAIN NAVBAR */}
        <header
          data-transparent={!isScrolled}
          className={`main-navbar relative w-full border-b transition-all duration-300 ${
            isScrolled
              ? "border-[#704A38]/15 bg-[#FFFEFA]/95 shadow-[0_8px_30px_rgba(60,40,29,0.09)] backdrop-blur-xl"
              : "border-transparent bg-transparent drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]"
          }`}
        >
          <div
            className={`mx-auto flex max-w-[1480px] items-center justify-between gap-5 px-5 transition-all duration-300 sm:px-8 lg:px-12 ${
              isScrolled
                ? "h-16 sm:h-[68px]"
                : "h-[72px] sm:h-[88px]"
            }`}
          >
            {/* BRAND */}
            <div className="shrink-0">
              <Brand variant={isScrolled ? "dark" : "light"} />
            </div>

            {/* DESKTOP LINKS */}
            <nav
              aria-label="Main navigation"
              className="hidden items-center gap-6 lg:flex xl:gap-9"
            >
              {navItems.map((item) => (
                <a
                  href={item.href}
                  key={item.label}
                  className="navbar-desktop-link group relative flex h-full items-center py-4 text-sm font-semibold transition-colors duration-300"
                >
                  {item.label}

                  <span className={`absolute bottom-1 left-0 h-[1.5px] w-full origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100 ${isScrolled ? "bg-[#B8955C]" : "bg-[#E3C792]"}`} />
                </a>
              ))}
            </nav>

            {/* ACTIONS */}
            <div className="flex shrink-0 items-center gap-4">
              <a
  href="/#booking"
  className="group hidden min-h-[48px] sm:min-h-[48px] items-center gap-3 rounded-full border border-[#B8955C] px-7 text-sm font-bold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg sm:inline-flex booking-cta"
>
  <span className="transition-colors group-hover:text-inherit">
    Plan your journey
  </span>

  <ArrowUpRight
    size={15}
    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
  />
</a>

              {/* MOBILE MENU */}
              <button
                type="button"
                aria-label={
                  menuOpen ? "Close menu" : "Open menu"
                }
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen(!menuOpen)}
                className={`flex size-11 items-center justify-center rounded-full border transition-all duration-300 lg:hidden ${isScrolled ? "border-[#704A38]/25 text-[#704A38] hover:bg-[#704A38] hover:text-white" : "border-white/70 text-white hover:border-[#E3C792] hover:text-[#E3C792]"}`}
              >
                {menuOpen ? (
                  <X size={21} />
                ) : (
                  <Menu size={21} />
                )}
              </button>
            </div>
          </div>

          {/* MOBILE MENU */}
          <div
            aria-hidden={!menuOpen}
            inert={!menuOpen}
            className={`absolute left-0 top-full w-full border-b shadow-2xl backdrop-blur-xl transition-all duration-300 lg:hidden border-[#704A38]/10 bg-[#F7F5EF] ${
              menuOpen
                ? "visible translate-y-0 opacity-100"
                : "invisible -translate-y-3 opacity-0 pointer-events-none"
            }`}
          >
            <div className="mx-auto max-w-[600px] px-6 pb-7 pt-6">
              <p className={`mb-4 text-[9px] font-bold tracking-[0.2em] text-[#704A38]`}>
                EXPLORE AL MADNI
              </p>

              <nav className="flex flex-col">
                {navItems.map((item, index) => (
                  <a
                    href={item.href}
                    key={item.label}
                    onClick={closeMenu}
                    style={{
                      transitionDelay: `${index * 50}ms`,
                    }}
                    className={`group grid min-h-[60px] grid-cols-[38px_1fr_22px] items-center gap-3 border-b transition-all duration-300 border-[#704A38]/10 ${
                      menuOpen
                        ? "translate-x-0 opacity-100"
                        : "-translate-x-3 opacity-0"
                    }`}
                  >
                    <span className="text-[9px] font-bold text-[#B8955C]">
                      0{index + 1}
                    </span>

                    <span className={`font-[var(--font-cormorant)] text-[26px] text-[#4C3025]`}>
                      {item.label}
                    </span>

                    <ArrowUpRight
                      size={17}
                      className={`transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 text-[#8B7564]`}
                    />
                  </a>
                ))}
              </nav>

              <a
                href="/#booking"
                onClick={closeMenu}
                className={`mt-6 flex min-h-[50px] items-center justify-between rounded-full px-5 text-[11px] font-bold booking-cta`}
              >
                Request a booking
                <ArrowUpRight size={17} />
              </a>

              <p className={`mt-6 text-center text-[8px] font-bold tracking-widest text-[#75675B]`}>
                MAKKAH & MADINAH · SAUDI ARABIA
              </p>
            </div>
          </div>
        </header>
      </div>

      {/* NAVIGATION SPACE - PREVENTS CONTENT OVERLAP */}
      <div
        aria-hidden="true"
        className="h-0"
      />
    </>
  );
}
