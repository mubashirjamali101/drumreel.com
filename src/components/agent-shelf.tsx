import { ArrowUpRight } from "lucide-react";
import { site } from "@/lib/site";
import { Mark } from "./mark";

const agents = [
  { name: "Claude Code", src: "/logos/claude-code.svg", mark: "h-7 md:h-8" },
  { name: "Codex", src: "/logos/codex.svg", mark: "h-8 md:h-10" },
  { name: "Antigravity", src: "/logos/antigravity.svg", mark: "h-11 md:h-14" },
  { name: "Cursor", src: "/logos/cursor.svg", mark: "h-7 md:h-8" },
] as const;

export function AgentShelf() {
  return (
    <ul className="mt-8 grid grid-cols-2 gap-x-3 gap-y-5 border-y border-white/[0.12] py-6 md:mt-10 md:flex md:items-center md:justify-between md:py-7">
      {agents.map((agent) => (
        <li key={agent.name} className="flex items-center gap-2.5 md:gap-3.5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center md:h-12 md:w-12">
            <img src={agent.src} alt="" className={`${agent.mark} w-auto max-w-full object-contain`} />
          </span>
          <span className="text-[14px] tracking-tight text-white/90 md:text-[16px]">{agent.name}</span>
        </li>
      ))}
    </ul>
  );
}

export function SignInWindow() {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#101116] text-[#f4f4f5]">
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" aria-hidden="true" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" aria-hidden="true" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" aria-hidden="true" />
        <p className="ml-2 truncate font-mono text-[12px] text-cream-dim">app.drumreel.com/login</p>
      </div>
      <div className="px-5 py-6 sm:px-7 sm:py-7">
        <Mark className="h-9 w-9" />
        <p className="mt-4 text-[21px] tracking-tight text-white">Sign in in your browser</p>
        <div
          aria-hidden="true"
          className="mt-4 flex h-11 items-center rounded-xl border border-white/10 bg-white/[0.04] px-3.5 text-[14px] text-cream-dim select-none"
        >
          you@company.com
        </div>
        <a
          href={`${site.app}/login`}
          className="mt-3 flex h-11 items-center justify-center gap-1.5 rounded-full bg-white px-5 text-[14px] font-medium text-[#07080c] transition-[background-color,transform] duration-100 ease-out hover:bg-white/90 active:scale-[0.98] motion-reduce:active:scale-100"
        >
          <span>Open sign-in</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
        <p className="mt-4 text-[13px] text-cream-dim">The browser opens. You sign in. Done.</p>
      </div>
    </div>
  );
}
