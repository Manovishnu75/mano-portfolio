export type AchievementDef = { id: string; title: string; desc: string };

export const ACHIEVEMENTS: AchievementDef[] = [
  { id: "first-command", title: "First Boot", desc: "Ran your first command" },
  { id: "explorer", title: "Project Explorer", desc: "Looked at the projects" },
  { id: "palette-pro", title: "Palette Pro", desc: "Opened the command palette (Ctrl/Cmd + K)" },
  { id: "matrix", title: "Red Pill", desc: "Entered the matrix" },
  { id: "hired", title: "Hired", desc: "Ran sudo hire-me" },
];
