import Link from "next/link";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 font-mono text-[12px] text-cream-dim sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>Copyright {new Date().getFullYear()} Drumreel.</p>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2">
          <Link href="/stories" className="transition-colors hover:text-white">
            Stories
          </Link>
          <Link href="/docs" className="transition-colors hover:text-white">
            Docs
          </Link>
          <Link href="/terms" className="transition-colors hover:text-white">
            Terms
          </Link>
          <Link href="/privacy" className="transition-colors hover:text-white">
            Privacy
          </Link>
          <a href={`mailto:${site.email}`} className="transition-colors hover:text-white">
            {site.email}
          </a>
        </nav>
      </div>
    </footer>
  );
}
