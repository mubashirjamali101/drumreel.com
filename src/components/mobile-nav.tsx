"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { site } from "@/lib/site";

type NavLink = {
  href: string;
  label: string;
};

export function MobileNav({
  links,
  signedIn,
}: {
  links: readonly NavLink[];
  signedIn: boolean;
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    function handlePointerDown(event: PointerEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="mobile-nav-panel"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/90 transition-[background-color,border-color,transform] duration-100 ease-out hover:border-white/30 hover:bg-white/[0.08] active:scale-[0.95] motion-reduce:active:scale-100"
      >
        {open ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
      </button>

      <div
        id="mobile-nav-panel"
        aria-hidden={!open}
        className={`absolute inset-x-0 top-full border-b border-white/10 bg-[#07080c] shadow-[0_24px_48px_-12px_rgba(0,0,0,0.9)] transition-[opacity,transform] duration-150 ease-out motion-reduce:transition-none ${
          open ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none -translate-y-1 opacity-0"
        }`}
      >
        <nav aria-label="Mobile" className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3 sm:px-8">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              tabIndex={open ? undefined : -1}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2.5 text-[15px] text-white/85 transition-colors hover:bg-white/[0.06] hover:text-white"
            >
              {link.label}
            </Link>
          ))}
          {!signedIn && (
            <a
              href={`${site.app}/login`}
              tabIndex={open ? undefined : -1}
              onClick={() => setOpen(false)}
              className="mt-1 border-t border-white/10 px-3 pt-3 pb-2 text-[15px] text-white/85 transition-colors hover:text-white"
            >
              Sign in
            </a>
          )}
        </nav>
      </div>
    </div>
  );
}
