"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { commands, THEMES } from "@/lib/commands";
import { projects } from "@/data/portfolio";

type Item = { label: string; hint: string; run: string };

type Props = { open: boolean; onClose: () => void; onRun: (cmd: string) => void };

export default function CommandPalette({ open, onClose, onRun }: Props) {
  const [query, setQuery] = useState("");
  const [sel, setSel] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items: Item[] = useMemo(() => {
    const base: Item[] = commands
      .filter((c) => !c.usage)
      .map((c) => ({ label: c.name, hint: c.description, run: c.name }));
    const proj: Item[] = projects.map((p, i) => ({
      label: `open ${p.name}`,
      hint: "Open project window",
      run: `open ${i + 1}`,
    }));
    const themes: Item[] = THEMES.map((t) => ({ label: `theme ${t}`, hint: "Switch theme", run: `theme ${t}` }));
    return [...base, ...proj, ...themes];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((i) => i.label.toLowerCase().includes(q) || i.hint.toLowerCase().includes(q));
  }, [items, query]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setSel(0);
      setTimeout(() => inputRef.current?.focus(), 0);
    }
  }, [open]);

  useEffect(() => {
    setSel(0);
  }, [query]);

  if (!open) return null;

  function choose(i: number) {
    const item = filtered[i];
    if (!item) return;
    onClose();
    onRun(item.run);
  }

  return (
    <div className="overlay top" onClick={onClose}>
      <div
        className="palette"
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        onClick={(e) => e.stopPropagation()}
      >
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Type a command or project…"
          aria-label="Search commands"
          onKeyDown={(e) => {
            if (e.key === "Escape") onClose();
            else if (e.key === "ArrowDown") {
              e.preventDefault();
              setSel((s) => Math.min(filtered.length - 1, s + 1));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setSel((s) => Math.max(0, s - 1));
            } else if (e.key === "Enter") {
              e.preventDefault();
              choose(sel);
            }
          }}
        />
        <ul role="listbox" aria-label="Results">
          {filtered.length === 0 && <li className="empty">No matches</li>}
          {filtered.map((it, i) => (
            <li
              key={it.label}
              role="option"
              aria-selected={i === sel}
              className={i === sel ? "sel" : ""}
              onMouseEnter={() => setSel(i)}
              onClick={() => choose(i)}
            >
              <span>{it.label}</span>
              <span className="hint">{it.hint}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
