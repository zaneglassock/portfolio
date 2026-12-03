# Portfolio Application (`zaneglassock.com`)

## Project Purpose & Routes
Personal portfolio and interactive sociotechnical research prototypes for MIT Media Arts & Sciences (CCC, Cyborg Psychology, Viral Communications):
- `/` — Editorial personal homepage: intellectual portrait, selected interactive artifacts, field & civic work, press & writing.
- `/projects`, `/research`, `/media`, `/cv` — Top-level pages (global nav). `/cv` is print-friendly. Biographical facts live in `src/lib/profile.ts`: only add facts Zane has supplied, never invented detail.
- `/steelman` — Friction-first Steelman & sensemaking lab (`/api/steelman` + pre-cached examples).
- `/framing` — Epistemic framing simulator (`/api/framing` + pre-cached examples).
- `/pacing` — Agentic message-pacing simulation (client-side interactive model ported from `c_agent_lab` in `/reference`).
- `/field-tools` — Engineering case studies for PythonAnywhere dialogue tools, qualitative synthesis pipeline, American Dialogues, and Listening Tables.
- `/toolkit` — Cleaned web version and PDF link for *Crossing the Conversational No Man's Land*.

## Stack & Conventions
- Next.js App Router, TypeScript strict mode, Tailwind CSS.
- Put reusable UI components in `src/components/` and shared domain/simulation logic in `src/lib/`.
- Never expose `ANTHROPIC_API_KEY` to client components; all Anthropic SDK calls happen only in `src/app/api/**` route handlers with rate limiting and fallback responses.
- Keep `/reference/` gitignored and never commit raw interview transcripts or private data.

## Aesthetic Direction
- Editorial, minimalist, natural palette (warm off-white/stone surfaces, crisp dark ink, subtle borders, restrained typography).
- Avoid generic AI-slop gradients, neon glow cards, or cluttered dashboard chrome.

## Verification Commands
Always run before finishing a task:
- `npm run lint`
- `npx tsc --noEmit`
- `npm run build`
