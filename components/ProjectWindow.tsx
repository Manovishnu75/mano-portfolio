"use client";

import { useEffect, useRef } from "react";
import type { Project } from "@/data/portfolio";
import { profile } from "@/data/portfolio";

type Props = { project: Project | null; onClose: () => void };

export default function ProjectWindow({ project, onClose }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="overlay" onClick={onClose}>
      <div
        className="window"
        role="dialog"
        aria-modal="true"
        aria-label={`${project.name} project window`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="win-bar">
          <span className="dot r" aria-hidden="true" />
          <span className="dot y" aria-hidden="true" />
          <span className="dot g" aria-hidden="true" />
          <span className="win-title">{project.id}.app</span>
          <button ref={closeRef} className="win-close" onClick={onClose} aria-label="Close project window">
            Esc ✕
          </button>
        </div>
        <div className="win-body">
          <p className="tag">{project.tag}</p>
          <h2>{project.name}</h2>
          <p className="muted">{project.description}</p>

          <h3>Highlights</h3>
          <ul>
            {project.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>

          <h3>Stack</h3>
          <div className="chips-row">
            {project.stack.map((s) => (
              <span className="pill" key={s}>
                {s}
              </span>
            ))}
          </div>

          <div className="win-links">
            {project.demo && (
              <a className="btn" href={project.demo} target="_blank" rel="noopener noreferrer">
                Live demo
              </a>
            )}
            <a className="btn ghost" href={project.repo ?? profile.github} target="_blank" rel="noopener noreferrer">
              {project.repo ? "Source code" : "GitHub profile"}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
