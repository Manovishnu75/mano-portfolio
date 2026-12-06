"use client";

import { useState } from "react";
import { skills } from "@/data/portfolio";

const SHORT: Record<string, string> = {
  "Data Science & Analytics": "Data Science",
  "Business Intelligence": "BI",
  "Generative AI & AI Tools": "GenAI",
  "Databases & Web": "Web & DB",
  Languages: "Languages",
  Professional: "Soft skills",
};

const CX = 350;
const CY = 210;
const RX = 250;
const RY = 150;

export default function SkillsMap() {
  const [active, setActive] = useState(0);

  const hubs = skills.map((g, i) => {
    const a = (-90 + (360 / skills.length) * i) * (Math.PI / 180);
    const x = CX + RX * Math.cos(a);
    const y = CY + RY * Math.sin(a);
    const dots = g.items.map((_, k) => {
      const da = (2 * Math.PI * k) / g.items.length;
      return { x: x + 36 * Math.cos(da), y: y + 36 * Math.sin(da) };
    });
    return { g, x, y, dots };
  });

  return (
    <div className="card">
      <h2>Skills map</h2>
      <p className="muted small">A network instead of progress bars. Hover or tap a node to see its skills.</p>
      <svg viewBox="0 0 700 420" className="skillmap" role="group" aria-label="Skills network graph">
        {hubs.map((h) => (
          <line key={"l" + h.g.group} x1={CX} y1={CY} x2={h.x} y2={h.y} className="edge" />
        ))}
        <circle cx={CX} cy={CY} r={30} className="core" />
        <text x={CX} y={CY + 4} textAnchor="middle" className="core-text">
          MANO
        </text>
        {hubs.map((h, i) => (
          <g
            key={h.g.group}
            className={`hub ${i === active ? "on" : ""}`}
            tabIndex={0}
            role="button"
            aria-pressed={i === active}
            aria-label={`${h.g.group}: ${h.g.items.length} skills`}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            onClick={() => setActive(i)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setActive(i);
              }
            }}
          >
            {h.dots.map((d, k) => (
              <g key={k}>
                <line x1={h.x} y1={h.y} x2={d.x} y2={d.y} className="edge" />
                <circle cx={d.x} cy={d.y} r={5} className="dotn" />
              </g>
            ))}
            <circle cx={h.x} cy={h.y} r={22} className="hubc" />
            <text x={h.x} y={h.y + 40 + (h.y > CY ? 12 : -2)} textAnchor="middle" className="hub-text">
              {SHORT[h.g.group] ?? h.g.group}
            </text>
          </g>
        ))}
      </svg>
      <div className="active-skills" aria-live="polite">
        <p className="skill-title">{skills[active].group}</p>
        <div className="chips-row">
          {skills[active].items.map((s) => (
            <span className="pill" key={s}>
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
