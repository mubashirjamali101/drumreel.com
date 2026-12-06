import { ArrowDown, ArrowRight } from "lucide-react";
import { site } from "@/lib/site";
import { signedIn } from "@/lib/signed-in";

const btnPrimary =
  "inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-[15px] font-medium text-[#07080c] transition-[background-color,transform] duration-100 ease-out hover:bg-white/90 active:scale-[0.98] motion-reduce:active:scale-100";
const btnSecondary =
  "inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-[15px] text-white/85 transition-[background-color,border-color,color,transform] duration-100 ease-out hover:border-white/30 hover:bg-white/[0.06] hover:text-white active:scale-[0.98] motion-reduce:active:scale-100";

export async function AuthActions({
  variant,
  className = "",
}: {
  variant: "bar" | "primary" | "pair" | "hero";
  className?: string;
}) {
  const on = await signedIn();
  if (on) {
    if (variant === "bar") {
      return (
        <a
          href={`${site.app}/app`}
          className="inline-flex h-8 items-center gap-1.5 rounded-full bg-white px-3 text-[13px] font-medium whitespace-nowrap text-[#07080c] transition-[background-color,transform] duration-100 ease-out hover:bg-white/90 active:scale-[0.98] motion-reduce:active:scale-100 sm:px-3.5"
        >
          <span className="sm:hidden">Open</span>
          <span className="hidden sm:inline">Open Drumreel</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      );
    }
    if (variant === "hero") {
      return (
        <div className={`flex flex-wrap items-center gap-3 ${className}`}>
          <a href={`${site.app}/app`} className={btnPrimary}>
            <span>Open Drumreel</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a href="#asks" className={btnSecondary}>
            <span>See four asks</span>
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      );
    }
    return (
      <a href={`${site.app}/app`} className={`${btnPrimary} ${className}`}>
        <span>Open Drumreel</span>
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </a>
    );
  }

  if (variant === "bar") {
    return (
      <div className="flex items-center gap-2">
        <a
          href={`${site.app}/login`}
          className="hidden rounded-full px-3 py-1.5 text-[13px] text-cream-dim transition-colors hover:bg-white/[0.06] hover:text-white sm:inline-flex"
        >
          Sign in
        </a>
        <a
          href={`${site.app}/signup`}
          className="inline-flex h-8 items-center gap-1.5 rounded-full bg-white px-3 text-[13px] font-medium whitespace-nowrap text-[#07080c] transition-[background-color,transform] duration-100 ease-out hover:bg-white/90 active:scale-[0.98] motion-reduce:active:scale-100 sm:px-3.5"
        >
          <span className="sm:hidden">Try</span>
          <span className="hidden sm:inline">Try Drumreel</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    );
  }

  if (variant === "primary") {
    return (
      <a href={`${site.app}/signup`} className={`${btnPrimary} ${className}`}>
        <span>Try Drumreel</span>
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </a>
    );
  }

  if (variant === "hero") {
    return (
      <div className={`flex flex-wrap items-center gap-3 ${className}`}>
        <a href={`${site.app}/signup`} className={btnPrimary}>
          <span>Try Drumreel</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
        <a href="#asks" className={btnSecondary}>
          <span>See four asks</span>
          <ArrowDown className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    );
  }

  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      <a href={`${site.app}/signup`} className={btnPrimary}>
        <span>Try Drumreel</span>
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </a>
      <a href={`${site.app}/login`} className={btnSecondary}>
        Sign in
      </a>
    </div>
  );
}
