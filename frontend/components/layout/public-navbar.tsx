import Link from "next/link";
import { navigationItems, site } from "@/constants/site";

export function PublicNavbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#070707]/75 backdrop-blur-xl">
      <nav
        aria-label="Primary"
        className="mx-auto flex min-h-[76px] max-w-6xl flex-col items-stretch justify-center gap-4 px-4 py-4 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:py-0"
      >
        <Link
          href="/"
          aria-label={`${site.brand} home`}
          className="group inline-flex items-center gap-3 text-white"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-secondary/30 bg-secondary/10 text-sm font-black text-secondary shadow-[0_0_28px_rgba(245,183,62,0.14)]">
            F
          </span>
          <span className="text-base font-bold tracking-tight">
            {site.brand}
          </span>
        </Link>

        <div className="flex flex-col gap-3 rounded-full border border-white/10 bg-white/[0.045] p-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-1">
            {navigationItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full px-4 py-2 text-sm font-medium text-white/58 transition-colors hover:bg-white/8 hover:text-white focus-visible:bg-white/8 focus-visible:text-white"
              >
                {item.label}
              </a>
            ))}
          </div>

          <a
            href={`mailto:${site.email}`}
            className="bounce-animation rounded-full bg-white px-4 py-2 text-center text-sm font-bold text-black"
          >
            Contact
          </a>
        </div>
      </nav>
    </header>
  );
}
