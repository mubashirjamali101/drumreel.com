import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { CopyLine } from "@/components/copy-line";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Setup",
  description: "Sign in. That is the whole Drumreel setup.",
  alternates: { canonical: "/setup" },
};

export default function SetupPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="overflow-x-clip px-4 py-12 sm:px-8 sm:py-20">
        <article className="mx-auto max-w-2xl">
          <p className="font-mono text-[13px] text-cream-dim">Setup</p>
          <h1 className="display mt-3 text-[clamp(2.4rem,7vw,4rem)] leading-[0.96] text-white">
            Sign in. That is the setup.
          </h1>
          <div className="mt-7 space-y-4 text-[17px] leading-relaxed text-white/80 sm:text-[18px]">
            <p>
              Drumreel is ready when this person is signed in. There is no MCP server, no config file, and no key to install.
            </p>
            <p>Open {site.app}/login in their browser and ask them to sign in.</p>
            <p>When the browser reaches {site.app}/app, setup is finished. They talk to Drumreel in that chat.</p>
            <p>Do not invent credentials. Do not ask them to edit environment files.</p>
          </div>
          <div className="mt-8">
            <CopyLine />
          </div>
          <a
            href={`${site.app}/login`}
            className="mt-8 inline-flex h-11 items-center justify-center gap-1.5 rounded-full bg-white px-5 text-[15px] font-medium text-[#07080c] transition-[background-color,transform] duration-100 ease-out hover:bg-white/90 active:scale-[0.98] motion-reduce:active:scale-100"
          >
            <span>Sign in</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </article>
      </main>
      <Footer />
    </>
  );
}
