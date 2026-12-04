# RIJAN ARYAL — Cinematic Next.js Portfolio

Built with Next.js App Router, TypeScript, Tailwind CSS, GSAP + ScrollTrigger, Lenis, Framer Motion, Canvas particles and an optional OpenAI-powered portfolio assistant.

## Run in VS Code (Windows)

Open this folder (the folder containing `package.json`) in VS Code, then run:

```powershell
npm install
npm run dev
```

Visit http://localhost:3000

## Resume

The supplied resume is installed at `public/resume.pdf`. The Resume link is in the navigation menu.

## Portfolio assistant (AI)

The assistant works in portfolio-grounded fallback mode without a key. To enable AI-generated answers, copy `.env.example` to `.env.local`, add your OpenAI API key, then restart the dev server:

```env
OPENAI_API_KEY=your_key_here
OPENAI_MODEL=gpt-4.1-mini
```

Keep `.env.local` private. Never commit API keys or put them in client-side code. The assistant's server route is `app/api/chat/route.ts`.

## Projects

Edit the `projects` array in `components/Portfolio.tsx`. Current live links:
- Taaja Bazar: https://taaja-bazzar.vercel.app/
- ASCOL CSIT Hub: https://ascol-csit-hub.vercel.app/
- SwaadCup: https://swaadcup.netlify.app/
- Haat: https://haat.netlify.app/

NepalGPT and Electro-Bazzar source buttons currently point to the GitHub repositories listing because the exact repository slugs were not provided. Replace their `source` values in `components/Portfolio.tsx` with the exact repository URLs when confirmed.

## Motion / interactions

- Scroll-scrubbed RIJAN ARYAL opening: the name rises and fades away before the portrait hero reveals
- Larger full-portrait canvas particle interaction; particles scatter around the pointer and reform after it leaves
- Lenis smooth scrolling synced with GSAP ScrollTrigger
- Cinematic hero parallax and staggered, scroll-led section reveals
- Six spaced project chapters arranged in a left-right rhythm
- A curved gold beam is drawn progressively along an SVG route as the visitor scrolls; a glowing head travels along the curve
- Hovering a project automatically opens a floating live-site preview panel (no click required on desktop); touch devices can tap to open a preview
- Oversized CREATIVE / CURIOSITY / CLARITY typography moves left-right and up-down in a tight stack
- Large editorial RIJAN / ARYAL closing signature
- Alternating word-wall motion
- Floating portfolio assistant with optional OpenAI API integration
- Resume opens as a PDF in a new tab
- Responsive layout and reduced-motion support

## Preview note

Live-site hover previews use iframes. A few hosted websites may block embedding with their own security headers; in that case, use the OPEN LIVE PROJECT link in the preview panel. This restriction is controlled by the hosted project, not this portfolio.

The visual direction is an original RIJAN portfolio inspired by high-level immersive studio storytelling and scroll choreography; it does not reuse Lusion's proprietary source code or brand assets.

## Google Antigravity / VS Code

This is a standard Next.js project. Open the folder in VS Code or Google Antigravity and run the commands above.


## V4 interaction update

- Short pinned RIJAN ARYAL opening that fades upward into the portrait scene.
- Oversized interactive particle portrait with mouse/touch distortion cue.
- Scroll-drawn golden beam with six project touchpoints and a visible end at the final project.
- Automatic hover/touch live previews; on mobile the preview appears as a compact floating panel.
- Faster alternating C-word movement and a fold-up quote transition.
- Custom RA favicon and improved search/social metadata.
- More conversational AI portfolio guide; set `OPENAI_API_KEY` in `.env.local` for generated answers.
