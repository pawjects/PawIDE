# PawIDE

Browser-based HTML, CSS, and JavaScript code editor built by [@pawjects](https://github.com/pawjects) with Monaco Editor.

## Features

- **Monaco Editor** with custom dark and light syntax themes, formatting, minimap, and configurable indentation/word wrap.
- **Multi-file Workspace** with file creation/deletion, extension-mapped icons, cross-file search, and local storage persistence.
- **Live Preview & Console** with responsive desktop, tablet, and mobile viewports, log filtering, and an inline JavaScript REPL.
- **Integrated Terminal & Output** with a workspace virtual shell (`pawsh`) and chronological IDE activity logs.
- **PWA Support** with offline caching via service worker and installable web app manifest.

## Local Development

```bash
npm install
npm run dev
```

The app runs at `http://localhost:3000`.

## Deploying to Vercel

This repository is preconfigured for static deployment on Vercel via `vercel.json` (`outputDirectory: "public"`).

1. Import the repository into [Vercel](https://vercel.com/new) (or run `npx vercel` from the project root).
2. Keep the default project settings—Vercel reads `vercel.json` and serves `public/` directly with no build step required.

## Structure

```text
public/          Static application files served in production
  assets/        PWA app icons
  index.html
  style.css
  script.js
  manifest.json
  sw.js
server.js        Local development static server
vercel.json      Vercel deployment configuration
```

## License

MIT © 2026 Sky / PawDevs ([@pawjects](https://github.com/pawjects))
