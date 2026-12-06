"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { agentLine } from "@/lib/agent-line";

export function CopyLine() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(agentLine);
    } catch {
      const area = document.createElement("textarea");
      area.value = agentLine;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.left = "-9999px";
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
    setCopied(true);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-[#101116] p-5 text-left sm:p-7">
      <p className="font-mono text-[12px] text-cream-dim">~/drumreel</p>
      <p className="mt-4 font-mono text-[15px] leading-relaxed break-words text-[#f4f4f5] sm:text-[16px]">
        {agentLine}
      </p>
      <div className="mt-6 flex items-center gap-3">
        <button
          type="button"
          onClick={copy}
          className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-white px-5 text-[15px] font-medium text-[#07080c] transition-[background-color,transform] duration-100 ease-out hover:bg-white/90 active:scale-[0.98] motion-reduce:active:scale-100 sm:w-fit"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4" aria-hidden="true" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" aria-hidden="true" />
              <span>Copy the line</span>
            </>
          )}
        </button>
        <span className="sr-only" role="status" aria-live="polite">
          {copied ? "Setup command copied to clipboard." : ""}
        </span>
      </div>
    </div>
  );
}
