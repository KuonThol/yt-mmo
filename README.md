# YT-MMO

A responsive Next.js video-link helper that previews public YouTube video metadata using YouTube's oEmbed endpoint.

## Features
- Responsive dark UI branded YT-MMO
- Accepts standard YouTube, Shorts, and youtu.be links
- Validates video IDs
- Shows public title, channel name, and thumbnail
- No API key required for the oEmbed preview
- Ready for Vercel deployment

## Important download limitation
This project intentionally does not bypass YouTube access controls or download videos from YouTube. For videos you uploaded, sign in to YouTube Studio, open **Content**, choose the video's menu, and use **Download** when available. Only download or reuse videos when you have the rights or permission.

## Run locally
Requirements: Node.js 18.17+.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy to Vercel
1. Create a GitHub repository named `yt-mmo`.
2. Upload the contents of this folder to the repository (the files should be at the repository root).
3. Sign in at https://vercel.com and choose **Add New → Project**.
4. Import the `yt-mmo` GitHub repository.
5. Keep the detected Next.js settings and click **Deploy**.
6. Vercel will provide your live website URL.

No environment variables are required.

## Project structure
```text
yt-mmo/
├── app/
│   ├── api/video-info/route.ts
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── .gitignore
├── next-env.d.ts
├── next.config.mjs
├── package.json
└── tsconfig.json
```
