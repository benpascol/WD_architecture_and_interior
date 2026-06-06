import Link from "next/link";

export function Footer() {
  return (
    <footer className="w-full mt-auto border-t-4 border-on-background flex flex-col md:flex-row justify-between items-start p-margin bg-on-background text-surface">
      <div className="mb-8 md:mb-0">
        <Link
          href="/"
          className="font-display-lg text-display-lg-mobile md:text-[40px] md:font-display-lg text-surface mb-4 block leading-none"
        >
          Monolith Structural
        </Link>
        <p className="font-body-md text-body-md text-surface-variant">
          © {new Date().getFullYear()} Monolith Structural. Built to Last.
        </p>
      </div>
      <div className="flex flex-col gap-4 text-left md:text-right">
        <div className="flex gap-6 justify-start md:justify-end">
          <a
            href="#"
            className="font-body-md text-body-md text-surface-variant hover:text-primary-container transition-colors uppercase"
          >
            Instagram
          </a>
          <a
            href="#"
            className="font-body-md text-body-md text-surface-variant hover:text-primary-container transition-colors uppercase"
          >
            LinkedIn
          </a>
          <a
            href="#"
            className="font-body-md text-body-md text-surface-variant hover:text-primary-container transition-colors uppercase"
          >
            Twitter
          </a>
          <a
            href="#"
            className="font-body-md text-body-md text-surface-variant hover:text-primary-container transition-colors uppercase"
          >
            Studio Address
          </a>
        </div>
      </div>
    </footer>
  );
}
