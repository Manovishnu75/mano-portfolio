"use client";

import { useEffect, useState } from "react";

type Cell = "X" | "O" | null;
const LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function winner(b: Cell[]): Cell | "draw" | null {
  for (const [a, c, d] of LINES) {
    if (b[a] && b[a] === b[c] && b[a] === b[d]) return b[a];
  }
  return b.every(Boolean) ? "draw" : null;
}

function aiMove(b: Cell[]): number {
  const find = (p: Cell) => {
    for (const line of LINES) {
      const vals = line.map((i) => b[i]);
      if (vals.filter((v) => v === p).length === 2 && vals.includes(null)) return line[vals.indexOf(null)];
    }
    return -1;
  };
  let m = find("O");
  if (m >= 0) return m;
  m = find("X");
  if (m >= 0) return m;
  if (b[4] === null) return 4;
  const empty = b.map((c, i) => (c ? -1 : i)).filter((i) => i >= 0);
  return empty[Math.floor(Math.random() * empty.length)];
}

function TicTacToe() {
  const [board, setBoard] = useState<Cell[]>(Array(9).fill(null));
  const result = winner(board);

  function play(i: number) {
    if (board[i] || result) return;
    const next = [...board];
    next[i] = "X";
    if (!winner(next)) next[aiMove(next)] = "O";
    setBoard(next);
  }

  const status =
    result === "X" ? "You win!" : result === "O" ? "Computer wins." : result === "draw" ? "Draw." : "Your move (X)";

  return (
    <div className="game">
      <h3>Tic Tac Toe</h3>
      <div className="ttt" role="group" aria-label="Tic Tac Toe board">
        {board.map((c, i) => (
          <button key={i} onClick={() => play(i)} aria-label={`Cell ${i + 1}: ${c ?? "empty"}`}>
            {c}
          </button>
        ))}
      </div>
      <p className="muted small" role="status">
        {status}
      </p>
      <button className="chip" onClick={() => setBoard(Array(9).fill(null))}>
        Reset
      </button>
    </div>
  );
}

function BinaryDecoder() {
  const [target, setTarget] = useState<number | null>(null);
  const [input, setInput] = useState("");
  const [streak, setStreak] = useState(0);
  const [msg, setMsg] = useState("");

  const roll = () => setTarget(Math.floor(Math.random() * 256));
  useEffect(roll, []);

  function check(e: React.FormEvent) {
    e.preventDefault();
    if (target === null || input.trim() === "") return;
    if (parseInt(input, 10) === target) {
      setStreak((s) => s + 1);
      setMsg("Correct!");
      roll();
    } else {
      setStreak(0);
      setMsg(`Not quite. It was ${target}.`);
      roll();
    }
    setInput("");
  }

  return (
    <div className="game">
      <h3>Binary Decoder</h3>
      <p className="bin">{target === null ? "········" : target.toString(2).padStart(8, "0")}</p>
      <form onSubmit={check} className="bin-form">
        <label htmlFor="bin-in" className="sr-only">
          Decimal value
        </label>
        <input
          id="bin-in"
          value={input}
          onChange={(e) => setInput(e.target.value.replace(/\D/g, ""))}
          inputMode="numeric"
          placeholder="decimal?"
        />
        <button className="chip" type="submit">
          Check
        </button>
      </form>
      <p className="muted small" role="status">
        Streak: {streak} {msg && `· ${msg}`}
      </p>
    </div>
  );
}

export default function SimLab() {
  return (
    <div className="card">
      <h2>Simulation lab</h2>
      <p className="muted small">Two quick games. Because debugging needs breaks.</p>
      <div className="games">
        <TicTacToe />
        <BinaryDecoder />
      </div>
    </div>
  );
}
