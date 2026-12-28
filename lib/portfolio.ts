export type Project = {
  number: string; name: string; type: string; description: string;
  stack: string; live?: string; source?: string; tone: string; mark: string;
};

export const devPulse: Project = {
  number: "01", name: "DevPulse", type: "Developer Operations & Monitoring Platform",
  tone: "project-plum", mark: "D",
  description: "Tracks uptime, API latency, deployments and errors in one real-time dashboard. Checks websites and APIs every 60 seconds.",
  stack: "TypeScript, Next.js, React, Node.js, Express.js, PostgreSQL, Redis, WebSockets, Docker, GitHub Actions"
};

export const projects: Project[] = [
  devPulse,
  {
    number: "02", name: "Taaja Bazar", type: "Fresh-produce marketplace",
    description: "A marketplace concept connecting customers with fresh produce through a focused, easy-to-use shopping experience.",
    stack: "Web application · Marketplace",
    live: "https://taaja-bazzar.vercel.app/",
    source: "https://github.com/Rijanaryal?tab=repositories",
    tone: "project-lilac", mark: "T"
  },
  {
    number: "03", name: "ASCOL CSIT Hub", type: "Student community platform",
    description: "A digital hub built for the ASCOL CSIT community, bringing student resources and useful information into one place.",
    stack: "Web application · Community",
    live: "https://ascol-csit-hub.vercel.app/",
    source: "https://github.com/Rijanaryal?tab=repositories",
    tone: "project-sky", mark: "A"
  },
  {
    number: "04", name: "SwaadCup", type: "Food & web experience",
    description: "A web project exploring a simple, engaging digital experience around food and discovery.",
    stack: "Web application",
    live: "https://swaadcup.netlify.app/",
    source: "https://github.com/Rijanaryal?tab=repositories",
    tone: "project-peach", mark: "S"
  },
  {
    number: "05", name: "Haat", type: "Digital marketplace",
    description: "A web project included in my selected work, built as part of my hands-on learning through practical products.",
    stack: "Web application",
    live: "https://haat.netlify.app/",
    source: "https://github.com/Rijanaryal?tab=repositories",
    tone: "project-mauve", mark: "H"
  },
  {
    number: "06", name: "NepalGPT", type: "Featured · Nepal-focused AI concept",
    description: "A Nepal-focused chat concept using Python and FastAPI, exploring how conversational interfaces can serve local context.",
    stack: "Python · FastAPI · AI concept",
    live: "https://nepalai.xyz.ci/",
    source: "https://github.com/Rijanaryal?tab=repositories",
    tone: "project-plum", mark: "N"
  },
  {
    number: "07", name: "Electro-Bazzar", type: "E-commerce project",
    description: "An e-commerce-style project built with PHP and MySQL, using HTML, CSS and XAMPP.",
    stack: "PHP · MySQL · HTML · CSS",
    source: "https://github.com/Rijanaryal?tab=repositories",
    tone: "project-peach", mark: "E"
  },
  {
    number: "08", name: "Resume Analyzer", type: "Career tool",
    description: "A web app for reviewing a résumé and finding ways to improve it.",
    stack: "Web app · Vercel",
    live: "https://resume-analyzer-kocy.vercel.app/",
    tone: "project-sky", mark: "R"
  },
];

export const skills = ["TypeScript", "Express.js", "PostgreSQL", "Redis", "WebSockets", "Docker", "GitHub Actions", "OpenAI API", "JavaScript", "C", "PHP", "Python", "React", "Next.js", "Node.js", "Tailwind CSS", "Three.js", "MySQL", "Git", "Figma"];
