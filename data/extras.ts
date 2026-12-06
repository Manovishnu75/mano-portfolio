import { certifications } from "@/data/portfolio";

export type Credential = { title: string; issuer: string; when: string; badge: string };

export const credentials: Credential[] = [
  {
    title: "Data Hack-2K25 — 1st Prize",
    issuer: "PG Dept. of Data Science, Bishop Heber College (Autonomous), Tiruchirappalli",
    when: "2K25",
    badge: "1ST PRIZE",
  },
  {
    title: "QRush, AION 2K26 — Overall Runner-Up",
    issuer: "Dept. of Artificial Intelligence, St. Joseph's College (Autonomous), Tiruchirappalli",
    when: "Feb 2026",
    badge: "RUNNER-UP",
  },
  ...certifications.map((c) => ({
    title: c.title,
    issuer: c.by,
    when: c.when,
    badge: "COMPLETED",
  })),
  {
    title: "Teachers' Express (Bhumi) — Volunteer",
    issuer: "Event coordination and activities",
    when: "22 Feb 2025",
    badge: "VOLUNTEER",
  },
];

export const timeline: { when: string; text: string }[] = [
  { when: "2022", text: "Started B.Sc. Computer Science, Bishop Heber College" },
  { when: "Oct 2022", text: "Service at BOOTFEST 2K22, a state-level technical symposium" },
  { when: "Feb 2025", text: "Volunteered at Teachers' Express (Bhumi)" },
  { when: "2025", text: "Completed B.Sc. Computer Science (CGPA 7.47)" },
  { when: "2K25", text: "Won 1st Prize at Data Hack-2K25" },
  { when: "2026", text: "Started M.Sc. Data Science, Bishop Heber College" },
  { when: "Feb 2026", text: "Overall Runner-Up, QRush at AION 2K26" },
  { when: "Mar 2026", text: "Completed Power BI and Tableau course" },
  { when: "Apr–May 2026", text: "Completed 30 Days MasterClass in Data Analytics" },
  { when: "Aug–Sep 2026", text: "Completed 30 Days MasterClass in Artificial Intelligence" },
];
