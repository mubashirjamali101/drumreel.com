import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ReelPlayer } from "@/components/reel-player";
import { stories } from "@/lib/stories";

export const metadata: Metadata = {
  title: "Stories",
  description: "Two teams asked for a video of a product that would not sit still.",
  alternates: { canonical: "/stories" },
};

export default function StoriesPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="overflow-x-clip">
        <section className="mx-auto max-w-6xl px-4 pt-12 pb-20 sm:px-8 sm:pt-18 sm:pb-24">
          <h1 className="display max-w-4xl text-[clamp(2.6rem,7vw,4.6rem)] leading-[0.94] text-white">
            Two teams. The same ask.
          </h1>
          <p className="mt-5 max-w-xl text-[18px] leading-snug text-cream-dim sm:text-[21px]">
            Someone wanted a video of the product. The page had already moved.
          </p>
          <ul className="mt-10 grid gap-4 md:grid-cols-2">
            {stories.map((story) => (
              <li key={story.slug}>
                <Link
                  href={`/stories/${story.slug}`}
                  className="group block overflow-hidden rounded-3xl border border-white/10 bg-[#101116] transition-[border-color,transform] duration-100 ease-out hover:border-white/25 active:scale-[0.99] motion-reduce:active:scale-100"
                >
                  {story.video ? (
                    <ReelPlayer src={story.video} poster={story.poster} label={story.title} />
                  ) : (
                    <img src={story.poster} alt="" className="aspect-video w-full bg-black object-cover" />
                  )}
                  <div className="px-5 py-5 sm:px-6">
                    <p className="text-[13px] text-cream-dim">{story.kicker}</p>
                    <h2 className="mt-2 text-[22px] tracking-tight text-white">{story.title}</h2>
                    <p className="mt-2 text-[15px] leading-snug text-cream-dim">{story.lede}</p>
                    <p className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-medium text-white">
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
      </main>
      <Footer />
    </>
  );
}
