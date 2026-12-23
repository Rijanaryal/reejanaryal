# RIJAN ARYAL — Cinematic Next.js Portfolio

Built with Next.js App Router, TypeScript, Tailwind CSS, GSAP + ScrollTrigger, Lenis, Framer Motion, Canvas particles and an optional OpenAI-powered portfolio assistant.

## Run in VS Code (Windows)

Open this folder (the folder containing `package.json`) in VS Code, then run:

```powershell
npm install
npm run dev
```

Visit http://localhost:3000 on this computer.

To share on trusted Wi-Fi, run `npm run build` followed by `npm start`.
This listens on all IPv4 interfaces. Run `ipconfig` and open
`http://<Wi-Fi IPv4 address>:3000` on another device on the same network.
Keep the server running and limit firewall access to trusted private networks.
For access from other networks, use an HTTPS hosting service.

For social preview images, set `SITE_URL` to the full public origin including `https://` before building. On Vercel the site also picks up `VERCEL_PROJECT_PRODUCTION_URL` when available.

## Resume

The supplied resume is installed at `public/resume.pdf`. The Resume link is in the navigation menu.

## AI Code Studio and portfolio assistant

Open **AI Studio** in the header or go to `/#studio`. Try “slow blue waves with a pink accent”, then “make it faster”. Pick a scene, adjust the palette, speed and density, and switch to **Code**. The download button saves a standalone HTML file that runs offline.

Without a key, the studio matches scene names, colors and motion words locally. Rijan AI can run a local model for general questions. If neither a model nor an API key is available, the chat offers portfolio answers only. To enable OpenAI for both features, set these variables in `.env.local` and restart the dev server. For production, configure them before building and keep them available at runtime.

```env
OPENAI_API_KEY=your_key_here
OPENAI_MODEL=gpt-4.1-mini
```

Keep `.env.local` private. Never commit API keys or put them in client-side code. With a key, `app/api/studio/route.ts` sends the prompt and current settings to OpenAI. It accepts only validated scene, color and motion settings. The drawing templates in `lib/studio-html.ts` power the sandboxed preview and the export. The guide uses `app/api/chat/route.ts`. Both features fall back when the provider is unavailable.

### Rijan AI demo access

Visitors get two successful guest answers. They can continue with a demo login or create a demo profile with an optional nickname. The browser tab stores the count and nickname in session storage. Messages stay in page memory and clear on reload. This interface collects no account credentials and does not enforce a server quota. Set server-side usage limits before exposing a paid API to public traffic.

### Restoring local chat on another Windows x64 machine

The optional local runtime uses Node 24 and [Qwen2.5 0.5B Instruct](https://huggingface.co/Qwen/Qwen2.5-0.5B-Instruct-GGUF). The 491 MB model and native dependencies stay outside Git. For a fresh checkout, run these commands from the project root in PowerShell.

```powershell
npm.cmd ci --prefix local-ai --omit=optional --ignore-scripts
curl.exe -fLsS "https://huggingface.co/Qwen/Qwen2.5-0.5B-Instruct-GGUF/resolve/9217f5db79a29953eb74d5343926648285ec7e67/qwen2.5-0.5b-instruct-q4_k_m.gguf" -o local-ai/model.partial
if ((Get-FileHash -LiteralPath local-ai/model.partial -Algorithm SHA256).Hash -ne "74a4da8c9fdbcd15bd1f6d01d621410d31c6fc00986f5eb687824e7b93d7a9db") { throw "Model verification failed" }
Rename-Item -LiteralPath local-ai/model.partial -NewName model.gguf
```

With no OpenAI key, the server runs `local-ai/answer.mjs` on demand for general questions. Visitors do not download the model. The local runtime handles one general request at a time per server process. For hosted environments without this runtime, set `OPENAI_API_KEY` on the server to enable general chat.

## Projects

Edit the shared project list and toolkit in `lib/portfolio.ts`. Current live links:
- Taaja Bazar: https://taaja-bazzar.vercel.app/
- ASCOL CSIT Hub: https://ascol-csit-hub.vercel.app/
- SwaadCup: https://swaadcup.netlify.app/
- Haat: https://haat.netlify.app/
- NepalGPT: https://nepalai.xyz.ci/

The project previews link to the GitHub repositories listing. Set individual `source` values in `lib/portfolio.ts` when exact repository links are available.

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
