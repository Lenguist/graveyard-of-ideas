"use client";

import { useState, useMemo } from "react";
import { GraveScene } from "./components/GraveScene";

// ─── Placeholder data ──────────────────────────────────────────────────────────

const PROJECTS = [
  {
    id: "mindbridge",
    name: "MindBridge AI",
    hackathon: "HackMIT",
    year: 2022,
    tags: ["ML", "Healthcare"],
    epitaph: "Scope creep claimed another victim",
    devpost: "#",
  },
  {
    id: "votechain",
    name: "VoteChain",
    hackathon: "TreeHacks",
    year: 2021,
    tags: ["Blockchain", "Civic Tech"],
    epitaph: "Gas fees killed democracy",
    devpost: "#",
  },
  {
    id: "climatecast",
    name: "ClimateCast",
    hackathon: "HackDuke",
    year: 2023,
    tags: ["Climate", "ML"],
    epitaph: "Discovered a better API existed",
    devpost: "#",
  },
  {
    id: "studybuddy",
    name: "StudyBuddy AR",
    hackathon: "PennApps",
    year: 2022,
    tags: ["AR", "EdTech"],
    epitaph: "Team dispersed post-graduation",
    devpost: "#",
  },
  {
    id: "nutrilens",
    name: "NutriLens",
    hackathon: "HackHarvard",
    year: 2021,
    tags: ["Computer Vision", "Health"],
    epitaph: "Pivot proved fatal",
    devpost: "#",
  },
  {
    id: "trafficflow",
    name: "TrafficFlow",
    hackathon: "MHacks",
    year: 2022,
    tags: ["IoT", "Transportation"],
    epitaph: "Hardware arrived on Sunday evening",
    devpost: "#",
  },
  {
    id: "sleepguard",
    name: "SleepGuard",
    hackathon: "YHack",
    year: 2023,
    tags: ["Health", "IoT"],
    epitaph: "The weekend was too short",
    devpost: "#",
  },
  {
    id: "terramapper",
    name: "TerraMapper",
    hackathon: "HackMIT",
    year: 2021,
    tags: ["GIS", "Climate"],
    epitaph: "Found it already existed",
    devpost: "#",
  },
];

const RESEARCH = [
  {
    id: "lstm-era",
    name: "LSTM Sequence Models",
    domain: "Deep Learning",
    year: 2023,
    tags: ["RNN", "NLP"],
    epitaph: "Survived until the transformer arrived",
    arxiv: "#",
  },
  {
    id: "generative-grammar",
    name: "Generative Grammar",
    domain: "Computational Linguistics",
    year: 2020,
    tags: ["NLP", "Syntax"],
    epitaph: "LLMs made rules feel quaint",
    arxiv: "#",
  },
  {
    id: "gated-recurrent",
    name: "Gated Recurrent Units",
    domain: "Deep Learning",
    year: 2022,
    tags: ["RNN", "Sequence Modeling"],
    epitaph: "Attention was all we needed",
    arxiv: "#",
  },
  {
    id: "symbolic-ai",
    name: "Symbolic AI / Expert Systems",
    domain: "AI",
    year: 2018,
    tags: ["Knowledge Graphs", "Logic"],
    epitaph: "Couldn't handle the noise",
    arxiv: "#",
  },
];

// ─── Components ────────────────────────────────────────────────────────────────

type Tab = "projects" | "research";

function ProjectCard({
  item,
  highlighted,
}: {
  item: (typeof PROJECTS)[0];
  highlighted: boolean;
}) {
  return (
    <div
      className="relative flex flex-col gap-3 p-4 transition-all duration-300"
      style={{
        border: highlighted ? "2px solid #c8b97e" : "2px solid #2e3d2e",
        background: highlighted ? "#111a0d" : "#0a100a",
        boxShadow: highlighted ? "0 0 18px #c8b97e44" : "none",
        fontFamily: "var(--font-terminal)",
      }}
    >
      {/* top RIP bar */}
      <div
        className="text-center text-xs tracking-widest opacity-60 pb-1"
        style={{
          fontFamily: "var(--font-pixel)",
          fontSize: "7px",
          borderBottom: "1px solid #2e3d2e",
          color: "#8a7a5a",
        }}
      >
        R.I.P.
      </div>

      {/* project name */}
      <h3
        className="text-center leading-snug"
        style={{
          fontFamily: "var(--font-pixel)",
          fontSize: "9px",
          color: "#c8b97e",
        }}
      >
        {item.name}
      </h3>

      {/* hackathon + year */}
      <p
        className="text-center opacity-70"
        style={{ fontSize: "16px", color: "#9a8a6a" }}
      >
        {item.hackathon} {item.year}
      </p>

      {/* tags */}
      <div className="flex flex-wrap gap-1 justify-center">
        {item.tags.map((tag) => (
          <span
            key={tag}
            className="px-2 py-0.5"
            style={{
              fontSize: "13px",
              border: "1px solid #2e4a2e",
              color: "#5a8a5a",
              background: "#0d160d",
            }}
          >
            {tag}
          </span>
        ))}
      </div>

      {/* epitaph */}
      <p
        className="text-center italic opacity-50 mt-auto pt-2"
        style={{
          fontSize: "15px",
          color: "#8a7a5a",
          borderTop: "1px solid #2e3d2e",
        }}
      >
        &ldquo;{item.epitaph}&rdquo;
      </p>
    </div>
  );
}

function ResearchCard({ item }: { item: (typeof RESEARCH)[0] }) {
  return (
    <div
      className="relative flex flex-col gap-3 p-4"
      style={{
        border: "2px solid #2e2e3d",
        background: "#0a0a10",
        fontFamily: "var(--font-terminal)",
      }}
    >
      <div
        className="text-center text-xs tracking-widest opacity-60 pb-1"
        style={{
          fontFamily: "var(--font-pixel)",
          fontSize: "7px",
          borderBottom: "1px solid #2e2e3d",
          color: "#6a6a8a",
        }}
      >
        R.I.P.
      </div>
      <h3
        className="text-center leading-snug"
        style={{
          fontFamily: "var(--font-pixel)",
          fontSize: "9px",
          color: "#a8a8c8",
        }}
      >
        {item.name}
      </h3>
      <p className="text-center opacity-70" style={{ fontSize: "16px", color: "#7a7a9a" }}>
        {item.domain} · {item.year}
      </p>
      <div className="flex flex-wrap gap-1 justify-center">
        {item.tags.map((tag) => (
          <span
            key={tag}
            className="px-2 py-0.5"
            style={{
              fontSize: "13px",
              border: "1px solid #2e2e4a",
              color: "#5a5a8a",
              background: "#0d0d16",
            }}
          >
            {tag}
          </span>
        ))}
      </div>
      <p
        className="text-center italic opacity-50 mt-auto pt-2"
        style={{
          fontSize: "15px",
          color: "#6a6a8a",
          borderTop: "1px solid #2e2e3d",
        }}
      >
        &ldquo;{item.epitaph}&rdquo;
      </p>
    </div>
  );
}

// ─── Main page ─────────────────────────────────────────────────────────────────

export default function Home() {
  const [tab, setTab] = useState<Tab>("projects");
  const [query, setQuery] = useState("");
  const [luckyId, setLuckyId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return PROJECTS;
    return PROJECTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.hackathon.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q)) ||
        p.epitaph.toLowerCase().includes(q)
    );
  }, [query]);

  const filteredResearch = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return RESEARCH;
    return RESEARCH.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        r.domain.toLowerCase().includes(q) ||
        r.tags.some((t) => t.toLowerCase().includes(q))
    );
  }, [query]);

  function handleLucky() {
    const pool = tab === "projects" ? filtered : filteredResearch;
    if (pool.length === 0) return;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    setLuckyId(pick.id);
    // scroll to / highlight — clear after 3s
    setTimeout(() => setLuckyId(null), 3000);
  }

  return (
    <main
      className="relative min-h-screen flex flex-col"
      style={{ background: "#05080f" }}
    >
      {/* ── CRT scanline overlay ── */}
      <div
        className="pointer-events-none fixed inset-0 z-50"
        style={{
          background:
            "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,0.06) 3px, rgba(0,0,0,0.06) 4px)",
        }}
      />

      {/* ── Header ── */}
      <header className="relative z-10 flex flex-col items-center pt-10 pb-2 px-4">
        <h1
          className="text-center leading-relaxed"
          style={{
            fontFamily: "var(--font-pixel)",
            fontSize: "clamp(12px, 3.5vw, 22px)",
            color: "#c8b97e",
            textShadow: "0 0 12px #c8b97e60, 2px 2px 0 #2a1a00",
            letterSpacing: "0.05em",
          }}
        >
          GRAVEYARD OF IDEAS
        </h1>
        <p
          className="mt-3 opacity-60 tracking-widest"
          style={{
            fontFamily: "var(--font-terminal)",
            fontSize: "clamp(16px, 3vw, 22px)",
            color: "#8a7a5a",
          }}
        >
          where projects come to rest
        </p>
      </header>

      {/* ── Grave scene ── */}
      <section className="relative z-10 px-4 py-4">
        <GraveScene />
      </section>

      {/* ── Search ── */}
      <section className="relative z-10 flex flex-col items-center gap-4 px-4 pb-6">
        <div className="flex w-full max-w-xl gap-0">
          <input
            className="pixel-input flex-1 px-4 py-3 outline-none placeholder-opacity-40"
            placeholder="search the graves..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{
              fontFamily: "var(--font-terminal)",
              fontSize: "20px",
              background: "#080e08",
              color: "#c8b97e",
              border: "2px solid #2e4a2e",
              borderRight: "none",
            }}
          />
          <button
            onClick={() => {}}
            className="px-4 py-3 transition-colors"
            style={{
              fontFamily: "var(--font-pixel)",
              fontSize: "8px",
              background: "#1a2e1a",
              color: "#c8b97e",
              border: "2px solid #2e4a2e",
              cursor: "pointer",
            }}
            onMouseEnter={(e) =>
              ((e.target as HTMLElement).style.background = "#243a24")
            }
            onMouseLeave={(e) =>
              ((e.target as HTMLElement).style.background = "#1a2e1a")
            }
          >
            SEARCH
          </button>
        </div>

        <button
          onClick={handleLucky}
          className="px-6 py-3 transition-all"
          style={{
            fontFamily: "var(--font-pixel)",
            fontSize: "8px",
            background: "#1a140a",
            color: "#c8b97e",
            border: "2px solid #4a3a1a",
            cursor: "pointer",
            letterSpacing: "0.05em",
          }}
          onMouseEnter={(e) => {
            const el = e.target as HTMLElement;
            el.style.background = "#2a200e";
            el.style.boxShadow = "0 0 12px #c8b97e30";
          }}
          onMouseLeave={(e) => {
            const el = e.target as HTMLElement;
            el.style.background = "#1a140a";
            el.style.boxShadow = "none";
          }}
        >
          🎲 I&apos;M FEELING LUCKY
        </button>

        {luckyId && (
          <p
            className="opacity-70"
            style={{ fontFamily: "var(--font-terminal)", fontSize: "18px", color: "#c8b97e" }}
          >
            ↓ found one for you
          </p>
        )}
      </section>

      {/* ── Tabs ── */}
      <section className="relative z-10 flex justify-center px-4 mb-6">
        <div style={{ border: "2px solid #2e3d2e" }}>
          {(["projects", "research"] as Tab[]).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className="px-8 py-3 transition-colors"
              style={{
                fontFamily: "var(--font-pixel)",
                fontSize: "9px",
                background: tab === t ? "#1a2e1a" : "transparent",
                color: tab === t ? "#c8b97e" : "#4a6a4a",
                borderRight: t === "projects" ? "2px solid #2e3d2e" : "none",
                cursor: "pointer",
                letterSpacing: "0.05em",
              }}
            >
              {t.toUpperCase()}
              {t === "research" && (
                <span
                  className="ml-2 opacity-50"
                  style={{ fontSize: "7px" }}
                >
                  [SOON]
                </span>
              )}
            </button>
          ))}
        </div>
      </section>

      {/* ── Grid ── */}
      <section className="relative z-10 px-6 pb-16 max-w-6xl mx-auto w-full">
        {tab === "projects" && (
          <>
            {filtered.length === 0 ? (
              <p
                className="text-center py-16 opacity-40"
                style={{ fontFamily: "var(--font-terminal)", fontSize: "22px" }}
              >
                no bodies found matching &ldquo;{query}&rdquo;
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {filtered.map((p) => (
                  <ProjectCard
                    key={p.id}
                    item={p}
                    highlighted={luckyId === p.id}
                  />
                ))}
              </div>
            )}
          </>
        )}

        {tab === "research" && (
          <>
            <p
              className="text-center mb-6 opacity-40"
              style={{ fontFamily: "var(--font-terminal)", fontSize: "18px", color: "#8a8aaa" }}
            >
              research graveyard — coming soon. a few previews below.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filteredResearch.map((r) => (
                <ResearchCard key={r.id} item={r} />
              ))}
            </div>
          </>
        )}
      </section>

      {/* ── Footer ── */}
      <footer
        className="relative z-10 text-center pb-8 opacity-30"
        style={{ fontFamily: "var(--font-terminal)", fontSize: "15px" }}
      >
        est. 2024 · we are all necromancers here · dig carefully
      </footer>
    </main>
  );
}
