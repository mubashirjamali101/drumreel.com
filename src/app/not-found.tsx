import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AuthActions } from "@/components/auth-actions";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main-content" className="mx-auto max-w-xl px-6 py-28 text-center">
        <p className="font-mono text-[13px] text-cream-dim">404</p>
        <h1 className="display mt-3 text-4xl text-white sm:text-5xl">This page is not here.</h1>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-[15px] text-white/85 transition-[background-color,border-color,color,transform] duration-100 ease-out hover:border-white/30 hover:bg-white/[0.06] hover:text-white active:scale-[0.98] motion-reduce:active:scale-100"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Home</span>
          </Link>
          <AuthActions variant="primary" />
        </div>
      </main>
      <Footer />
    </>
  );
}
