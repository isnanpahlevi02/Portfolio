import { site } from "@/constants/site";

export function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-white/10 px-4 py-8 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 text-sm text-white/45 sm:flex-row sm:items-center sm:justify-between">
        <p>{site.brand}</p>
        <p>{site.tagline}</p>
      </div>
    </footer>
  );
}
