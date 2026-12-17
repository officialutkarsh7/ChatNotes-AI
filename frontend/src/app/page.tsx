"use client";
import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { BookOpen, Sun, Moon, Play, FileText, Sparkles, ListChecks, MessageSquare, Layers } from "lucide-react";

const modules = [
  { icon: BookOpen, title: "Understand", description: "Structured notes that make complex concepts clear." },
  { icon: ListChecks, title: "Practice", description: "Check your understanding with multiple-choice questions." },
  { icon: MessageSquare, title: "Explore", description: "Find answers to important questions." },
  { icon: Layers, title: "Remember", description: "Reinforce learning with active recall flashcards." },
];

export default function Home() {
  const [paper, setPaper] = useState(false);
  const [mode, setMode] = useState<"youtube" | "transcript">("youtube");
  const [url, setUrl] = useState("");
  const [transcript, setTranscript] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [material, setMaterial] = useState("");
  async function generate() {
    setBusy(true); setError(""); setMaterial("");
    try {
      const response = await fetch("/api/generate", {method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({url:mode==="youtube"?url.trim():"",transcript:mode==="transcript"?transcript.trim():""})});
      const data = await response.json();
      if (!response.ok || typeof data.material !== "string") throw new Error(data.error || "Generation failed.");
      setMaterial(data.material);
    } catch (err) { setError(err instanceof Error ? err.message : "Generation failed."); }
    finally { setBusy(false); }
  }
  function download() {
    const link = document.createElement("a");
    const objectUrl = URL.createObjectURL(new Blob([material],{type:"text/markdown"}));
    link.href=objectUrl; link.download="study-material.md"; link.click();
    setTimeout(()=>URL.revokeObjectURL(objectUrl),1000);
  }
  return (
    <div className={paper ? "workspace paper" : "workspace"}>
      <header className="topbar">
        <div className="brand"><span className="brand-mark"><BookOpen size={22}/></span>ChatNotesAI</div>
        <div className="theme-toggle" aria-label="Appearance">
          <button aria-label="Light theme" aria-pressed={paper} onClick={() => setPaper(true)}><Sun size={16}/><span>Light</span></button>
          <button aria-label="Dark theme" aria-pressed={!paper} onClick={() => setPaper(false)}><Moon size={16}/><span>Dark</span></button>
        </div>
      </header>
      <main className="content">
        <section className="hero">
          <p className="eyebrow">THE INTELLIGENT STUDY WORKSPACE</p>
          <h1>Knowledge, distilled.</h1>
          <p className="muted text-lg">Learn deeper. Remember longer.</p>
        </section>
        <section className="source-card">
          <div className="source-head">
            <div><h2>Create a study session</h2><p className="muted text-sm mt-1">Start with a lecture or your own transcript.</p></div>
            <div className="source-toggle" aria-label="Source type">
              <button aria-pressed={mode === "youtube"} onClick={() => setMode("youtube")}><Play size={16}/> YouTube</button>
              <button aria-pressed={mode === "transcript"} onClick={() => setMode("transcript")}><FileText size={16}/> Transcript</button>
            </div>
          </div>
          {mode === "youtube" ? <><label htmlFor="source">YouTube video URL</label><input id="source" type="url" placeholder="https://www.youtube.com/watch?v=..." value={url} onChange={e => setUrl(e.target.value)}/></> : <><label htmlFor="transcript">Lecture transcript</label><textarea id="transcript" placeholder="Paste your transcript here..." maxLength={500000} value={transcript} onChange={e => setTranscript(e.target.value)}/><p className="muted text-xs mt-2">{transcript.length.toLocaleString()} / 500,000 characters</p></>}
          <div className="source-footer">
            <p className="muted text-xs">English &amp; Hindi · Long lecture support</p>
            <button className="primary" disabled={busy || (mode === "youtube" ? !url.trim() : transcript.trim().length < 30)} onClick={generate}><Sparkles size={18}/> {busy ? "Generating…" : "Generate study material"}</button>
          </div>
          {busy && <p role="status" className="muted text-sm mt-3">Preparing your study guide. Long lectures may take several minutes.</p>}
          {error && <p role="alert" className="mt-3 text-sm" style={{color:paper?"#a12727":"#ffaaaa"}}>{error}</p>}
        </section>
        {material && <section className="source-card mt-8" aria-label="Generated study guide"><div className="source-head"><h2>Your study guide</h2><button className="primary" onClick={download}>Download Markdown</button></div><div className="study-output"><ReactMarkdown remarkPlugins={[remarkGfm]}>{material}</ReactMarkdown></div></section>}
        <div className="toolkit-title"><h2>Your learning toolkit</h2><span className="muted text-xs">04 MODULES</span></div>
        <section className="modules" aria-label="Learning modules">
          {modules.map(({icon: Icon,title,description},i) => <article className="module" key={title}><div className="module-top"><Icon size={24}/><span className="text-xs">0{i+1}</span></div><h3>{title}</h3><p>{description}</p></article>)}
        </section>
        <footer className="foot">ChatNotesAI · Designed for curious minds. AI-generated material should be reviewed for accuracy.</footer>
      </main>
    </div>
  );
}
