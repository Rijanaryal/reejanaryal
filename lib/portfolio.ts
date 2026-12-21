export type Project = {
  number: string; name: string; type: string; description: string;
  stack: string; live?: string; source?: string; tone: string; mark: string;
};

export const projects: Project[] = [
  {
    number: "01", name: "Taaja Bazar", type: "Fresh-produce marketplace",
    description: "A marketplace concept connecting customers with fresh produce through a focused, easy-to-use shopping experience.",
    stack: "Web application · Marketplace",
    live: "https://taaja-bazzar.vercel.app/",
    source: "https://github.com/Rijanaryal?tab=repositories",
    tone: "project-lilac", mark: "T"
  },
  {
    number: "02", name: "ASCOL CSIT Hub", type: "Student community platform",
    description: "A digital hub built for the ASCOL CSIT community, bringing student resources and useful information into one place.",
    stack: "Web application · Community",
    live: "https://ascol-csit-hub.vercel.app/",
    source: "https://github.com/Rijanaryal?tab=repositories",
    tone: "project-sky", mark: "A"
  },
  {
    number: "03", name: "SwaadCup", type: "Food & web experience",
    description: "A web project exploring a simple, engaging digital experience around food and discovery.",
    stack: "Web application",
    live: "https://swaadcup.netlify.app/",
    source: "https://github.com/Rijanaryal?tab=repositories",
    tone: "project-peach", mark: "S"
  },
  {
    number: "04", name: "Haat", type: "Digital marketplace",
    description: "A web project included in my selected work, built as part of my hands-on learning through practical products.",
    stack: "Web application",
    live: "https://haat.netlify.app/",
    source: "https://github.com/Rijanaryal?tab=repositories",
    tone: "project-mauve", mark: "H"
  },
  {
    number: "05", name: "NepalGPT", type: "Featured · Nepal-focused AI concept",
    description: "A Nepal-focused chat concept using Python and FastAPI, exploring how conversational interfaces can serve local context.",
    stack: "Python · FastAPI · AI concept",
    live: "https://nepalai.xyz.ci/",
    source: "https://github.com/Rijanaryal?tab=repositories",
    tone: "project-plum", mark: "N"
  },
  {
    number: "06", name: "Electro-Bazzar", type: "E-commerce project",
    description: "An e-commerce-style project built with PHP and MySQL, using HTML, CSS and XAMPP.",
    stack: "PHP · MySQL · HTML · CSS",
    source: "https://github.com/Rijanaryal?tab=repositories",
    tone: "project-peach", mark: "E"
  },
];

export const skills = ["JavaScript", "C", "PHP", "Python", "React", "Next.js", "Node.js", "Tailwind CSS", "Three.js", "MySQL", "Git", "Figma"];
