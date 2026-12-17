"use client";
import { useState } from "react";
import { BookOpen, Sun, Moon, Youtube, FileText, Sparkles, ListChecks, MessageSquare, Layers } from "lucide-react";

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
              <button aria-pressed={mode === "youtube"} onClick={() => setMode("youtube")}><Youtube size={16}/> YouTube</button>
              <button aria-pressed={mode === "transcript"} onClick={() => setMode("transcript")}><FileText size={16}/> Transcript</button>
            </div>
          </div>
          {mode === "youtube" ? <><label htmlFor="source">YouTube video URL</label><input id="source" type="url" placeholder="https://www.youtube.com/watch?v=..." value={url} onChange={e => setUrl(e.target.value)}/></> : <><label htmlFor="transcript">Lecture transcript</label><textarea id="transcript" placeholder="Paste your transcript here..." maxLength={500000} value={transcript} onChange={e => setTranscript(e.target.value)}/><p className="muted text-xs mt-2">{transcript.length.toLocaleString()} / 500,000 characters</p></>}
          <div className="source-footer">
            <p className="muted text-xs">English &amp; Hindi · Long lecture support</p>
            <button className="primary" disabled title="API integration is the next development phase"><Sparkles size={18}/> Generate study material</button>
          </div>
          <p className="muted text-xs mt-3">Design preview — generation will be enabled after API integration.</p>
        </section>
        <div className="toolkit-title"><h2>Your learning toolkit</h2><span className="muted text-xs">04 MODULES</span></div>
        <section className="modules" aria-label="Learning modules">
          {modules.map(({icon: Icon,title,description},i) => <article className="module" key={title}><div className="module-top"><Icon size={24}/><span className="text-xs">0{i+1}</span></div><h3>{title}</h3><p>{description}</p></article>)}
        </section>
        <footer className="foot">ChatNotesAI · Designed for curious minds. AI-generated material should be reviewed for accuracy.</footer>
      </main>
    </div>
  );
}
