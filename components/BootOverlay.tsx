"use client";

import { useEffect, useState } from "react";

const LINES = [
  "Initializing MANO-OS…",
  "[ ok ] loading profile",
  "[ ok ] mounting projects",
  "[ ok ] starting terminal",
  "Ready.",
];

export default function BootOverlay() {
  const [show, setShow] = useState(false);
  const [n, setN] = useState(1);

  function finish() {
    try {
      sessionStorage.setItem("mano-boot", "1");
    } catch {
      /* ignore */
    }
    setShow(false);
  }

  useEffect(() => {
    try {
      if (sessionStorage.getItem("mano-boot")) return;
    } catch {
      /* ignore */
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setShow(true);
  }, []);

  useEffect(() => {
    if (!show) return;
    const t = setInterval(() => setN((x) => x + 1), 380);
    return () => clearInterval(t);
  }, [show]);

  useEffect(() => {
    if (show && n > LINES.length + 1) finish();
  }, [n, show]);

  if (!show) return null;

  return (
    <div className="boot" role="status" aria-label="Loading portfolio">
      <div className="boot-box">
        {LINES.slice(0, n).map((l) => (
          <div key={l} className="line accent">
            {l}
          </div>
        ))}
        <button className="chip" onClick={finish}>
          Skip intro
        </button>
      </div>
    </div>
  );
}
