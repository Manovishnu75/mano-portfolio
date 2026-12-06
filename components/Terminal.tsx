"use client";

import { useEffect, useRef, useState } from "react";
import type { Line } from "@/lib/commands";
import { suggest } from "@/lib/commands";

export type Entry = { id: number; cmd: string; out: Line[] };

type Props = {
  entries: Entry[];
  onRun: (cmd: string) => void;
};

function commonPrefix(items: string[]): string {
  if (items.length === 0) return "";
  let p = items[0];
  for (const s of items) {
    while (!s.startsWith(p)) p = p.slice(0, -1);
  }
  return p;
}

export default function Terminal({ entries, onRun }: Props) {
  const [value, setValue] = useState("");
  const [histIdx, setHistIdx] = useState<number | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const logRef = useRef<HTMLDivElement>(null);

  const history = entries.filter((e) => e.cmd).map((e) => e.cmd);

  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [entries]);

  function submit() {
    const v = value.trim();
    if (!v) return;
    onRun(v);
    setValue("");
    setHistIdx(null);
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      e.preventDefault();
      submit();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      const next = histIdx === null ? history.length - 1 : Math.max(0, histIdx - 1);
      setHistIdx(next);
      setValue(history[next]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (histIdx === null) return;
      const next = histIdx + 1;
      if (next >= history.length) {
        setHistIdx(null);
        setValue("");
      } else {
        setHistIdx(next);
        setValue(history[next]);
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      if (value.includes(" ")) return;
      const matches = suggest(value);
      if (matches.length === 0) return;
      setValue(matches.length === 1 ? matches[0] + " " : commonPrefix(matches));
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      onRun("clear");
    }
  }

  return (
    <div
      className="terminal"
      onClick={() => {
        if (!window.getSelection()?.toString()) inputRef.current?.focus();
      }}
    >
      <div className="term-bar" aria-hidden="true">
        <span className="dot r" />
        <span className="dot y" />
        <span className="dot g" />
        <span className="term-title">mano@portfolio: ~</span>
      </div>

      <div className="term-log" ref={logRef} role="log" aria-live="polite" aria-label="Terminal output">
        {entries.map((entry) => (
          <div className="entry" key={entry.id}>
            {entry.cmd && (
              <div className="prompt-line">
                <span className="prompt">mano@portfolio:~$</span> <span>{entry.cmd}</span>
              </div>
            )}
            {entry.out.map((line, i) =>
              line.href ? (
                <a
                  key={i}
                  className={`line ${line.kind ?? "out"} lnk`}
                  href={line.href}
                  target={line.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                >
                  {line.text}
                </a>
              ) : (
                <div key={i} className={`line ${line.kind ?? "out"}`}>
                  {line.text}
                </div>
              ),
            )}
          </div>
        ))}
      </div>

      <form
        className="term-input"
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
      >
        <label htmlFor="term-cmd" className="prompt">
          mano@portfolio:~$
        </label>
        <input
          id="term-cmd"
          ref={inputRef}
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            setHistIdx(null);
          }}
          onKeyDown={onKeyDown}
          autoComplete="off"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          placeholder="type `help`"
          aria-label="Terminal command input"
        />
        <button type="submit" className="run-btn" aria-label="Run command">
          ↵
        </button>
      </form>
    </div>
  );
}
