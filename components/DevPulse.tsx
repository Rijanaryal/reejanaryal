import { Code2, Database, Container, Lock } from "lucide-react";
import type { Project } from "@/lib/portfolio";

export function PulsePreview() {
  return <div className="pulse-panel">
    <header>DEMO DATA <b>● API UP</b></header>
    <svg viewBox="0 0 200 40" preserveAspectRatio="none" aria-label="Simulated API response times">
      <path d="M0 30H200M0 15H200" stroke="currentColor" opacity=".15"/>
      <path pathLength="1" d="M0 28L12 24 22 26 31 18 40 25 52 23 65 30 75 27 85 29 96 5 106 19 116 23 126 20 137 26 150 24 160 28 170 15 180 21 190 27 200 23" fill="none" stroke="currentColor" strokeWidth="2"/>
    </svg>
    <footer>124 ms <span>CHECK / 60s</span></footer>
  </div>;
}

export function PulseStack() {
  return <span className="pulse-stack">
    <span><Code2/> TypeScript <Database/> PostgreSQL <Container/> Docker</span>
    <span><strong>View Details</strong><Lock/> Private Repository</span>
  </span>;
}

const achievements = [
  "Developed a full-stack monitoring platform that performs automated HTTPS availability checks at 60-second intervals and visualizes uptime and response-time metrics in real time.",
  "Engineered Redis-backed background processing and PostgreSQL storage for monitoring history, incident detection and automated recovery tracking.",
  "Implemented WebSocket-based dashboard updates, secure session authentication and role-based access control for team management.",
  "Integrated signed GitHub webhooks, Slack notifications and AI-assisted error analysis using the OpenAI API.",
  "Containerized application services using Docker Compose and configured automated testing through GitHub Actions."
];

export function PulseResume({ project }: { project: Project }) {
  return <details className="pulse-resume">
    <summary>Résumé / Featured project · DevPulse</summary>
    <h3>{project.name} | {project.type}</h3>
    <p>Tech Stack · {project.stack}</p>
    <ul>{achievements.map(line => <li key={line}>{line}</li>)}</ul>
    <a className="underlined-link" href="/resume.pdf" download>Download Resume</a>
  </details>;
}

export function PulseDetails({ project }: { project: Project }) {
  return <article className="pulse-details" tabIndex={0}>
    <b>Private Repository · Running locally · Deployment pending</b>
    <h4>Architecture</h4>
    <p>Redis queues HTTPS checks for background workers. PostgreSQL stores results and incident history. The Node.js and Express API serves a Next.js dashboard that receives updates over WebSockets.</p>
    <h4>From downtime to recovery</h4>
    <p>Teams can follow infrastructure health, receive Slack alerts and share public status pages. The dashboard brings signed GitHub deployment events together with application errors and AI-assisted explanations.</p>
    <h4>Engineering challenges</h4>
    <p>Slow endpoints can hold up dashboard requests. Moving probes into background jobs keeps that work separate. WebSockets deliver fresh results without repeated browser requests, while stored checks make recovery visible after a disconnect.</p>
    <p>Secure sessions and role-based permissions control team access. Docker Compose runs the services together and GitHub Actions runs automated tests.</p>
    <h4>Technology</h4>
    <p>{project.stack}, JavaScript, OpenAI API</p>
  </article>;
}
