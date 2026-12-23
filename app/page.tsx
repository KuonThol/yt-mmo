"use client";

import { useState } from "react";

type VideoInfo = { title: string; author_name: string; thumbnail_url: string; html: string };

function getYouTubeId(value: string) {
  try {
    const url = new URL(value.trim());
    if (!["youtube.com", "www.youtube.com", "m.youtube.com", "youtu.be", "www.youtu.be"].includes(url.hostname)) return null;
    if (url.hostname.includes("youtu.be")) return url.pathname.split("/").filter(Boolean)[0] || null;
    if (url.pathname === "/watch") return url.searchParams.get("v");
    const parts = url.pathname.split("/").filter(Boolean);
    if (["shorts", "embed", "live"].includes(parts[0])) return parts[1] || null;
    return null;
  } catch { return null; }
}

export default function Home() {
  const [url, setUrl] = useState("");
  const [info, setInfo] = useState<VideoInfo | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function inspectVideo() {
    setError(""); setInfo(null);
    const id = getYouTubeId(url);
    if (!id || !/^[\w-]{11}$/.test(id)) {
      setError("Please enter a valid YouTube video URL.");
      return;
    }
    setLoading(true);
    try {
      const response = await fetch(`/api/video-info?id=${encodeURIComponent(id)}`);
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not load video details.");
      setInfo(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
    } finally { setLoading(false); }
  }

  return (
    <main className="page-shell">
      <nav className="nav">
        <a className="brand" href="#"><span className="brand-mark">▶</span> YT-MMO</a>
        <span className="nav-tag">VIDEO TOOLS</span>
      </nav>

      <section className="hero">
        <div className="eyebrow"><span className="live-dot" /> SIMPLE VIDEO LINK HELPER</div>
        <h1>Your videos.<br /><span>Made simpler.</span></h1>
        <p className="subtitle">Paste a YouTube link to preview its public details and find the official options for managing your own videos.</p>

        <div className="tool-card">
          <label htmlFor="video-url">YouTube video URL</label>
          <div className="input-row">
            <span className="link-icon">↗</span>
            <input id="video-url" value={url} onChange={e => setUrl(e.target.value)} onKeyDown={e => e.key === "Enter" && inspectVideo()} placeholder="https://www.youtube.com/watch?v=..." />
            <button onClick={inspectVideo} disabled={loading}>{loading ? "Checking…" : "Preview video"}</button>
          </div>
          {error && <p className="error" role="alert">{error}</p>}
          <p className="hint">Works with standard videos, Shorts, and youtu.be links.</p>
          {info && (
            <div className="preview">
              {/* The thumbnail is returned by YouTube's public oEmbed endpoint. */}
              <img src={info.thumbnail_url} alt="Video thumbnail" />
              <div className="preview-copy">
                <strong>{info.title}</strong>
                <span>{info.author_name}</span>
                <a href={url} target="_blank" rel="noreferrer">Open on YouTube ↗</a>
              </div>
            </div>
          )}
        </div>
        <div className="notice"><span>ⓘ</span><p><b>About downloads:</b> YT-MMO does not bypass YouTube restrictions or download third-party videos. If it’s your upload, use YouTube Studio’s official download option. Only download or reuse content when you have the rights or permission.</p></div>
      </section>

      <section className="features">
        <div><span className="feature-icon">⌕</span><h3>Link preview</h3><p>Check a video’s public title, channel, and thumbnail.</p></div>
        <div><span className="feature-icon">▣</span><h3>Your own videos</h3><p>Use YouTube Studio to download videos you uploaded.</p></div>
        <div><span className="feature-icon">◇</span><h3>Vercel ready</h3><p>Deploy this lightweight Next.js project in a few clicks.</p></div>
      </section>

      <footer><span>© {new Date().getFullYear()} YT-MMO</span><span>Built for creators · Respect creators’ rights</span></footer>
    </main>
  );
}
