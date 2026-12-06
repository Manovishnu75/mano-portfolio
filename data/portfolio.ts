// Single source of truth. The terminal commands AND the GUI both read this file.
// Edit here and everything updates.

export const profile = {
  handle: "mano",
  name: "Mano Vishnu A V",
  title: "GenAI Developer",
  location: "Tamil Nadu, India",
  email: "manovishnuav@gmail.com",
  github: "https://github.com/Manovishnu75",
  linkedin: "https://www.linkedin.com/in/manovishnuav",
  // Put a copy of your resume at public/Mano_Resume.pdf (use a version without your phone number).
  resumeUrl: "/Mano_Resume.pdf",
  summary:
    "GenAI Developer and AI tools enthusiast pursuing an M.Sc. in Data Science, with a B.Sc. in Computer Science. I work on data analytics, machine learning, Power BI and Tableau dashboards, and apply generative AI tools to real problems. I like turning data into practical solutions through projects and hackathons.",
};

export type SkillGroup = { group: string; items: string[] };

export const skills: SkillGroup[] = [
  {
    group: "Data Science & Analytics",
    items: [
      "Data Cleaning",
      "EDA",
      "Data Visualization",
      "Statistical Analysis",
      "Machine Learning (Random Forest, XGBoost, MLP)",
      "Excel",
    ],
  },
  { group: "Business Intelligence", items: ["Power BI", "Tableau", "Dashboarding", "Reporting"] },
  {
    group: "Generative AI & AI Tools",
    items: ["Prompt Engineering", "Generative AI Tools", "AI Automation"],
  },
  { group: "Databases & Web", items: ["MongoDB", "Flask", "React.js"] },
  { group: "Languages", items: ["Python", "JavaScript", "HTML5"] },
  { group: "Professional", items: ["Problem Solving", "Decision Making"] },
];

export type Project = {
  id: string;
  name: string;
  short: string;
  description: string;
  stack: string[];
  highlights: string[];
  // Add real repo / demo links here when you have them. The GitHub profile is used as a fallback.
  repo?: string;
  demo?: string;
  tag: string;
};

export const projects: Project[] = [
  {
    id: "crop-yield",
    name: "Crop Yield Forecasting",
    short: "ML system that recommends crops and forecasts yield, with SMS advisories for farmers.",
    description:
      "Crop Yield Forecasting with Advanced Learning Algorithms. An ML system that recommends suitable crops and forecasts yield from soil, weather and historical data, with a web interface and SMS crop advisories for farmers.",
    stack: ["Python", "Flask", "React.js", "Random Forest", "XGBoost", "MLP", "Weather API"],
    highlights: [
      "Crop recommendation and yield forecasting from soil, weather and historical data",
      "Compares Random Forest, XGBoost and MLP models",
      "Web interface plus SMS crop advisories for farmers",
    ],
    tag: "ML · Full-stack",
  },
  {
    id: "cinematch",
    name: "CineMatch",
    short: "Movie recommendation web app with personalized match percentages.",
    description:
      "A recommendation app that generates personalized movie suggestions with match percentages from user ratings and preferences.",
    stack: ["Python", "Flask", "JavaScript", "Collaborative Filtering"],
    highlights: [
      "Personalized suggestions from user ratings and preferences",
      "Shows a match percentage for each recommended movie",
    ],
    tag: "Recommender · Web app",
  },
];

export const education = [
  {
    degree: "M.Sc. Data Science",
    school: "Bishop Heber College (Autonomous), Tiruchirappalli",
    period: "2026 – 2027",
    note: "In progress",
  },
  {
    degree: "B.Sc. Computer Science",
    school: "Bishop Heber College (Autonomous), Tiruchirappalli",
    period: "2022 – 2025",
    note: "CGPA 7.47",
  },
];

export const hackathons = [
  {
    title: "Data Hack-2K25 — 1st Prize",
    detail: "Hackathon organized by the PG Department of Data Science, Bishop Heber College (Autonomous), Tiruchirappalli",
  },
];

export const certifications = [
  { title: "30 Days MasterClass in Artificial Intelligence", by: "NoviTech R&D Pvt. Ltd.", when: "Aug 03 – Sep 07, 2026" },
  { title: "30 Days MasterClass in Data Analytics", by: "NoviTech R&D Pvt. Ltd.", when: "Apr 16 – May 23, 2026" },
  { title: "Power BI and Tableau (5-Day Value Added Course)", by: "PG Dept. of Data Science, Bishop Heber College", when: "Mar 2026" },
  { title: "MongoDB Aggregation Pipeline: Advanced Data Analysis and Manipulation", by: "LinkedIn Learning", when: "" },
];

export const awards = [
  {
    title: "Overall Runner-Up, QRush — AION 2K26",
    detail: "State-level technical symposium by the Department of Artificial Intelligence, St. Joseph's College (Autonomous), Tiruchirappalli (Feb 2026)",
  },
  {
    title: "Volunteer, Teachers' Express (Bhumi)",
    detail: "Supported event coordination and activities, 22 Feb 2025",
  },
  {
    title: "Service at BOOTFEST 2K22",
    detail: "State-level technical symposium by the PG Department of Computer Science, Bishop Heber College (Oct 2022)",
  },
];
