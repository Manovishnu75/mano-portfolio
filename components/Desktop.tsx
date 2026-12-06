"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Terminal, { type Entry } from "@/components/Terminal";
import ProjectWindow from "@/components/ProjectWindow";
import CommandPalette from "@/components/CommandPalette";
import MatrixRain from "@/components/MatrixRain";
import BootOverlay from "@/components/BootOverlay";
import Telemetry from "@/components/Telemetry";
import GithubTelemetry from "@/components/GithubTelemetry";
import SimLab from "@/components/SimLab";
import SkillsMap from "@/components/SkillsMap";
import { runCommand, type Ctx, type Line } from "@/lib/commands";
import { ACHIEVEMENTS } from "@/lib/achievements";
import { profile, projects, education } from "@/data/portfolio";
import { credentials, timeline } from "@/data/extras";

const STORAGE_KEY = "mano-portfolio:achievements";
const THEME_KEY = "mano-portfolio:theme";

const WELCOME: Line[] = [
  { text: `Welcome to ${profile.name}'s portfolio.`, kind: "title" },
  { text: `${profile.title} · M.Sc. Data Science student`, kind: "out" },
  { text: "Type `help` to see commands, or click a chip below.", kind: "dim" },
];

const QUICK = ["about", "projects", "skills", "education", "certs", "awards", "contact", "resume"];

export default function Desktop() {
  const [entries, setEntries] = useState<Entry[]>([{ id: 0, cmd: "", out: WELCOME }]);
  const [openId, setOpenId] = useState<string | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [matrixOn, setMatrixOn] = useState(false);
  const [unlocked, setUnlocked] = useState<string[]>([]);
  const [toast, setToast] = useState<string | null>(null);
  const [showAllCreds, setShowAllCreds] = useState(false);

  const unlockedRef = useRef<string[]>([]);
  const nextId = useRef(1);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          unlockedRef.current = parsed.filter((x): x is string => typeof x === "string");
          setUnlocked(unlockedRef.current);
        }
      }
      const t = localStorage.getItem(THEME_KEY);
      if (t) document.documentElement.dataset.theme = t;
    } catch {
      /* storage unavailable: ignore */
    }
  }, []);

  const unlock = useCallback((id: string) => {
    if (unlockedRef.current.includes(id)) return;
    unlockedRef.current = [...unlockedRef.current, id];
    setUnlocked(unlockedRef.current);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(unlockedRef.current));
    } catch {
      /* ignore */
    }
    const def = ACHIEVEMENTS.find((a) => a.id === id);
    if (def) {
      setToast(`Achievement unlocked: ${def.title}`);
      if (toastTimer.current) clearTimeout(toastTimer.current);
      toastTimer.current = setTimeout(() => setToast(null), 3500);
    }
  }, []);

  const setTheme = useCallback((t: string) => {
    document.documentElement.dataset.theme = t;
    try {
      localStorage.setItem(THEME_KEY, t);
    } catch {
      /* ignore */
    }
  }, []);

  const run = useCallback(
    (raw: string) => {
      const cmd = raw.trim();
      if (!cmd) return;
      unlock("first-command");

      let cleared = false;
      const ctx: Ctx = {
        openProject: (id) => setOpenId(id),
        clear: () => {
          cleared = true;
          setEntries([]);
        },
        unlock,
        setTheme,
        matrix: () => setMatrixOn(true),
        unlocked: () => unlockedRef.current,
      };

      const out = runCommand(cmd, ctx);
      if (cleared) return;
      setEntries((prev) => [...prev, { id: nextId.current++, cmd, out }]);
    },
    [unlock, setTheme],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((o) => {
          if (!o) unlock("palette-pro");
          return !o;
        });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [unlock]);

  function focusTerminal() {
    document.getElementById("terminal")?.scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => document.getElementById("term-cmd")?.focus(), 350);
  }

  const openProject = projects.find((p) => p.id === openId) ?? null;
  const closeProject = useCallback(() => setOpenId(null), []);
  const stopMatrix = useCallback(() => setMatrixOn(false), []);
  const creds = showAllCreds ? credentials : credentials.slice(0, 4);

  return (
    <div className="shell">
      <a className="skip" href="#main">
        Skip to content
      </a>

      <header className="topbar">
        <div className="brand">
          <span className="brand-dot" aria-hidden="true" />
          Mano command center
        </div>
        <nav className="top-links" aria-label="Sections">
          <a href="#home">Home</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#credentials">Certificates</a>
          <a href="#logs">Logs</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="top-actions">
          <button
            className="pill-btn"
            onClick={() => {
              unlock("palette-pro");
              setPaletteOpen(true);
            }}
            aria-label="Open command palette"
          >
            Search <kbd>Ctrl K</kbd>
          </button>
          <button className="pill-btn" onClick={focusTerminal}>
            Terminal
          </button>
          <button className="pill-btn" onClick={() => run("achievements")} aria-label="Show achievements">
            🏆 {unlocked.length}/{ACHIEVEMENTS.length}
          </button>
        </div>
      </header>

      <main id="main">
        {/* HERO */}
        <section id="home" className="hero-section">
          <div>
            <p className="tag">Available for new opportunities</p>
            <h1>I am {profile.name.replace(" A V", "")}</h1>
            <p className="lead">
              I build data-driven GenAI tools, machine learning systems and full-stack web apps, and I like turning data
              into practical solutions.
            </p>
            <div className="chips-row">
              <a className="btn" href="#projects">
                Explore system
              </a>
              <button className="btn ghost" onClick={focusTerminal}>
                Open terminal
              </button>
              <a className="btn ghost" href={profile.resumeUrl} download>
                📄 Download resume
              </a>
            </div>
            <div className="chips-row">
              <span className="pill">M.Sc. Data Science Student</span>
              <span className="pill">GenAI Developer</span>
              <span className="pill">ML &amp; Data Analytics</span>
            </div>
          </div>
          <div className="boot-panel" aria-hidden="true">
            <div className="line dim">/hero</div>
            <div className="line accent">&gt; system boot --mode=portfolio</div>
            <div className="line out">✓ all modules loaded</div>
            <div className="line dim">&gt; Ready. Press Ctrl+K to navigate.</div>
          </div>
        </section>

        {/* PROFILE + TELEMETRY */}
        <section id="profile" className="two-col">
          <div className="card">
            <h2>System profile</h2>
            <p className="muted">{profile.summary}</p>
            <div className="kv">
              <span>Role</span>
              <strong>{profile.title}</strong>
              <span>Studying</span>
              <strong>M.Sc. Data Science (2026–2027)</strong>
              <span>Stack</span>
              <strong>Python · Flask · React.js · MongoDB</strong>
              <span>Focus</span>
              <strong>Generative AI, ML, analytics</strong>
            </div>
          </div>
          <Telemetry />
        </section>

        {/* TERMINAL */}
        <section id="terminal" aria-label="Interactive terminal">
          <Terminal entries={entries} onRun={run} />
          <div className="chips-row" role="group" aria-label="Quick commands">
            {QUICK.map((c) => (
              <button key={c} className="chip" onClick={() => run(c)}>
                {c}
              </button>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects">
          <h2 className="sec-title">Projects</h2>
          <p className="muted">Desktop-style apps. Click one to open its window.</p>
          <div className="proj-grid">
            {projects.map((p) => (
              <button key={p.id} className="proj app" onClick={() => setOpenId(p.id)}>
                <span className="proj-tag">app</span>
                <span className="proj-name">{p.name}</span>
                <span className="proj-short">{p.short}</span>
                <span className="chips-row">
                  {p.stack.slice(0, 4).map((s) => (
                    <span key={s} className="pill">
                      {s}
                    </span>
                  ))}
                </span>
                <span className="proj-tag">click to open</span>
              </button>
            ))}
          </div>
        </section>

        {/* CREDENTIALS */}
        <section id="credentials">
          <h2 className="sec-title">Credentials &amp; badges</h2>
          <div className="cred-grid">
            {creds.map((c) => (
              <div className="card cred" key={c.title}>
                <span className="badge">{c.badge}</span>
                <strong>{c.title}</strong>
                <span className="muted small">
                  {c.issuer}
                  {c.when ? ` · ${c.when}` : ""}
                </span>
              </div>
            ))}
          </div>
          {credentials.length > 4 && (
            <button className="chip" onClick={() => setShowAllCreds((v) => !v)}>
              {showAllCreds ? "Show fewer" : `Show all credentials (${credentials.length})`}
            </button>
          )}
        </section>

        {/* GITHUB + LAB */}
        <section id="github" className="two-col">
          <GithubTelemetry />
          <SimLab />
        </section>

        {/* LOGS */}
        <section id="logs">
          <h2 className="sec-title">System logs &amp; timeline</h2>
          <div className="logbox">
            <div className="line accent">mano@local:~$ tail -f /var/log/timeline.log</div>
            {timeline.map((t) => (
              <div className="line out" key={t.when + t.text}>
                <span className="dim">[{t.when}]</span> {t.text}
              </div>
            ))}
            <div className="line accent logsep">mano@local:~$ cat /etc/education.conf</div>
            {education.map((e) => (
              <div className="line out" key={e.degree}>
                {e.degree} · {e.school} · {e.period} · {e.note}
              </div>
            ))}
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills">
          <SkillsMap />
        </section>

        {/* CONTACT */}
        <section id="contact" className="card connect">
          <h2 className="sec-title">Let&apos;s build something together.</h2>
          <div className="chips-row">
            <a className="btn" href={`mailto:${profile.email}`}>
              Email
            </a>
            <a className="btn ghost" href={profile.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a className="btn ghost" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a className="btn ghost" href={profile.resumeUrl} download>
              📄 Download resume
            </a>
          </div>
          <p className="muted small">
            mano@local:~$ contact — try it in the terminal above ↑
          </p>
        </section>
      </main>

      <footer className="foot">
        Built with Next.js · type <code>sudo hire-me</code> in the terminal
      </footer>

      <BootOverlay />
      <ProjectWindow project={openProject} onClose={closeProject} />
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} onRun={run} />
      <MatrixRain active={matrixOn} onDone={stopMatrix} />
      {toast && (
        <div className="toast" role="status">
          {toast}
        </div>
      )}
    </div>
  );
}
