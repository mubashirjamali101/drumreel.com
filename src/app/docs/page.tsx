import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { CodeBlock } from "@/components/code-block";
import { AgentShelf } from "@/components/agent-shelf";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Docs",
  description:
    "Install the Drumreel CLI, connect it to your hosted Drumreel app, and record a walkthrough of the real page from Claude Code, Codex, Antigravity, or Cursor.",
  alternates: { canonical: "/docs" },
};

const toc = [
  { id: "quickstart", label: "Quickstart" },
  { id: "commands", label: "Commands" },
  { id: "prompts", label: "Write a prompt" },
  { id: "agents", label: "Use it from your agent" },
  { id: "mcp", label: "MCP" },
  { id: "exit-codes", label: "Exit codes" },
  { id: "troubleshooting", label: "Troubleshooting" },
] as const;

const commands = [
  { cmd: "drumreel login", what: "Store the API key and base host. Read with a hidden prompt." },
  { cmd: "drumreel logout", what: "Remove stored credentials." },
  { cmd: "drumreel run", what: "Create a job, wait until done or error, print the video." },
  { cmd: "drumreel jobs", what: "List recent jobs. `--limit`, `--cursor`, `--json`." },
  { cmd: "drumreel status <id>", what: "One job, including its phase and warnings." },
  { cmd: "drumreel video <id>", what: "Signed video URL. 404 until the video is ready." },
  { cmd: "drumreel rerun <id>", what: "New job from an old one. `--mode full|script`." },
  { cmd: "drumreel setup --agent", what: "Print the MCP snippet for Claude Code and Codex." },
  { cmd: "drumreel mcp", what: "Run the MCP server over stdio." },
] as const;

const exitCodes = [
  { code: "0", what: "Success. The job is done and the video URL was fetched." },
  { code: "1", what: "The job finished with status error, or an unexpected failure." },
  { code: "2", what: "Bad flag, or a missing or insecure API base." },
  { code: "3", what: "Not authenticated. No key, or the server returned 401." },
  { code: "4", what: "Forbidden. The key is valid, the action is not allowed." },
  { code: "5", what: "Not found. Unknown job, or the video is not ready yet." },
  { code: "6", what: "Another 4xx from the API, such as a validation error." },
  { code: "7", what: "Timeout. Per-request timeout, or the run deadline passed." },
  { code: "8", what: "Unavailable. Rate limited, 5xx, or network error after retries." },
  { code: "130", what: "Interrupted with Ctrl-C." },
] as const;

const agentLine = `Install the Drumreel CLI with \`npm i -g drumreel\`, then read https://www.drumreel.com/docs and record a walkthrough of <your URL> for <the goal>.`;

export default function DocsPage() {
  const login = `drumreel login --api-base ${site.app}`;
  const run = `drumreel run --url https://example.com --prompt "Show me how to sign up, then stop on the welcome screen."`;
  const goodPrompt = `drumreel run \\
  --url https://app.example.com/pricing \\
  --prompt "Open Pricing. Choose the Team plan. Click Start trial. Stop on the checkout confirmation."`;
  const weakPrompt = `drumreel run \\
  --url https://app.example.com \\
  --prompt "record the app"`;
  const mcpConfig = `{
  "mcpServers": {
    "drumreel": {
      "command": "npx",
      "args": ["-y", "drumreel", "mcp"],
      "env": {
        "DRUMREEL_API_BASE": "${site.app}",
        "DRUMREEL_API_KEY": "dr_live_..."
      }
    }
  }
}`;

  return (
    <>
      <Header />
      <main id="main-content" className="overflow-x-clip px-4 py-12 sm:px-8 sm:py-16">
        <div className="mx-auto max-w-6xl lg:grid lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-14">
          <aside className="hidden lg:block">
            <nav
              aria-label="On this page"
              className="sticky top-24 border-l border-white/10 pl-4 text-[13px] text-cream-dim"
            >
              <p className="font-mono text-[12px] text-white/50">On this page</p>
              <ul className="mt-3 space-y-2">
                {toc.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`} className="transition-colors hover:text-white">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          <article className="min-w-0 max-w-2xl">
            <p className="font-mono text-[13px] text-cream-dim">Docs</p>
            <h1 className="display mt-3 text-[clamp(2.4rem,6.5vw,4rem)] leading-[0.96] text-white">
              One line, then a film of the real page.
            </h1>
            <p className="mt-5 text-[17px] leading-relaxed text-white/80 sm:text-[18px]">
              Drumreel takes a URL and a plain-English prompt, drives the page, and returns a
              recorded walkthrough. Install the CLI once. Your agent can run it from there.
            </p>

            <section id="quickstart" className="mt-14 scroll-mt-24">
              <h2 className="display text-[clamp(1.7rem,3.6vw,2.3rem)] leading-tight text-white">
                Quickstart
              </h2>

              <h3 className="mt-7 text-[17px] font-medium tracking-tight text-white">
                1. Install the CLI
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-cream-dim">
                Node 20.3 or newer. Prefer no global install? Run <code className="font-mono text-white/85">npx -y drumreel</code> in place of{" "}
                <code className="font-mono text-white/85">drumreel</code>.
              </p>
              <div className="mt-4">
                <CodeBlock code="npm i -g drumreel" label="terminal" />
              </div>

              <h3 className="mt-8 text-[17px] font-medium tracking-tight text-white">
                2. Connect it to your Drumreel host
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-cream-dim">
                Paste a <code className="font-mono text-white/85">dr_live_</code> key at the hidden
                prompt. It is stored in{" "}
                <code className="font-mono text-white/85">~/.config/drumreel/credentials.json</code>{" "}
                with file mode 600. For CI, set <code className="font-mono text-white/85">DRUMREEL_API_BASE</code> and{" "}
                <code className="font-mono text-white/85">DRUMREEL_API_KEY</code> instead.
              </p>
              <div className="mt-4">
                <CodeBlock code={login} label="terminal" />
              </div>

              <h3 className="mt-8 text-[17px] font-medium tracking-tight text-white">
                3. Record
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-cream-dim">
                <code className="font-mono text-white/85">run</code> creates the job and waits until
                it is done or failed. It prints the share link and a signed video URL.
              </p>
              <div className="mt-4">
                <CodeBlock code={run} label="terminal" />
              </div>
            </section>

            <section id="commands" className="mt-14 scroll-mt-24">
              <h2 className="display text-[clamp(1.7rem,3.6vw,2.3rem)] leading-tight text-white">
                Commands
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-cream-dim">
                Every command takes <code className="font-mono text-white/85">--json</code> for
                machine-readable output.
              </p>
              <div className="mt-5 overflow-x-auto rounded-2xl border border-white/10">
                <table className="w-full border-collapse text-left text-[14px]">
                  <thead>
                    <tr className="border-b border-white/10 text-[12px] text-cream-dim">
                      <th scope="col" className="px-4 py-3 font-medium">
                        Command
                      </th>
                      <th scope="col" className="px-4 py-3 font-medium">
                        What it does
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {commands.map((row) => (
                      <tr key={row.cmd} className="border-b border-white/[0.06] last:border-0">
                        <td className="px-4 py-3 align-top font-mono text-[13px] whitespace-nowrap text-white/90">
                          {row.cmd}
                        </td>
                        <td className="px-4 py-3 align-top leading-relaxed text-cream-dim">
                          {row.what}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section id="prompts" className="mt-14 scroll-mt-24">
              <h2 className="display text-[clamp(1.7rem,3.6vw,2.3rem)] leading-tight text-white">
                Write a prompt that films the right thing
              </h2>
              <p className="mt-3 text-[16px] leading-relaxed text-white/80">
                The prompt is the script. Name the goal, the path, and where to stop.
              </p>
              <ul className="mt-5 space-y-3 text-[15px] leading-relaxed text-cream-dim">
                <li className="flex gap-3">
                  <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-white/40" />
                  <span>
                    <span className="text-white/90">Start on the page where the flow starts.</span> If
                    signup begins on <code className="font-mono text-white/85">/pricing</code>, pass
                    that URL instead of the homepage.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-white/40" />
                  <span>
                    <span className="text-white/90">Name the end state.</span> &quot;Stop on the
                    confirmation screen&quot; tells the film where to end.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-white/40" />
                  <span>
                    <span className="text-white/90">Name the path when it is not obvious.</span> &quot;Click
                    Pricing, choose Team, then Start trial.&quot;
                  </span>
                </li>
                <li className="flex gap-3">
                  <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-white/40" />
                  <span>
                    <span className="text-white/90">One flow per job.</span> Use{" "}
                    <code className="font-mono text-white/85">rerun</code> to refine instead of packing
                    three flows into one prompt.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-white/40" />
                  <span>
                    <span className="text-white/90">No secrets.</span> Do not put passwords, keys, or
                    card numbers in the prompt.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-white/40" />
                  <span>
                    <span className="text-white/90">Public pages first.</span> Confirm the flow works
                    signed out before filming a gated one.
                  </span>
                </li>
              </ul>

              <h3 className="mt-8 text-[17px] font-medium tracking-tight text-white">Good</h3>
              <div className="mt-3">
                <CodeBlock code={goodPrompt} label="terminal" />
              </div>

              <h3 className="mt-6 text-[17px] font-medium tracking-tight text-white">
                Too vague
              </h3>
              <div className="mt-3">
                <CodeBlock code={weakPrompt} label="terminal" />
              </div>
              <p className="mt-2 text-[14px] leading-relaxed text-cream-dim">
                No page, no goal, no end state. The agent guesses, and the film wanders.
              </p>
            </section>

            <section id="agents" className="mt-14 scroll-mt-24">
              <h2 className="display text-[clamp(1.7rem,3.6vw,2.3rem)] leading-tight text-white">
                Use it from your agent
              </h2>
              <p className="mt-3 text-[16px] leading-relaxed text-white/80">
                Claude Code, Codex, Antigravity, and Cursor can install the CLI and drive it. Paste
                one line.
              </p>
              <AgentShelf />
              <div className="mt-2">
                <CodeBlock code={agentLine} label="paste into your agent" />
              </div>
              <p className="mt-3 text-[14px] leading-relaxed text-cream-dim">
                The agent installs <code className="font-mono text-white/85">drumreel</code>, reads
                this page, and runs the job. It can then post the share link and video URL straight
                into the thread.
              </p>
            </section>

            <section id="mcp" className="mt-14 scroll-mt-24">
              <h2 className="display text-[clamp(1.7rem,3.6vw,2.3rem)] leading-tight text-white">
                Or connect over MCP
              </h2>
              <p className="mt-3 text-[16px] leading-relaxed text-white/80">
                The CLI also speaks MCP over stdio. Print the snippet your agent expects with{" "}
                <code className="font-mono text-white/85">drumreel setup --agent</code>, or wire it
                yourself.
              </p>
              <div className="mt-4">
                <CodeBlock code={mcpConfig} label="mcp.json" />
              </div>
              <p className="mt-3 text-[14px] leading-relaxed text-cream-dim">
                Tools: create a job, get a job, wait for a job, list jobs, fetch the video, and
                rerun. The MCP server never records locally. It calls the hosted API, like the CLI.
              </p>
            </section>

            <section id="exit-codes" className="mt-14 scroll-mt-24">
              <h2 className="display text-[clamp(1.7rem,3.6vw,2.3rem)] leading-tight text-white">
                Exit codes
              </h2>
              <div className="mt-5 overflow-x-auto rounded-2xl border border-white/10">
                <table className="w-full border-collapse text-left text-[14px]">
                  <thead>
                    <tr className="border-b border-white/10 text-[12px] text-cream-dim">
                      <th scope="col" className="px-4 py-3 font-medium">
                        Code
                      </th>
                      <th scope="col" className="px-4 py-3 font-medium">
                        Meaning
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {exitCodes.map((row) => (
                      <tr key={row.code} className="border-b border-white/[0.06] last:border-0">
                        <td className="px-4 py-3 align-top font-mono text-[13px] text-white/90">
                          {row.code}
                        </td>
                        <td className="px-4 py-3 align-top leading-relaxed text-cream-dim">
                          {row.what}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section id="troubleshooting" className="mt-14 scroll-mt-24">
              <h2 className="display text-[clamp(1.7rem,3.6vw,2.3rem)] leading-tight text-white">
                When something goes wrong
              </h2>
              <dl className="mt-5 space-y-5 text-[15px] leading-relaxed">
                <div>
                  <dt className="font-medium text-white">
                    <code className="font-mono text-[14px] text-white/85">video</code> returns 404 or
                    exit 5
                  </dt>
                  <dd className="mt-1 text-cream-dim">
                    The video is still encoding. Wait a minute and try{" "}
                    <code className="font-mono text-white/85">drumreel video &lt;id&gt;</code> again.
                  </dd>
                </div>
                <div>
                  <dt className="font-medium text-white">Exit 8</dt>
                  <dd className="mt-1 text-cream-dim">
                    A rate limit, a 5xx, or a network drop after retries. Wait, then retry. The
                    client already backed off three times.
                  </dd>
                </div>
                <div>
                  <dt className="font-medium text-white">A run times out with exit 7</dt>
                  <dd className="mt-1 text-cream-dim">
                    The job keeps running on the server. Check{" "}
                    <code className="font-mono text-white/85">drumreel status &lt;id&gt;</code> instead
                    of starting a second run.
                  </dd>
                </div>
                <div>
                  <dt className="font-medium text-white">A create call failed mid-request</dt>
                  <dd className="mt-1 text-cream-dim">
                    The job may already exist. Check{" "}
                    <code className="font-mono text-white/85">drumreel jobs --limit 5</code> before
                    retrying so you do not record it twice.
                  </dd>
                </div>
              </dl>
            </section>

            <div className="mt-16 border-t border-white/10 pt-8">
              <p className="text-[16px] leading-relaxed text-white/80">
                Ready to record? Open Drumreel, or keep reading the setup line.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href={`${site.app}/signup`}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-white px-5 text-[15px] font-medium text-[#07080c] transition-[background-color,transform] duration-100 ease-out hover:bg-white/90 active:scale-[0.98] motion-reduce:active:scale-100"
                >
                  <span>Try Drumreel</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link
                  href="/setup"
                  className="inline-flex h-11 items-center justify-center gap-1.5 rounded-full border border-white/15 px-4 text-[15px] text-white/85 transition-[background-color,border-color,color,transform] duration-100 ease-out hover:border-white/30 hover:bg-white/[0.06] hover:text-white active:scale-[0.98] motion-reduce:active:scale-100"
                >
                  <span>Setup line</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}
