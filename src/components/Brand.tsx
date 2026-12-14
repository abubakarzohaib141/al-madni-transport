import Link from "next/link";

export default function Brand({ variant = "dark" }: { variant?: "dark" | "light" }) {
  const isLight = variant === "light";
  return (
    <Link
      aria-label="Al Madni Transport homepage"
      className="group inline-flex w-fit items-center gap-3"
      href="/#home"
    >
      {/* Brand symbol */}
      <span
        aria-hidden="true"
        className={`relative grid size-[43px] shrink-0 place-items-center rounded-full border transition-all duration-500 group-hover:rotate-45 group-hover:border-[#E3C792] ${isLight ? "border-white/45" : "border-[#704A38]/40"}`}
      >
        <span className="absolute size-[22px] rotate-45 border border-[#B8955C]" />

        <span className={`absolute size-[12px] rotate-45 border ${isLight ? "border-white" : "border-[#704A38]"}`} />

        <span className={`relative z-10 font-[var(--font-cormorant)] text-[11px] font-bold ${isLight ? "text-white" : "text-[#704A38]"}`}>
          AM
        </span>
      </span>

      {/* Brand name */}
      <span className="flex flex-col">
        <span className={`font-[var(--font-cormorant)] text-[26px] font-semibold leading-[0.9] tracking-[0.075em] transition-colors duration-300 ${isLight ? "text-white group-hover:text-[#E3C792]" : "text-[#704A38] group-hover:text-[#A17B55]"}`}>
          AL MADNI
        </span>

        <span className={`mt-[6px] text-[7px] font-extrabold tracking-[0.24em] ${isLight ? "text-white/70" : "text-[#8B7564]"}`}>
          TRANSPORT & TRAVEL
        </span>
      </span>
    </Link>
  );
}
