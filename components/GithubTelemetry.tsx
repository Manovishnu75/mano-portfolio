"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/portfolio";

type Repo = {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  fork: boolean;
  pushed_at: string;
};
type User = { public_repos: number; followers: number };

const username = profile.github.split("/").filter(Boolean).pop() ?? "";

export default function GithubTelemetry() {
  const [state, setState] = useState<"loading" | "ok" | "error">("loading");
  const [user, setUser] = useState<User | null>(null);
  const [repos, setRepos] = useState<Repo[]>([]);

  useEffect(() => {
    const ctrl = new AbortController();
    async function load() {
      try {
        const [u, r] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`, { signal: ctrl.signal }),
          fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=pushed`, { signal: ctrl.signal }),
        ]);
        if (!u.ok || !r.ok) throw new Error("GitHub API error");
        setUser((await u.json()) as User);
        setRepos((await r.json()) as Repo[]);
        setState("ok");
      } catch (e) {
        if ((e as Error).name !== "AbortError") setState("error");
      }
    }
    load();
    return () => ctrl.abort();
  }, []);

  const own = repos.filter((r) => !r.fork);
  const stars = own.reduce((s, r) => s + r.stargazers_count, 0);
  const top = [...own]
    .sort((a, b) => b.stargazers_count - a.stargazers_count || b.pushed_at.localeCompare(a.pushed_at))
    .slice(0, 4);

  return (
    <div className="card">
      <h2>GitHub telemetry</h2>
      {state === "loading" && <p className="muted">Fetching live data from GitHub…</p>}
      {state === "error" && (
        <p className="muted">
          Couldn&apos;t load live GitHub data right now (rate limit or offline). See everything on{" "}
          <a href={profile.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          .
        </p>
      )}
      {state === "ok" && user && (
        <>
          <div className="metrics">
            <div>
              <span className="metric-label">Public repos</span>
              <strong>{user.public_repos}</strong>
            </div>
            <div>
              <span className="metric-label">Stars earned</span>
              <strong>{stars}</strong>
            </div>
            <div>
              <span className="metric-label">Followers</span>
              <strong>{user.followers}</strong>
            </div>
          </div>
          <div className="repo-list">
            {top.map((r) => (
              <a key={r.name} className="repo" href={r.html_url} target="_blank" rel="noopener noreferrer">
                <span className="proj-name">{r.name}</span>
                <span className="proj-short">{r.description ?? "No description"}</span>
                <span className="proj-tag">
                  {r.language ?? "—"} · ★ {r.stargazers_count}
                </span>
              </a>
            ))}
          </div>
        </>
      )}
      <p className="muted small">Live from the public GitHub API.</p>
      <a className="btn ghost" href={profile.github} target="_blank" rel="noopener noreferrer">
        View full profile
      </a>
    </div>
  );
}
