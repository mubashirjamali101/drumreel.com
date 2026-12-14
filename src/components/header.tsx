import Link from "next/link";
import { signedIn } from "@/lib/signed-in";
import { AuthActions } from "./auth-actions";
import { Mark } from "./mark";
import { MobileNav } from "./mobile-nav";

const links = [
  { href: "/#film", label: "Film" },
  { href: "/#asks", label: "Asks" },
  { href: "/stories", label: "Stories" },
  { href: "/#agents", label: "Agents" },
  { href: "/docs", label: "Docs" },
] as const;

export async function Header() {
  const on = await signedIn();

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#07080c]/85 pt-[env(safe-area-inset-top)] backdrop-blur-xl">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-[13px] focus:font-medium focus:text-[#07080c]"
      >
        Skip to content
      </a>
      <div className="relative mx-auto flex h-[52px] max-w-6xl items-center justify-between gap-3 px-4 sm:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-md py-1 transition-opacity hover:opacity-90"
        >
          <Mark className="h-5 w-5" />
          <span className="text-[15px] font-medium tracking-tight text-[#f4f4f5]">Drumreel</span>
        </Link>
        <nav aria-label="Primary" className="hidden items-center gap-1 text-[14px] md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-3 py-1.5 text-cream-dim transition-colors hover:bg-white/[0.06] hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <AuthActions variant="bar" />
          <MobileNav links={links} signedIn={on} />
        </div>
      </div>
    </header>
  );
}
