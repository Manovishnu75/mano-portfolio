"use client";

import { useEffect, useState } from "react";

const N = 30;

function toPath(vals: number[], w: number, h: number): string {
  const step = w / (vals.length - 1);
  return vals
    .map((v, i) => `${i === 0 ? "M" : "L"}${(i * step).toFixed(1)},${(h - (v / 100) * h).toFixed(1)}`)
    .join(" ");
}

const seed = (base: number, amp: number) =>
  Array.from({ length: N }, (_, i) => Math.round(base + Math.sin(i / 3) * amp));

function walk(prev: number[], min: number, max: number): number[] {
  const last = prev[prev.length - 1];
  const next = Math.min(max, Math.max(min, last + (Math.random() - 0.5) * 14));
  return [...prev.slice(1), Math.round(next)];
}

export default function Telemetry() {
  const [cpu, setCpu] = useState<number[]>(() => seed(38, 8));
  const [net, setNet] = useState<number[]>(() => seed(45, 10));

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => {
      setCpu((p) => walk(p, 12, 85));
      setNet((p) => walk(p, 20, 80));
    }, 1500);
    return () => clearInterval(t);
  }, []);

  const c = cpu[cpu.length - 1];
  const n = net[net.length - 1];
  const ram = (4.5 + (c / 100) * 1.5).toFixed(1);

  return (
    <div className="card">
      <h2>Live telemetry</h2>
      <p className="muted small">Simulated demo metrics, not real server data.</p>
      <div className="metrics">
        <div>
          <span className="metric-label">CPU</span>
          <strong>{c}%</strong>
        </div>
        <div>
          <span className="metric-label">RAM</span>
          <strong>{ram} GB</strong>
        </div>
        <div>
          <span className="metric-label">NET</span>
          <strong>{n} ms</strong>
        </div>
      </div>
      <svg viewBox="0 0 300 70" className="spark" role="img" aria-label="Simulated CPU and network trend chart">
        <path d={toPath(cpu, 300, 70)} fill="none" stroke="var(--accent)" strokeWidth="2" />
        <path d={toPath(net, 300, 70)} fill="none" stroke="var(--accent-2)" strokeWidth="2" opacity="0.8" />
      </svg>
      <p className="muted small">
        <span className="swatch" style={{ background: "var(--accent)" }} /> CPU trend{" "}
        <span className="swatch" style={{ background: "var(--accent-2)" }} /> Network activity
      </p>
    </div>
  );
}
