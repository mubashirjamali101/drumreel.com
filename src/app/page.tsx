import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { AuthActions } from "@/components/auth-actions";
import { CopyLine } from "@/components/copy-line";
import { AgentShelf, SignInWindow } from "@/components/agent-shelf";
import { ReelPlayer } from "@/components/reel-player";
import { stories } from "@/lib/stories";

const asks: { title: string; text: string; poster: string; video?: string }[] = [
  {
    title: "The change",
    text: "Explain what shipped. The note and the film go out together.",
    poster: "/films/note.jpg",
  },
  {
    title: "The bug",
    text: "The report has no steps. Leave the broken state on screen.",
    poster: "/films/project.jpg",
  },
  {
    title: "How do I",
    text: "The same question comes back. Answer it on the page, and in writing.",
    poster: "/films/board.jpg",
  },
  {
    title: "Again",
    text: "The tutorial went stale. Film the page as it is now.",
    poster: "/films/approved.jpg",
  },
];

export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content" className="overflow-x-clip">
        <section className="mx-auto max-w-6xl px-4 pt-6 sm:px-8 sm:pt-12">
          <h1 className="display max-w-3xl text-[clamp(2.35rem,5.8vw,4.35rem)] leading-[0.96] text-white">
            They asked for a video.
          </h1>
          <p className="mt-3 max-w-xl text-[16px] leading-snug text-white/75 sm:mt-4 sm:text-[20px]">
            Write the note they can send. Film the real page in the same reply.
          </p>
          <div className="mt-5 sm:mt-6">
            <AuthActions variant="hero" />
          </div>

          <div id="film" className="relative mt-6 scroll-mt-20 sm:mt-10">
            <div className="pointer-events-none absolute -inset-x-6 -inset-y-8 -z-10 rounded-[2.5rem] bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.08),transparent_62%)]" />
            <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#101116] shadow-[0_50px_140px_-48px_rgba(0,0,0,0.95)]">
              <div className="flex items-center gap-2 border-b border-white/10 px-3.5 py-2.5 sm:px-4 sm:py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" aria-hidden="true" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" aria-hidden="true" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/10" aria-hidden="true" />
                <p className="ml-2 truncate font-mono text-[12px] text-cream-dim">app.drumreel.com</p>
              </div>
              <div className="grid lg:grid-cols-[minmax(0,0.86fr)_minmax(0,1.14fr)]">
                <div
                  id="talk"
                  className="flex flex-col justify-between gap-3.5 border-t border-white/10 px-4 py-4 sm:gap-6 sm:px-7 sm:py-8 lg:border-t-0 lg:border-r"
                >
                  <div className="space-y-3 sm:space-y-4">
                    <p className="ml-auto max-w-[22rem] rounded-2xl bg-white/10 px-3.5 py-2.5 text-[14px] leading-relaxed text-[#f4f4f5] sm:px-4 sm:py-3 sm:text-[15px]">
                      They asked for a video of the Thursday review. Write what I can send, then film it.
                    </p>
                    <div className="max-w-[24rem] text-[14px] leading-relaxed text-white/85 sm:text-[15px]">
                      <p>Ship Friday is filed. The board shows the review.</p>
                      <p className="mt-3 text-cream-dim sm:mt-4">Send this:</p>
                      <p className="mt-1">The Thursday review is filed. The page stops on the board.</p>
                    </div>
                  </div>
                  <p className="font-mono text-[12px] text-cream-dim">The note, then the film.</p>
                </div>
                <div className="order-first lg:order-last">
                  <ReelPlayer
                    src="/films/marlow.mp4"
                    poster="/films/board.jpg"
                    label="Thursday review walkthrough"
                    controls
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="asks" className="mx-auto max-w-6xl scroll-mt-16 px-4 py-16 sm:px-8 sm:py-24">
          <h2 className="display max-w-3xl text-[clamp(2.2rem,5.2vw,3.8rem)] leading-[0.96] text-white">
            Four asks. The same reply.
          </h2>
          <p className="mt-3 max-w-xl text-[17px] leading-snug text-cream-dim sm:text-[19px]">
            A change, a bug, a how-do-I, or a tutorial that went stale.
          </p>
          <ul className="mt-8 grid gap-4 md:grid-cols-2 sm:mt-10">
            {asks.map((ask) => (
              <li key={ask.title} className="overflow-hidden rounded-3xl border border-white/10 bg-[#101116]">
                {ask.video ? (
                  <ReelPlayer src={ask.video} poster={ask.poster} label={ask.title} />
                ) : (
                  <img src={ask.poster} alt="" className="aspect-video w-full bg-black object-cover" />
                )}
                <div className="px-5 py-5 sm:px-6">
                  <h3 className="text-[19px] font-medium tracking-tight text-white">{ask.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-snug text-cream-dim sm:text-[16px]">{ask.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section id="stories" className="mx-auto max-w-6xl scroll-mt-16 px-4 py-10 sm:px-8 sm:py-16">
          <h2 className="display max-w-3xl text-[clamp(2.2rem,5.2vw,3.8rem)] leading-[0.96] text-white">
            Two teams. The same ask.
          </h2>
          <p className="mt-3 max-w-xl text-[17px] leading-snug text-cream-dim sm:text-[19px]">
            A library of walkthroughs that would not stay true. A film for every change.
          </p>
          <ul className="mt-8 grid gap-4 md:grid-cols-2 sm:mt-10">
            {stories.map((story) => (
              <li key={story.slug}>
                <Link
                  href={`/stories/${story.slug}`}
                  className="group block overflow-hidden rounded-3xl border border-white/10 bg-[#101116] transition-[border-color,transform] duration-100 ease-out hover:border-white/25 active:scale-[0.99] motion-reduce:active:scale-100"
                >
                  <div className="px-5 py-6 sm:px-6 sm:py-7">
                    <p className="text-[13px] text-cream-dim">{story.kicker}</p>
                    <h3 className="mt-3 text-[23px] leading-tight tracking-tight text-white sm:text-[26px]">
                      {story.title}
                    </h3>
                    <p className="mt-3 max-w-md text-[15px] leading-snug text-cream-dim sm:text-[16px]">{story.lede}</p>
                    <p className="mt-6 inline-flex items-center gap-1.5 text-[14px] font-medium text-white">
                      <span>Read the story</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transform-none"
                        aria-hidden="true"
                      />
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section id="agents" className="mx-auto max-w-6xl scroll-mt-16 px-4 py-10 sm:px-8 sm:py-16">
          <h2 className="display max-w-3xl text-[clamp(2.2rem,5.2vw,3.8rem)] leading-[0.96] text-white">
            One line for the agent you already use.
          </h2>
          <p className="mt-3 max-w-xl text-[17px] leading-snug text-cream-dim sm:text-[19px]">
            No MCP setup. The browser opens. You sign in.
          </p>
          <AgentShelf />
          <div className="mt-8 grid items-start gap-4 sm:mt-10 lg:grid-cols-[1.15fr_0.85fr]">
            <CopyLine />
            <SignInWindow />
          </div>
          <p className="mt-5 text-[15px] leading-snug text-cream-dim">
            Working from a terminal?{" "}
            <Link
              href="/docs"
              className="text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white"
            >
              Install the CLI
            </Link>{" "}
            and record from Claude Code, Codex, or Antigravity.
          </p>
        </section>

        <section className="mx-auto max-w-6xl px-4 pt-14 pb-[max(5rem,env(safe-area-inset-bottom))] sm:px-8 sm:pt-20 sm:pb-24">
          <h2 className="display max-w-2xl text-[clamp(2.4rem,6vw,4.2rem)] leading-[0.96] text-white">
            Send the note and the real page together.
          </h2>
          <p className="mt-4 max-w-xl text-[17px] leading-snug text-cream-dim sm:text-[19px]">
            Open the assistant, describe what changed, and take the film straight into your reply.
          </p>
          <div className="mt-7">
            <AuthActions variant="pair" />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
