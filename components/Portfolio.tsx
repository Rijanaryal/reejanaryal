"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Menu, X, Code2,
  Layers3, Sparkles, FileText, ExternalLink, Globe, Mail, Phone,
  MessageCircle, Send, Minimize2, Search, Sun, Moon
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ParticlePortrait from "./ParticlePortrait";
import SmoothScroll from "./SmoothScroll";
import LightBeam from "./LightBeam";

type Project = {
  number: string; name: string; type: string; description: string;
  stack: string; live?: string; source?: string; tone: string; mark: string;
};

const projects: Project[] = [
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
    number: "05 ( Best Project )", name: "NepalGPT", type: "Nepal-focused AI concept",
    description: "A Nepal-focused chat concept using Python and FastAPI, exploring how conversational interfaces can serve local context.",
    stack: "Python · FastAPI · AI concept",
    live: "https://nepalai.xyz.ci//",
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

const skills = ["JavaScript", "C", "PHP", "Python", "React", "Next.js", "Node.js", "Tailwind CSS", "Three.js", "MySQL", "Git", "Figma"];

type ChatMessage = { role: "user" | "assistant"; content: string };

function PortfolioAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content: "Hi! I’m Rijan’s portfolio assistant. Ask who he is, what he has built, about his skills or studies, or how to contact him. I answer from his portfolio information."
    }
  ]);
  const messageListRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const messageList = messageListRef.current;
    if (messageList) messageList.scrollTop = messageList.scrollHeight;
  }, [messages, busy]);

  const send = async (value = input) => {
    const question = value.trim();
    if (!question || busy) return;
    const next: ChatMessage[] = [...messages, { role: "user", content: question }];
    setMessages(next);
    setInput("");
    setBusy(true);
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.slice(-10) }),
      });
      if (!response.ok) throw new Error(`Chat request failed with status ${response.status}`);
      const data = await response.json();
      if (typeof data.reply !== "string" || !data.reply.trim()) {
        throw new Error("Chat response did not contain a reply");
      }
      setMessages((current) => [...current, {
        role: "assistant",
        content: data.reply
      }]);
    } catch (error) {
      console.error("Portfolio chat request failed:", error);
      setMessages((current) => [...current, {
        role: "assistant",
        content: "I’m having trouble connecting. You can reach Rijan at aryalreejan87@gmail.com."
      }]);
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <button className="assistant-launcher" onClick={() => setOpen(!open)} aria-label="Open Rijan portfolio assistant">
        {open ? <X /> : <MessageCircle />}
        <span className="assistant-pulse" />
      </button>
      {open && (
        <motion.aside className="assistant-panel"
          initial={{ opacity: 0, y: 24, scale: .96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: .96 }}
          transition={{ duration: .35, ease: [.215, .61, .355, 1] }}>
          <div className="assistant-head">
            <div className="assistant-avatar">R</div>
            <div><b>Rijan’s assistant</b><span><i /> PORTFOLIO GUIDE</span></div>
            <button onClick={() => setOpen(false)} aria-label="Minimize assistant"><Minimize2 size={17}/></button>
          </div>
          <div className="assistant-messages" ref={messageListRef} aria-live="polite">
            {messages.map((message, index) => (
              <div className={`assistant-message ${message.role}`} key={index}>{message.content}</div>
            ))}
            {busy && <div className="assistant-message assistant"><span className="typing-dots">Thinking ···</span></div>}
          </div>
          <div className="assistant-prompts">
            {["Who is Rijan?", "What has he built?", "How can I contact him?"].map((prompt) =>
              <button key={prompt} onClick={() => send(prompt)}>{prompt}</button>
            )}
          </div>
          <form className="assistant-input" onSubmit={(event) => { event.preventDefault(); send(); }}>
            <input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask me about Rijan..." />
            <button type="submit" disabled={busy || !input.trim()} aria-label="Send message"><Send size={17}/></button>
          </form>
          <p className="assistant-footnote">Answers are grounded in Rijan’s portfolio and resume.</p>
        </motion.aside>
      )}
    </>
  );
}

function ProjectPreview({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <div className="project-modal-backdrop" onMouseDown={onClose}>
      <motion.section className="project-modal" onMouseDown={(e) => e.stopPropagation()}
        initial={{ opacity: 0, y: 35, scale: .97 }} animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 35, scale: .97 }} transition={{ duration: .4 }}>
        <div className="project-modal-head">
          <div><span>PROJECT / {project.number}</span><h3>{project.name}</h3></div>
          <button onClick={onClose} aria-label="Close project preview"><X /></button>
        </div>
        <div className="project-modal-screen">
          {project.live ? (
            <iframe src={project.live} title={`${project.name} live preview`} loading="lazy"
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups" />
          ) : (
            <div className="source-only-preview"><span>{project.mark}</span><p>LIVE PREVIEW NOT AVAILABLE</p><small>Explore the source code to learn more about this project.</small></div>
          )}
        </div>
        <div className="project-modal-bottom">
          <p>{project.description}</p>
          <div>
            {project.live && <a href={project.live} target="_blank" rel="noreferrer">OPEN LIVE <ExternalLink size={14}/></a>}
            {project.source && <a href={project.source} target="_blank" rel="noreferrer">SOURCE CODE <Github size={14}/></a>}
          </div>
        </div>
      </motion.section>
    </div>
  );
}

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cursor, setCursor] = useState({ x: -100, y: -100, visible: false });
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [hoveredProject, setHoveredProject] = useState<Project | null>(null);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [imageSearchOpen, setImageSearchOpen] = useState(false);
  const [imageSearch, setImageSearch] = useState("");
  const imageSearchInput = useRef<HTMLInputElement>(null);
  const beamWorldRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("rijan-portfolio-theme");
    const nextTheme = savedTheme === "dark" ? "dark" : "light";
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
  }, []);

  useEffect(() => {
    if (imageSearchOpen) imageSearchInput.current?.focus();
  }, [imageSearchOpen]);

  useEffect(() => {
    if (reduceMotion) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      // The name is the first screen: it rises away and dissolves as the visitor scrolls into the portrait.
      gsap.to(".intro-splash h1", {
        yPercent: -155, scale: 0.82, opacity: 0, filter: "blur(12px)", letterSpacing: "-0.12em", ease: "none",
        scrollTrigger: { trigger: ".intro-splash", start: "top top", end: "+=55%", scrub: 1.2 }
      });
      gsap.to(".splash-overline, .splash-bottom", {
        y: -55, opacity: 0, filter: "blur(5px)", ease: "none",
        scrollTrigger: { trigger: ".intro-splash", start: "top top", end: "+=42%", scrub: 1.1 }
      });
      gsap.fromTo(".hero", { opacity: 0.25, y: 65, scale: 0.98 }, {
        opacity: 1, y: 0, scale: 1, ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top 100%", end: "top 35%", scrub: 1.25 }
      });
      gsap.from(".hero-kicker, .hero-meta", { y: 18, opacity: 0, duration: 1, stagger: .12, ease: "power3.out", delay: .2 });
      gsap.from(".hero-name-line", { yPercent: 120, duration: 1.25, stagger: .13, ease: "power4.out", delay: .1 });
      gsap.to(".hero-heading", {
        yPercent: -22, opacity: .12, ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 }
      });
      gsap.to(".hero-portrait-stage", {
        yPercent: 19, scale: 1.02, ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1.2 }
      });
      gsap.utils.toArray<HTMLElement>(".reveal-up").forEach((el) => {
        gsap.fromTo(el, { y: 65, opacity: 0 }, {
          y: 0, opacity: 1, duration: 1, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 87%", once: true }
        });
      });
      gsap.utils.toArray<HTMLElement>(".project-row").forEach((el) => {
        gsap.fromTo(el, { y: 90, opacity: 0 }, {
          y: 0, opacity: 1, duration: 1.05, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true }
        });
      });
      gsap.utils.toArray<HTMLElement>(".approach-card").forEach((el, i) => {
        gsap.fromTo(el, { y: 80 + i * 24, opacity: 0 }, {
          y: 0, opacity: 1, duration: 1, ease: "power3.out",
          scrollTrigger: { trigger: ".approach-cards", start: "top 82%", once: true }
        });
      });
      gsap.fromTo(".contact-main", { y: 70, opacity: 0.2 }, {
        y: 0, opacity: 1, ease: "none",
        scrollTrigger: { trigger: ".contact-section", start: "top 85%", end: "top 30%", scrub: 1 }
      });
      gsap.utils.toArray<HTMLElement>(".word-wall-line").forEach((el, i) => {
        gsap.to(el, {
          xPercent: i % 2 ? -8 : 8, ease: "none",
          scrollTrigger: { trigger: ".word-wall", start: "top bottom", end: "bottom top", scrub: 1.2 }
        });
      });
      gsap.utils.toArray<HTMLElement>(".zigzag-word").forEach((el, i) => {
        gsap.fromTo(el, { opacity: 0.45, y: i % 2 ? 55 : -55 }, {
          opacity: 1, y: 0, ease: "none",
          scrollTrigger: { trigger: el, start: "top 100%", end: "center 45%", scrub: 1.1 }
        });
        gsap.to(el, {
          xPercent: 12,
          yPercent: i % 2 ? -11 : 11,
          ease: "none",
          scrollTrigger: { trigger: ".zigzag-section", start: "top bottom", end: "bottom top", scrub: 0.55 }
        });
      });
      gsap.to(".closing-name", {
        yPercent: -12, ease: "none",
        scrollTrigger: { trigger: ".closing", start: "top bottom", end: "bottom bottom", scrub: 1 }
      });
    });
    return () => ctx.revert();
  }, [reduceMotion]);

  useEffect(() => {
    const onMove = (e: MouseEvent) => setCursor({ x: e.clientX, y: e.clientY, visible: true });
    const onLeave = () => setCursor((c) => ({ ...c, visible: false }));
    window.addEventListener("mousemove", onMove);
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = selectedProject || menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [selectedProject, menuOpen]);

  const closeMenu = () => setMenuOpen(false);
  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem("rijan-portfolio-theme", nextTheme);
  };
  const submitImageSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const query = imageSearch.trim();
    if (!query) {
      imageSearchInput.current?.focus();
      return;
    }
    window.open(`https://www.google.com/search?tbm=isch&q=${encodeURIComponent(query)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <SmoothScroll />
      <div className={`custom-cursor ${cursor.visible ? "cursor-visible" : ""}`} style={{ left: cursor.x, top: cursor.y }}><span>↗</span></div>
      <header className="topbar">
        <a href="#top" className="wordmark">RIJAN<br />ARYAL</a>
        <div className="topbar-center">SOFTWARE DEVELOPER<br />KATHMANDU, NEPAL</div>
        <div className="topbar-right">
          <a href="#contact" className="top-contact">LET’S TALK <ArrowUpRight size={14} /></a>
          <button className="topbar-icon-button" onClick={() => setImageSearchOpen(!imageSearchOpen)} aria-label="Search images" aria-expanded={imageSearchOpen}><Search size={18}/></button>
          {imageSearchOpen && (
            <form className="image-search-form" onSubmit={submitImageSearch} role="search">
              <input ref={imageSearchInput} value={imageSearch} onChange={(event) => setImageSearch(event.target.value)} placeholder="Search images" aria-label="Search Google Images" />
              <button type="submit" aria-label="Submit image search"><ArrowUpRight size={16}/></button>
            </form>
          )}
          <button className="topbar-icon-button theme-toggle" onClick={toggleTheme} aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`} title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}>
            {theme === "light" ? <Moon size={18}/> : <Sun size={18}/>}
          </button>
          <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X size={20}/> : <Menu size={20}/>}</button>
        </div>
      </header>

      <div className={`menu-screen ${menuOpen ? "menu-screen-open" : ""}`}>
        <div className="menu-screen-inner">
          {[
            ["Home", "#top"], ["About", "#about"], ["Projects", "#projects"],
            ["Resume", "/resume.pdf"], ["Contact", "#contact"]
          ].map(([item, href], i) => (
            <a key={item} href={href} onClick={closeMenu} {...(item === "Resume" ? { target: "_blank", rel: "noreferrer" } : {})}>
              <span>0{i + 1}</span>{item}<ArrowUpRight />
            </a>
          ))}
        </div>
        <p>RIJAN ARYAL · DIGITAL PORTFOLIO</p>
      </div>

      <main id="top">
        <section className="intro-splash">
          <div className="splash-noise"/>
          <span className="splash-overline">A DIGITAL SPACE BY</span>
          <h1><span>RIJAN</span><span>ARYAL<span className="splash-period">.</span></span></h1>
          <div className="splash-bottom"><span>DEVELOPER · BUILDER · CSIT STUDENT</span><span>SCROLL TO ENTER ↓</span></div>
        </section>

        <section className="hero">
          <div className="hero-grain" />
          <div className="hero-kicker">INDEPENDENT DEVELOPER / CREATIVE THINKER</div>
          <div className="hero-heading"><h2><span className="hero-name-line">DIGITAL</span><span className="hero-name-line hero-name-outline">CRAFT.</span></h2></div>
          <div className="hero-portrait-stage"><ParticlePortrait /></div>
          <div className="hero-bottom">
            <p className="hero-meta">I TURN COMPLEX PROBLEMS<br/>INTO USEFUL DIGITAL PRODUCTS.</p>
            <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={16}/></a>
            <p className="hero-meta hero-meta-right">AVAILABLE FOR<br/>GOOD IDEAS & COLLABORATION</p>
          </div>
          <div className="hero-index">01 — 06</div>
        </section>

        <section className="intro-section" id="about">
          <div className="section-kicker reveal-up"><span>01 / ABOUT</span><span>THE PERSON BEHIND THE CODE</span></div>
          <div className="intro-grid">
            <h2 className="display-title reveal-up">Building<br/><em>with purpose.</em></h2>
            <div className="intro-copy reveal-up">
              <p className="intro-lead">Namaste, I’m Rijan.</p>
              <p>I’m a BSc CSIT student at Amrit Science Campus (ASCOL), Tribhuvan University, based in Kathmandu, Nepal. I enjoy building practical projects, learning new technologies, and creating usable digital products.</p>
              <p>My approach is simple: understand the problem, keep the architecture thoughtful, and build something people can rely on.</p>
              <a className="underlined-link" href="https://github.com/Rijanaryal" target="_blank" rel="noreferrer">EXPLORE MY GITHUB <ArrowUpRight size={15}/></a>
            </div>
          </div>
          <div className="skill-strip">
            <span>MY TOOLKIT</span><div>{skills.map((skill) => <b key={skill}>{skill}</b>)}</div>
          </div>
        </section>

        <div className="beam-world" ref={beamWorldRef}>
          <LightBeam rootRef={beamWorldRef} />
          <section className="work-section" id="projects">
            <div className="work-head">
              <div className="section-kicker reveal-up"><span>02 / SELECTED WORK</span><span>IDEAS MADE TANGIBLE</span></div>
              <h2 className="display-title reveal-up">A few things<br/><em>I’ve built.</em></h2>
              <p className="work-intro reveal-up">A gold filament threads the center of every project, then curves all the way to the floor.</p>
            </div>
            <div className="project-route-label"><span>THE FILAMENT</span><span>01 — 06</span></div>
            <div className="filament-origin" data-beam-node="" aria-hidden="true" />
            <div className="project-list">
              {projects.map((project, i) => (
                <button
                  className={`project-row project-row-${i + 1} ${hoveredProject?.number === project.number ? "project-row-active" : ""}`}
                  onMouseEnter={() => setHoveredProject(project)}
                  onMouseLeave={() => setHoveredProject(null)}
                  onFocus={() => setHoveredProject(project)}
                  onBlur={() => setHoveredProject(null)}
                  onClick={() => { if (window.matchMedia("(hover: none)").matches) setSelectedProject(project); else if (project.live) window.open(project.live, "_blank", "noopener,noreferrer"); }}
                  key={project.number}
                  aria-label={`Preview ${project.name}`}
                >
                  <span className="project-number">{project.number}</span>
                  <div className={`project-art ${project.tone}`}><span>{project.mark}</span><i>0{ i + 1 }</i></div>
                  <span className="beam-node" data-beam-node="" aria-hidden="true" />
                  <div className="project-info">
                    <span className="project-type">{project.type}</span>
                    <h3>{project.name}</h3>
                    <p>{project.description}</p>
                    <span className="project-stack">{project.stack}</span>
                  </div>
                  <span className="project-arrow"><ArrowUpRight/></span>
                </button>
              ))}
            </div>
            <a className="all-projects" href="https://github.com/Rijanaryal?tab=repositories" target="_blank" rel="noreferrer">EXPLORE ALL REPOSITORIES <ArrowUpRight size={16}/></a>
          </section>

          <section className="statement-section">
            <div className="statement-bg-word">THINK</div>
            <div className="statement-content reveal-up">
              <span className="section-kicker">03 / MY APPROACH</span>
              <h2 className="display-title">Good code is<br/><em>only the start.</em></h2>
              <p>Strong software is more than a working feature. It’s clear thinking, a maintainable foundation, and a considered experience from the first click to the last.</p>
            </div>
            <div className="approach-cards">
              <article className="approach-card"><Code2/><span>01</span><h3>Curiosity</h3><p>Keep asking questions, exploring ideas and learning the tools behind better solutions.</p><i data-beam-node="" /></article>
              <article className="approach-card"><Layers3/><span>02</span><h3>Clarity</h3><p>Make complex ideas easier to understand through clean structure and purposeful decisions.</p><i data-beam-node="" /></article>
              <article className="approach-card"><Sparkles/><span>03</span><h3>Creation</h3><p>Turn what I learn into practical projects, thoughtful interfaces and useful products.</p><i data-beam-node="" /></article>
            </div>
          </section>

        <section className="zigzag-section">
          <div className="section-kicker"><span>04 / THE MINDSET</span><span>ALWAYS IN PROGRESS</span></div>
          <span className="trail-node trail-a" data-beam-node="" aria-hidden="true" />
          <div className="zigzag-word zigzag-one"><span>CREATIVE</span></div>
          <span className="trail-node trail-b" data-beam-node="" aria-hidden="true" />
          <div className="zigzag-word zigzag-two"><span>CURIOSITY</span></div>
          <span className="trail-node trail-c" data-beam-node="" aria-hidden="true" />
          <div className="zigzag-word zigzag-three"><span>CLARITY</span></div>
          <div className="zigzag-word zigzag-four"><span>CREATE.</span></div>
        </section>

        <section className="contact-section" id="contact">
          <span className="trail-node trail-contact" data-beam-node="" aria-hidden="true" />
          <div className="contact-top section-kicker"><span>05 / GET IN TOUCH</span><span>HAVE A GOOD ONE IN MIND?</span></div>
          <div className="contact-main">
            <p className="contact-small">LET’S MAKE SOMETHING MEANINGFUL.</p>
            <h2 className="display-title">Have a good<br/><em>idea?</em></h2>
            <a className="contact-cta" href="mailto:aryalreejan87@gmail.com">START A CONVERSATION <ArrowUpRight/></a>
          </div>
          <div className="contact-links">
            <a href="tel:+9779764514855"><Phone/> CALL <ArrowUpRight/></a>
            <a href="mailto:aryalreejan87@gmail.com"><Mail/> EMAIL <ArrowUpRight/></a>
            <a className="github-contact" href="https://github.com/Rijanaryal" target="_blank" rel="noreferrer"><Github size={27} strokeWidth={1.5}/> GITHUB <ArrowUpRight/></a>
            <a href="https://www.linkedin.com/in/rijan-aryal-1162163a8" target="_blank" rel="noreferrer"><Linkedin/> LINKEDIN <ArrowUpRight/></a>
            <span>KATHMANDU, NEPAL</span>
          </div>
        </section>

        <footer className="closing">
          <div className="closing-top"><span>THANK YOU FOR SCROLLING.</span><span>RIJAN ARYAL · 2026</span></div>
          <div className="closing-name" aria-label="Rijan Aryal"><span>RIJAN</span><i>ARYAL</i></div>
          <span className="trail-node trail-floor" data-beam-node="" aria-hidden="true" />
          <div className="closing-bottom"><span>SOFTWARE DEVELOPER · CSIT STUDENT</span><a href="#top">BACK TO TOP ↑</a><span>MADE WITH INTENTION</span></div>
        </footer>
        </div>
      </main>

      {hoveredProject && hoveredProject.live && !selectedProject && (
        <motion.aside className="project-hover-preview" key={hoveredProject.number}
          initial={{ opacity: 0, x: 35, scale: .96 }} animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: 25, scale: .97 }} transition={{ duration: .42, ease: [.215, .61, .355, 1] }}>
          <div className="project-hover-top"><span>LIVE EXPERIENCE / {hoveredProject.number}</span><b>{hoveredProject.name}</b></div>
          <iframe src={hoveredProject.live} title={`${hoveredProject.name} live preview`} loading="lazy" />
          <a href={hoveredProject.live} target="_blank" rel="noreferrer">OPEN LIVE PROJECT <ExternalLink size={13}/></a>
        </motion.aside>
      )}
      {selectedProject && <ProjectPreview project={selectedProject} onClose={() => setSelectedProject(null)}/>}
      <PortfolioAssistant />
    </>
  );
}
