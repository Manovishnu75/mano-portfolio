import {
  profile,
  skills,
  projects,
  education,
  certifications,
  awards,
  hackathons,
} from "@/data/portfolio";
import { ACHIEVEMENTS } from "@/lib/achievements";

export type Line = {
  text: string;
  kind?: "out" | "dim" | "accent" | "error" | "title";
  href?: string;
};

export type Ctx = {
  openProject: (id: string) => void;
  clear: () => void;
  unlock: (id: string) => void;
  setTheme: (t: string) => void;
  matrix: () => void;
  unlocked: () => string[];
};

export type Command = {
  name: string;
  description: string;
  usage?: string;
  run: (args: string[], ctx: Ctx) => Line[];
};

export const THEMES = ["aurora", "amber", "mono"] as const;

const out = (text: string): Line => ({ text, kind: "out" });
const dim = (text: string): Line => ({ text, kind: "dim" });
const accent = (text: string): Line => ({ text, kind: "accent" });
const title = (text: string): Line => ({ text, kind: "title" });
const err = (text: string): Line => ({ text, kind: "error" });
const link = (text: string, href: string): Line => ({ text, kind: "accent", href });

export const commands: Command[] = [
  {
    name: "help",
    description: "List all commands",
    run: () => [
      title("Available commands"),
      ...commands
        .filter((c) => c.name !== "help")
        .map((c) => out(`  ${(c.usage ?? c.name).padEnd(18)} ${c.description}`)),
      dim("Tip: press Tab to autocomplete, Up/Down for history, Ctrl/Cmd+K for the palette."),
    ],
  },
  {
    name: "about",
    description: "Who I am",
    run: () => [title(`${profile.name} — ${profile.title}`), out(profile.summary)],
  },
  {
    name: "whoami",
    description: "Quick identity card",
    run: () => [
      title(profile.name),
      out(`Role      ${profile.title}`),
      out(`Studying  M.Sc. Data Science, Bishop Heber College (2026–2027)`),
      out(`Focus     Generative AI, machine learning, data analytics`),
      out(`Location  ${profile.location}`),
    ],
  },
  {
    name: "skills",
    description: "Skills by area",
    run: () => [
      title("Skills"),
      ...skills.flatMap((g) => [accent(g.group), out("  " + g.items.join(" · "))]),
    ],
  },
  {
    name: "projects",
    description: "List projects",
    run: (_a, ctx) => {
      ctx.unlock("explorer");
      return [
        title("Projects"),
        ...projects.flatMap((p, i) => [
          accent(`[${i + 1}] ${p.name}`),
          out(`    ${p.short}`),
          dim(`    stack: ${p.stack.join(", ")}`),
        ]),
        dim("Run `open 1` (or `open crop-yield`) to open a project window."),
      ];
    },
  },
  {
    name: "open",
    usage: "open <n|id>",
    description: "Open a project window",
    run: (args, ctx) => {
      const key = args[0];
      if (!key) return [err("Usage: open <number|id>. Try `projects` first.")];
      const byIndex = /^\d+$/.test(key) ? projects[Number(key) - 1] : undefined;
      const p = byIndex ?? projects.find((x) => x.id === key.toLowerCase());
      if (!p) return [err(`No project "${key}". Run \`projects\` to see the list.`)];
      ctx.unlock("explorer");
      ctx.openProject(p.id);
      return [dim(`Opening ${p.name}…`)];
    },
  },
  {
    name: "education",
    description: "Education",
    run: () => [
      title("Education"),
      ...education.flatMap((e) => [
        accent(`${e.degree}  (${e.period})`),
        out(`  ${e.school}`),
        dim(`  ${e.note}`),
      ]),
    ],
  },
  {
    name: "certs",
    description: "Certifications",
    run: () => [
      title("Certifications"),
      ...certifications.flatMap((c) => [
        accent(c.title),
        dim(`  ${c.by}${c.when ? " · " + c.when : ""}`),
      ]),
    ],
  },
  {
    name: "awards",
    description: "Hackathons and achievements",
    run: () => [
      title("Hackathons"),
      ...hackathons.flatMap((h) => [accent(h.title), dim("  " + h.detail)]),
      title("Achievements & awards"),
      ...awards.flatMap((a) => [accent(a.title), dim("  " + a.detail)]),
    ],
  },
  {
    name: "contact",
    description: "How to reach me",
    run: () => [
      title("Contact"),
      link(`Email     ${profile.email}`, `mailto:${profile.email}`),
      link(`GitHub    ${profile.github.replace("https://", "")}`, profile.github),
      link(`LinkedIn  ${profile.linkedin.replace("https://www.", "")}`, profile.linkedin),
    ],
  },
  {
    name: "resume",
    description: "Download my resume",
    run: () => [link("Download resume (PDF)", profile.resumeUrl)],
  },
  {
    name: "github",
    description: "Open my GitHub",
    run: () => [link(profile.github, profile.github)],
  },
  {
    name: "linkedin",
    description: "Open my LinkedIn",
    run: () => [link(profile.linkedin, profile.linkedin)],
  },
  {
    name: "theme",
    usage: "theme <name>",
    description: `Switch theme (${THEMES.join(", ")})`,
    run: (args, ctx) => {
      const t = args[0];
      if (!t) return [out(`Themes: ${THEMES.join(", ")}`), dim("Example: theme amber")];
      if (!(THEMES as readonly string[]).includes(t)) return [err(`Unknown theme "${t}".`)];
      ctx.setTheme(t);
      return [dim(`Theme set to ${t}.`)];
    },
  },
  {
    name: "neofetch",
    description: "System card",
    run: () => [
      accent("   __  __   ___   _  _  ___ "),
      accent("  |  \\/  | / _ \\ | \\| |/ _ \\"),
      accent("  | |\\/| || (_) || .` | (_) |"),
      accent("  |_|  |_| \\___/ |_|\\_|\\___/ "),
      out(`  ${profile.handle}@portfolio`),
      out("  OS        Next.js 15 / React 19"),
      out("  Shell     mano-sh 1.0"),
      out(`  Projects  ${projects.length}`),
      out(`  Certs     ${certifications.length}`),
      out("  Theme     " + THEMES.join(" / ")),
    ],
  },
  {
    name: "achievements",
    description: "Your explorer progress",
    run: (_a, ctx) => {
      const got = ctx.unlocked();
      return [
        title(`Achievements ${got.length}/${ACHIEVEMENTS.length}`),
        ...ACHIEVEMENTS.map((a) =>
          got.includes(a.id) ? accent(`  [x] ${a.title} — ${a.desc}`) : dim(`  [ ] ${a.title} — ${a.desc}`),
        ),
      ];
    },
  },
  {
    name: "matrix",
    description: "Wake up…",
    run: (_a, ctx) => {
      ctx.unlock("matrix");
      ctx.matrix();
      return [dim("Follow the white rabbit.")];
    },
  },
  {
    name: "hire",
    description: "Recruitment protocol (try `sudo hire-me`)",
    run: (_a, ctx) => {
      ctx.unlock("hired");
      return [
        accent("Access granted."),
        out("Great call. Let's talk:"),
        link(`  ${profile.email}`, `mailto:${profile.email}`),
        link("  LinkedIn", profile.linkedin),
      ];
    },
  },
  {
    name: "clear",
    description: "Clear the screen",
    run: (_a, ctx) => {
      ctx.clear();
      return [];
    },
  },
];

const aliases: Record<string, string> = {
  ls: "projects",
  cls: "clear",
  "?": "help",
  cv: "resume",
  email: "contact",
  "hire-me": "hire",
};

export function runCommand(raw: string, ctx: Ctx): Line[] {
  const tokens = raw.trim().split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return [];
  let name = tokens[0].toLowerCase();
  let args = tokens.slice(1);

  if (name === "sudo") {
    if (args[0] === "hire-me") {
      name = "hire";
      args = [];
    } else {
      return [err("mano is not in the sudoers file. This incident will be reported. (just kidding)")];
    }
  }

  name = aliases[name] ?? name;
  const cmd = commands.find((c) => c.name === name);
  if (!cmd) return [err(`command not found: ${tokens[0]}. Type \`help\`.`)];
  return cmd.run(args, ctx);
}

export function suggest(prefix: string): string[] {
  const p = prefix.toLowerCase();
  if (!p) return [];
  return commands.map((c) => c.name).filter((n) => n.startsWith(p));
}
