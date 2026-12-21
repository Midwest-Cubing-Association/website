# MCA homepage

This is a complete working copy of the Vite project. The original Git history, installed packages and generated build output are excluded. The original deployment workflow and Vite base path are unchanged.

## Preview locally on Windows

1. Extract the ZIP to a new folder. Open the inner **website** folder in VS Code.
2. Select **Terminal → New Terminal**. Check that the prompt is in the folder containing package.json.
3. Run these commands one at a time, using Node 24 to match GitHub Actions.

```powershell
npm ci
npm run dev
```

Open the local address shown in the terminal, usually http://localhost:5173/website/. Stop the server with Ctrl+C.

To try the production build, run each command in order.

```powershell
npm run lint
npm run build
npm run preview
```

## Bring the homepage into the existing repository

Keep the existing .git folder. On a new feature branch based on your latest working deployment, copy the following changed and added files from this folder into the matching locations in your existing project. Keep other work you have made since the original ZIP.

- index.html, package.json, package-lock.json
- src/App.tsx, src/index.css, src/pages/Home.tsx
- src/components/SiteHeader.tsx, src/components/menu.ts and src/components/intro/
- src/assets/competition.webp, delegates.webp, news.png, mca.webp, logo.png, facebook.png, instagram.png and discord.png

Run the same installation, lint and build commands after copying. Only pushes to main and manual dispatch run the existing Pages workflow. Review changes before merging.

## How the animation works

- The 11.5-second sequence is deterministic. In src/components/intro/scene.ts each of three cubes uses a sequence of six layer turns. The 81 cubies become nine rings. Six curved leaves unfurl as the perspective camera moves around the cob.
- studio.ts contains the materials and lighting. Intro.tsx controls playback and the transition into the original artwork. The supplied 100-pixel image is used for the favicon and small brand mark. The matching high-resolution original logo from the MCA homepage is used for the final frame.
- Scrolling down more than 48 pixels and returning to the top restarts playback. The replay button runs it again on demand. Reduced-motion users see the logo first and can choose to play. Browsers without WebGL 2 get a static logo.
- src/index.css controls the overlapping cards and responsive layout. For editorial changes, edit src/pages/Home.tsx.
- During migration, src/components/menu.ts links unfinished sections to the existing site. Remove each mapping when the corresponding React route is ready. Move the remaining external MCA pages before switching the custom domain. The original placeholder routes remain available directly by hash, for example #/about.

## Source material

The wording, logo, event photograph, delegate photograph, merchandise promotion and social icons came from https://www.midwestcubing.org/. Project dependencies include Three.js, Manrope and Barlow Condensed. The two fonts are served locally through Fontsource.
