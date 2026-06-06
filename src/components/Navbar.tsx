import Link from "next/link";

export function Navbar() {
  return (
    <nav className="w-full sticky top-0 z-50 border-b-4 border-on-background flex justify-between items-center px-margin py-base bg-surface">
      <Link
        href="/"
        className="font-display-lg text-display-lg-mobile md:text-[32px] md:font-display-lg font-bold text-on-surface truncate tracking-tight"
      >
        Monolith Structural
      </Link>
      
      {/* Web Nav */}
      <div className="hidden md:flex gap-gutter items-center">
        <Link
          href="/"
          className="font-label-technical text-label-technical text-on-surface hover:text-primary transition-colors hover:translate-x-[4px] hover:translate-y-[4px]"
        >
          Home
        </Link>
        <Link
          href="/portfolio"
          className="font-label-technical text-label-technical text-on-surface hover:text-primary transition-colors hover:translate-x-[4px] hover:translate-y-[4px]"
        >
          Portfolio
        </Link>
        <Link
          href="/contact"
          className="font-label-technical text-label-technical text-on-surface hover:text-primary transition-colors hover:translate-x-[4px] hover:translate-y-[4px]"
        >
          Contact
        </Link>
        <Link
          href="/contact"
          className="bg-primary border-4 border-on-background text-on-primary font-headline-lg text-headline-lg px-6 py-2 neo-shadow neo-shadow-hover ml-4"
        >
          Get in Touch
        </Link>
      </div>

      {/* Mobile Nav Toggle */}
      <button className="md:hidden p-2 border-4 border-on-background neo-shadow neo-shadow-hover bg-surface">
        <span
          className="material-symbols-outlined"
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          menu
        </span>
      </button>
    </nav>
  );
}
