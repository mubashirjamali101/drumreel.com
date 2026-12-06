<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Drumreel marketing

This is Next.js 16. The `middleware.ts` file convention is gone. The landing auth check lives in `src/proxy.ts` and the function is named `proxy`. Do not create `src/middleware.ts`. Do not rename `proxy` back to `middleware`. Older Next docs and older agent notes that say otherwise are stale. `next dev` may rewrite the block above this heading. It must not delete this section.

`src/proxy.ts` runs on HTML document loads. If the request has neither `drumreel_signed_in` nor `drumreel_auth_checked`, it redirects to `https://app.drumreel.com/api/auth/landing` and comes back. Requests that are not `text/html` (RSC, prefetch) pass through. If `drcheck=1` is already present and the hint cookie is still missing, pass through. Do not remove this redirect. Do not point it at a different host.

`AuthActions` (`src/components/auth-actions.tsx`) reads `drumreel_signed_in` through `cookies()`. Value `1` shows a Dashboard link to `https://app.drumreel.com/app`. Any other state shows Sign in and Get started. The real session cookie `drumreel_session` is HttpOnly on `app.drumreel.com` and is not sent to this site. Do not read it here. Do not switch the hint cookie to SameSite=None.

The header, the home page, and the 404 render `AuthActions`. `src/components/cta.tsx` always links to signup and is not the signed-in control. Do not replace `AuthActions` with `Cta`. `cookies()` keeps those routes dynamic. Do not add `export const dynamic = "force-static"` or a cache that would freeze the signed-out header for a signed-in visitor.

This site stays on Vercel. The product UI stays on `app.drumreel.com`.

The home page names four asks: the change, the bug, how do I, and filming a stale tutorial again. Each ask is a real film, not a numbered text row. The hero is the product: the note to send beside the film of the real page. The pitch is a smart assistant you talk to, which can also record a real page like a person. Do not put the home page back to a walkthrough-only studio, and do not put it back to a sparse poster with only the word Approved. There is no public pricing section. The signed-in product opens a chat, not a run form. Do not caption a still with words already printed in the picture. Do not label the hero Marlow.

The public site is dark. Canvas is `#07080c`, text is `#f4f4f5`. The setup line sits in the agents section. Do not put the light `#f5f5f7` canvas back. Do not add pricing, testimonials, a FAQ, or a feature grid of icons. `/stories` holds two written accounts, with no company names and no client names: a team whose walkthrough library went stale every day, and a team that had to film each change for the people they delivered to. Do not turn those pages into named quotes.

The home page offers one copied line for Claude Code, Codex, Antigravity, Cursor, and any other agent. That line sends the agent to `/setup`. Setup is sign-in in the browser. Do not add an MCP install, a config file, or an API key to that page.

- Follow `UX_RULES.MD` at the repo root for layout hierarchy, tactile controls, accessible contrast/focus states, reduced motion, and keeping the interface free of visual clutter.
