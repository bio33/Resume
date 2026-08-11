"use client";

import { useCallback, useState } from "react";
import { GameCanvas } from "@/components/GameCanvas";
import { careerStops, lifeStops, type PortfolioStop, type WorldId } from "@/content/portfolio";

type Panel = "intro" | "quick-resume" | "about" | null;

export function PortfolioExperience() {
  const [world, setWorld] = useState<WorldId>("career");
  const [selected, setSelected] = useState<PortfolioStop | null>(null);
  const [nearby, setNearby] = useState<PortfolioStop | null>(null);
  const [panel, setPanel] = useState<Panel>("intro");

  const inspect = useCallback((stop: PortfolioStop) => setSelected(stop), []);
  const updateNearby = useCallback((stop: PortfolioStop | null) => setNearby(stop), []);

  function changeWorld(nextWorld: WorldId) {
    setSelected(null);
    setNearby(null);
    setWorld(nextWorld);
    setPanel(null);
  }

  return (
    <main className="portfolio-shell">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Tushar Gupta home">
          <span className="brand-mark">TG</span>
          <span>
            <strong>TUSHAR GUPTA</strong>
            <small>BUILDING SYSTEMS</small>
          </span>
        </a>

        <nav aria-label="Portfolio navigation">
          <button className={world === "career" ? "active" : ""} onClick={() => changeWorld("career")}>Career City</button>
          <button className={world === "life" ? "active" : ""} onClick={() => changeWorld("life")}>Beyond Work</button>
          <button onClick={() => setPanel("quick-resume")}>Quick Résumé</button>
          <button onClick={() => setPanel("about")}>About</button>
        </nav>
      </header>

      <section className="hero-copy" id="top">
        <p className="kicker">INTERACTIVE RESUME · PROTOTYPE 01</p>
        <h1>{world === "career" ? "A career built like a city." : "Life beyond the terminal."}</h1>
        <p>
          {world === "career"
            ? "Walk through the stations that shaped my journey—from computer science classrooms to cloud platforms and real-world consultancy."
            : "Explore the interests, practice, and community work that keep the person behind the engineer curious."}
        </p>
      </section>

      <section className="game-frame" aria-label="Interactive resume experience">
        <div className="game-hud">
          <span className="status-dot" />
          <span>{world === "career" ? "CAREER LINE" : "LIFE LINE"}</span>
          <span className="hud-spacer" />
          <span>{nearby ? `NEAR: ${nearby.title.toUpperCase()}` : "FOLLOW THE TRACK →"}</span>
        </div>

        <GameCanvas world={world} onInteract={inspect} onNearbyChange={updateNearby} />

        <div className="interaction-bar">
          <div>
            <strong>{nearby ? nearby.title : "Explore the city"}</strong>
            <span>{nearby ? nearby.summary : "Use ← → or A/D to move between stations."}</span>
          </div>
          <div className="controls" aria-label="Touch controls">
            <button data-control="left" aria-label="Move left">←</button>
            <button data-control="right" aria-label="Move right">→</button>
            <button data-control="interact" className="interact" disabled={!nearby}>E · INSPECT</button>
          </div>
        </div>
      </section>

      <section className="route-strip" aria-label="Current route">
        {(world === "career" ? careerStops : lifeStops).map((stop) => (
          <button key={stop.id} onClick={() => setSelected(stop)}>
            <span style={{ backgroundColor: `#${stop.accent.toString(16).padStart(6, "0")}` }} />
            <strong>{stop.title}</strong>
            <small>{stop.period}</small>
          </button>
        ))}
      </section>

      <footer>
        <span>© {new Date().getFullYear()} Tushar Gupta</span>
        <span>React · TypeScript · Phaser · Pixel dreams</span>
        <div><a href="https://github.com/bio33" target="_blank" rel="noreferrer">GitHub</a><span>LinkedIn · add URL</span></div>
      </footer>

      {panel === "intro" && (
        <div className="modal-backdrop" role="presentation" onMouseDown={() => setPanel(null)}>
          <section className="pixel-modal intro-modal" role="dialog" aria-modal="true" aria-labelledby="welcome-title" onMouseDown={(event) => event.stopPropagation()}>
            <p className="modal-label">NEW JOURNEY</p>
            <h2 id="welcome-title">Tushar Gupta: Building Systems</h2>
            <p>An interactive résumé prototype. Explore the city at your pace, or jump straight to the readable résumé.</p>
            <div className="modal-actions">
              <button className="primary" onClick={() => setPanel(null)}>START CAREER JOURNEY</button>
              <button onClick={() => { setWorld("life"); setPanel(null); }}>EXPLORE BEYOND WORK</button>
              <button onClick={() => setPanel("quick-resume")}>OPEN QUICK RÉSUMÉ</button>
            </div>
            <small>Keyboard: arrow keys or A/D · Press E near a station</small>
          </section>
        </div>
      )}

      {selected && (
        <div className="modal-backdrop" role="presentation" onMouseDown={() => setSelected(null)}>
          <article className="pixel-modal project-modal" role="dialog" aria-modal="true" aria-labelledby="project-title" onMouseDown={(event) => event.stopPropagation()}>
            <button className="close" onClick={() => setSelected(null)} aria-label="Close project details">×</button>
            <p className="modal-label">{selected.eyebrow}</p>
            <h2 id="project-title">{selected.title}</h2>
            <p className="period">{selected.period}</p>
            <p className="lead">{selected.summary}</p>
            <div className="detail-grid">
              <div><span>MISSION</span><p>{selected.mission}</p></div>
              <div><span>IMPACT</span><p>{selected.impact}</p></div>
            </div>
            <div className="skill-list">{selected.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
            <p className="placeholder-note">Content is intentionally editable while the final résumé story is being refined.</p>
          </article>
        </div>
      )}

      {panel === "quick-resume" && (
        <div className="modal-backdrop" role="presentation" onMouseDown={() => setPanel(null)}>
          <section className="pixel-modal resume-modal" role="dialog" aria-modal="true" aria-labelledby="resume-title" onMouseDown={(event) => event.stopPropagation()}>
            <button className="close" onClick={() => setPanel(null)} aria-label="Close quick resume">×</button>
            <p className="modal-label">QUICK RÉSUMÉ</p>
            <h2 id="resume-title">Tushar Gupta</h2>
            <p className="lead">Software engineer building cloud platforms, integrations, business systems, and operational software.</p>
            <div className="resume-list">
              {careerStops.slice().reverse().map((stop) => (
                <article key={stop.id}>
                  <time>{stop.period}</time>
                  <div><h3>{stop.title}</h3><p>{stop.summary}</p><small>{stop.skills.join(" · ")}</small></div>
                </article>
              ))}
            </div>
            <p className="placeholder-note">Replace this prototype content and add the final PDF in <code>public/resume.pdf</code>.</p>
          </section>
        </div>
      )}

      {panel === "about" && (
        <div className="modal-backdrop" role="presentation" onMouseDown={() => setPanel(null)}>
          <section className="pixel-modal" role="dialog" aria-modal="true" aria-labelledby="about-title" onMouseDown={(event) => event.stopPropagation()}>
            <button className="close" onClick={() => setPanel(null)} aria-label="Close about panel">×</button>
            <p className="modal-label">ABOUT THIS WORLD</p>
            <h2 id="about-title">An interactive résumé, not a game to finish.</h2>
            <p className="lead">The city is a visual layer over accessible résumé content. Every station is powered by structured data, so projects, wording, and entire locations can change without rebuilding the game.</p>
          </section>
        </div>
      )}
    </main>
  );
}
