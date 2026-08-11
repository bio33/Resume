"use client";

import { useEffect, useRef, useState } from "react";
import { careerDistricts, type CareerDistrict } from "@/content/portfolio";

type Panel =
  | { kind: "district"; district: CareerDistrict }
  | { kind: "resume" }
  | { kind: "beyond" }
  | null;

export function PortfolioExperience() {
  const [panel, setPanel] = useState<Panel>(null);
  const [activeDistrict, setActiveDistrict] = useState(careerDistricts[0].id);
  const sceneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!panel) return;

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setPanel(null);
    }

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [panel]);

  function openDistrict(district: CareerDistrict) {
    setActiveDistrict(district.id);
    setPanel({ kind: "district", district });
  }

  function focusDistrict(district: CareerDistrict) {
    setActiveDistrict(district.id);
    const scene = sceneRef.current;
    if (!scene) return;

    const target = scene.scrollWidth * district.focus - scene.clientWidth / 2;
    scene.scrollTo({ left: Math.max(0, target), behavior: "smooth" });
  }

  return (
    <main className="career-shell">
      <h1 className="sr-only">Tushar Gupta: Building Systems</h1>
      <p className="sr-only">
        A cinematic career portfolio covering education, early career,
        enterprise cloud engineering, and independent tech consultancy.
      </p>

      <div className="scene-viewport" ref={sceneRef} aria-label="Career City panorama">
        <section className="career-scene">
          {/* The scene must preserve exact pixel alignment with percentage hotspots. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="scene-art"
            src="/career-city.png"
            alt="Pixel-art Career City showing Foundation Fields, Early Career Harbor, Cloud Metropolis, and Tech Consultancy connected by the Career Express train."
          />

          <div className="district-map" aria-label="Career districts">
            {careerDistricts.map((district) => (
              <button
                key={district.id}
                className={`district-hotspot district-${district.id}`}
                style={{
                  left: `${district.region.left}%`,
                  width: `${district.region.width}%`,
                }}
                onClick={() => openDistrict(district)}
                onFocus={() => setActiveDistrict(district.id)}
                onMouseEnter={() => setActiveDistrict(district.id)}
                aria-label={`Explore ${district.title}`}
              >
                <span>{district.title}</span>
                <small>{district.subtitle}</small>
              </button>
            ))}
          </div>

          <nav className="art-actions" aria-label="Main portfolio actions">
            <button className="start-action" onClick={() => openDistrict(careerDistricts[0])}>
              <span className="sr-only">Start journey</span>
            </button>
            <button className="resume-action" onClick={() => setPanel({ kind: "resume" })}>
              <span className="sr-only">Open quick résumé</span>
            </button>
            <button className="beyond-action" onClick={() => setPanel({ kind: "beyond" })}>
              <span className="sr-only">Explore life beyond work</span>
            </button>
          </nav>

          <nav className="contact-hotspots" aria-label="External links">
            <a className="github-link" href="https://github.com/bio33" target="_blank" rel="noreferrer">
              <span className="sr-only">Code repository on GitHub</span>
            </a>
            <a className="email-link" href="mailto:tushar1994gupta@gmail.com">
              <span className="sr-only">Get in touch by email</span>
            </a>
          </nav>
        </section>
      </div>

      <nav className="mobile-districts" aria-label="Choose a career district">
        {careerDistricts.map((district, index) => (
          <button
            key={district.id}
            className={activeDistrict === district.id ? "active" : ""}
            onClick={() => focusDistrict(district)}
          >
            <span>0{index + 1}</span>
            {district.shortTitle}
          </button>
        ))}
      </nav>

      <p className="explore-hint">Select a district to open its story · swipe horizontally on smaller screens</p>

      {panel && (
        <div className="panel-backdrop" onMouseDown={() => setPanel(null)}>
          <aside
            className="story-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="panel-title"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <button className="panel-close" onClick={() => setPanel(null)} aria-label="Close panel">×</button>
            {panel.kind === "district" && <DistrictStory district={panel.district} />}
            {panel.kind === "resume" && <QuickResume />}
            {panel.kind === "beyond" && <BeyondWork />}
          </aside>
        </div>
      )}
    </main>
  );
}

function DistrictStory({ district }: { district: CareerDistrict }) {
  return (
    <>
      <p className="panel-kicker">{district.period} · CAREER DISTRICT</p>
      <h2 id="panel-title">{district.title}</h2>
      <p className="panel-subtitle">{district.subtitle}</p>
      <p className="panel-lead">{district.summary}</p>

      <div className="landmark-list">
        {district.landmarks.map((landmark) => (
          <article key={landmark.title}>
            <span aria-hidden="true">{landmark.marker}</span>
            <div>
              <h3>{landmark.title}</h3>
              <p>{landmark.description}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="skill-list" aria-label="Key skills">
        {district.skills.map((skill) => <span key={skill}>{skill}</span>)}
      </div>
      <p className="review-note">First-pass content shell — detailed project stories will be added after the visual layout is approved.</p>
    </>
  );
}

function QuickResume() {
  return (
    <>
      <p className="panel-kicker">QUICK RÉSUMÉ</p>
      <h2 id="panel-title">Tushar Gupta</h2>
      <p className="panel-subtitle">Software Developer · Problem Solver · Systems Thinker</p>
      <p className="panel-lead">
        I build cloud platforms, integrations, ERP systems, and operational software that connects digital workflows with real-world business operations.
      </p>
      <div className="resume-route">
        {careerDistricts.map((district) => (
          <article key={district.id}>
            <time>{district.period}</time>
            <div><h3>{district.title}</h3><p>{district.summary}</p></div>
          </article>
        ))}
      </div>
      <a className="panel-cta" href="mailto:tushar1994gupta@gmail.com">GET IN TOUCH</a>
    </>
  );
}

function BeyondWork() {
  return (
    <>
      <p className="panel-kicker">SIDE QUEST CITY</p>
      <h2 id="panel-title">Life beyond the terminal</h2>
      <p className="panel-subtitle">Sports · Music · Community · Making</p>
      <p className="panel-lead">
        This destination will become the second panoramic world, using the same clickable-landmark system as Career City.
      </p>
      <div className="coming-soon">NEXT VISUAL MILESTONE</div>
    </>
  );
}
