"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Menu, X, Code2, Moon, Sun,
  Layers3, Sparkles, FileText, ExternalLink, Globe, Mail, Phone,
  MessageCircle, Send, Minimize2
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ParticlePortrait from "./ParticlePortrait";
import SmoothScroll from "./SmoothScroll";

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
    number: "05", name: "NepalGPT", type: "Nepal-focused AI concept",
    description: "A Nepal-focused chat concept using Python and FastAPI, exploring how conversational interfaces can serve local context.",
    stack: "Python · FastAPI · AI concept",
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

function PortfolioAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Hi! I’m Rijan’s portfolio assistant. Ask who he is, what he has built, about his skills or studies, or how to contact him. I answer from his portfolio information."
    }
  ]);

  const send = async (value = input) => {
    const question = value.trim();
    if (!question || busy) return;
    const next = [...messages, { role: "user", content: question }];
    setMessages(next);
    setInput("");
    setBusy(true);
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.slice(-10) }),
      });
      const data = await response.json();
      setMessages((current) => [...current, {
        role: "assistant",
        content: data.reply || "I couldn’t prepare an answer just now. Please contact Rijan directly."
      }]);
    } catch {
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
          <div className="assistant-messages">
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
  const [darkMode, setDarkMode] = useState(false);
  const [cursorVisible, setCursorVisible] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [hoveredProject, setHoveredProject] = useState<Project | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    document.body.classList.toggle("theme-dark", darkMode);
    return () => document.body.classList.remove("theme-dark");
  }, [darkMode]);

  useEffect(() => {
    if (reduceMotion) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      // The name is the first screen: it rises away and dissolves as the visitor scrolls into the portrait.
      gsap.to(".intro-splash h1", {
        yPercent: -145, scale: 0.78, opacity: 0, letterSpacing: "-0.13em", filter: "blur(9px)", ease: "none",
        scrollTrigger: { trigger: ".intro-splash", start: "top top", end: "+=42%", scrub: 0.8, pin: true, pinSpacing: true }
      });
      gsap.to(".splash-overline, .splash-bottom", {
        y: -42, opacity: 0, ease: "none",
        scrollTrigger: { trigger: ".intro-splash", start: "top top", end: "+=24%", scrub: 0.65 }
      });
      gsap.fromTo(".hero", { opacity: 0.12, y: 125, scale: 0.985 }, {
        opacity: 1, y: 0, scale: 1, ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top 100%", end: "top 28%", scrub: 0.85 }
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
      const beamPath = document.querySelector<SVGPathElement>(".connector-beam");
      const beamHead = document.querySelector<SVGCircleElement>(".connector-head");
      if (beamPath) {
        const length = beamPath.getTotalLength();
        beamPath.style.strokeDasharray = `${length} ${length}`;
        beamPath.style.strokeDashoffset = `${length}`;
        const beamProgress = { value: 0 };
        gsap.to(beamProgress, {
          value: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".project-list",
            start: "top 82%",
            end: "bottom 92%",
            scrub: 0.75,
            onUpdate: (self) => {
              const point = beamPath.getPointAtLength(length * self.progress);
              if (beamHead) {
                beamHead.setAttribute("cx", String(point.x));
                beamHead.setAttribute("cy", String(point.y));
                beamHead.style.opacity = self.progress > 0.015 && self.progress < 0.995 ? "1" : "0";
              }
            }
          },
          onUpdate: () => {
            beamPath.style.strokeDashoffset = String(length * (1 - beamProgress.value));
          }
        });
      }
      gsap.utils.toArray<HTMLElement>(".project-row").forEach((el, i) => {
        gsap.fromTo(el, { x: i % 2 ? 95 : -95, y: 30, opacity: 0 }, {
          x: 0, y: 0, opacity: 1, duration: 1.05, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true }
        });
      });
      gsap.utils.toArray<HTMLElement>(".word-wall-line").forEach((el, i) => {
        gsap.to(el, {
          xPercent: i % 2 ? -8 : 8, ease: "none",
          scrollTrigger: { trigger: ".word-wall", start: "top bottom", end: "bottom top", scrub: 1.2 }
        });
      });
      gsap.utils.toArray<HTMLElement>(".zigzag-word").forEach((el, i) => {
        gsap.fromTo(el, { opacity: 0.45, y: 65 }, {
          opacity: 1, y: 0, ease: "none",
          scrollTrigger: { trigger: el, start: "top 92%", end: "top 62%", scrub: 0.35 }
        });
        gsap.to(el, {
          xPercent: i % 2 ? -22 : 22,
          yPercent: i % 2 ? -17 : 17,
          rotate: i % 2 ? -2.5 : 2.5,
          ease: "none",
          scrollTrigger: { trigger: ".zigzag-section", start: "top bottom", end: "bottom top", scrub: 0.45 }
        });
      });
      gsap.fromTo(".statement-section", { y: 115, rotateX: 7, transformOrigin: "50% 0%", clipPath: "inset(12% 0 0 0)", opacity: 0.55 }, {
        y: 0, rotateX: 0, clipPath: "inset(0% 0 0 0)", opacity: 1, ease: "none",
        scrollTrigger: { trigger: ".all-projects", start: "bottom bottom", end: "bottom 45%", scrub: 0.35 }
      });
      gsap.utils.toArray<HTMLElement>(".contact-section, .closing").forEach((el) => {
        gsap.fromTo(el, { y: 75, opacity: 0.65 }, {
          y: 0, opacity: 1, duration: 0.55, ease: "power4.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true }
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
    let x = -100, y = -100, targetX = -100, targetY = -100, frame = 0, visible = false;
    const zigzagSection = document.querySelector<HTMLElement>(".zigzag-section");
    const moveCursor = () => {
      x += (targetX - x) * 0.2;
      y += (targetY - y) * 0.2;
      if (cursorRef.current) {
        cursorRef.current.style.left = `${x}px`;
        cursorRef.current.style.top = `${y}px`;
      }
      if (Math.abs(targetX - x) + Math.abs(targetY - y) > 0.2) {
        frame = requestAnimationFrame(moveCursor);
      } else {
        frame = 0;
      }
    };
    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) {
        visible = true;
        x = targetX;
        y = targetY;
        if (cursorRef.current) {
          cursorRef.current.style.left = `${x}px`;
          cursorRef.current.style.top = `${y}px`;
        }
        setCursorVisible(true);
      }
      if (!frame) frame = requestAnimationFrame(moveCursor);

      if (zigzagSection) {
        const rect = zigzagSection.getBoundingClientRect();
        if (e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom) {
          zigzagSection.style.setProperty("--zigzag-light-x", `${e.clientX - rect.left}px`);
          zigzagSection.style.setProperty("--zigzag-light-y", `${e.clientY - rect.top}px`);
          zigzagSection.classList.add("zigzag-cursor-active");
        } else {
          zigzagSection.classList.remove("zigzag-cursor-active");
        }
      }
    };
    const onLeave = () => {
      visible = false;
      setCursorVisible(false);
      zigzagSection?.classList.remove("zigzag-cursor-active");
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
    };
    window.addEventListener("mousemove", onMove);
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = selectedProject || menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [selectedProject, menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <SmoothScroll />
      <div ref={cursorRef} className={`custom-cursor ${cursorVisible ? "cursor-visible" : ""}`}><span>↗</span></div>
      <header className="topbar">
        <a href="#top" className="wordmark" aria-label="Rijan Aryal home"><span className="brand-glyph" aria-hidden="true"><svg viewBox="0 0 48 48"><path d="M7 39V9h15c8 0 12 4 12 10 0 5-3 8-8 9l10 11H25L16 29v10H7Zm9-18h6c2 0 3-1 3-3s-1-3-3-3h-6v6Z" fill="currentColor"/><path d="M37 8v31" stroke="#d2a94e" strokeWidth="2"/></svg></span><span>RIJAN<br />ARYAL</span></a>
        <div className="topbar-center">SOFTWARE DEVELOPER<br />KATHMANDU, NEPAL</div>
        <div className="topbar-right">
          <a href="#contact" className="top-contact">LET’S TALK <ArrowUpRight size={14} /></a>
          <button className="menu-button theme-toggle" onClick={() => setDarkMode((mode) => !mode)} aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"} aria-pressed={darkMode} title={darkMode ? "Switch to light mode" : "Switch to dark mode"}>
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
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
          <div className="hero-portrait-stage"><ParticlePortrait /></div><div className="portrait-touch-cue"><span className="touch-orbit">✳</span><span>MOVE / TOUCH<br/>TO DISTORT</span></div>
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

        <section className="work-section" id="projects">
          <div className="work-head">
            <div className="section-kicker reveal-up"><span>02 / SELECTED WORK</span><span>IDEAS MADE TANGIBLE</span></div>
            <h2 className="display-title reveal-up">A few things<br/><em>I’ve built.</em></h2>
            <p className="work-intro reveal-up">Move across a project. Its live experience appears beside the story — no click needed.</p>
          </div>
          <div className="project-route-label"><span>FOLLOW THE LINE</span><span>01 — 06</span></div>
          <div className="project-list">
            <svg className="project-connector" viewBox="0 0 100 1000" preserveAspectRatio="none" aria-hidden="true">
              <path className="connector-base" d="M50 0 C50 52 17 62 17 125 C17 190 83 205 83 285 C83 365 17 375 17 455 C17 535 83 550 83 625 C83 705 17 720 17 795 C17 875 50 900 50 970 L50 1000"/>
              <path className="connector-beam" d="M50 0 C50 52 17 62 17 125 C17 190 83 205 83 285 C83 365 17 375 17 455 C17 535 83 550 83 625 C83 705 17 720 17 795 C17 875 50 900 50 970 L50 1000"/>
              <g className="connector-touchpoints"><circle cx="17" cy="125" r="7"/><circle cx="83" cy="285" r="7"/><circle cx="17" cy="455" r="7"/><circle cx="83" cy="625" r="7"/><circle cx="17" cy="795" r="7"/><circle cx="50" cy="970" r="7"/></g>
              <circle className="connector-head" cx="50" cy="0" r="5"/><circle className="connector-end" cx="50" cy="1000" r="5"/>
            </svg>
            {projects.map((project, i) => (
              <button
                className={`project-row project-row-${i + 1} ${hoveredProject?.number === project.number ? "project-row-active" : ""}`}
                onMouseEnter={() => setHoveredProject(project)}
                onMouseLeave={() => setHoveredProject(null)}
                onFocus={() => setHoveredProject(project)}
                onBlur={() => setHoveredProject(null)}
                onTouchStart={() => setHoveredProject(project)}
                onClick={() => setHoveredProject(project)}
                key={project.number}
                aria-label={`Preview ${project.name}`}
              >
                <span className="project-number">{project.number}</span>
                <div className={`project-art ${project.tone}`}><span>{project.mark}</span><i>0{ i + 1 }</i></div>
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
            <article className="approach-card reveal-up"><Code2/><span>01</span><h3>Curiosity</h3><p>Keep asking questions, exploring ideas and learning the tools behind better solutions.</p></article>
            <article className="approach-card reveal-up"><Layers3/><span>02</span><h3>Clarity</h3><p>Make complex ideas easier to understand through clean structure and purposeful decisions.</p></article>
            <article className="approach-card reveal-up"><Sparkles/><span>03</span><h3>Creation</h3><p>Turn what I learn into practical projects, thoughtful interfaces and useful products.</p></article>
          </div>
        </section>

        <section className="zigzag-section">
          <div className="section-kicker"><span>04 / THE MINDSET</span><span>ALWAYS IN PROGRESS</span></div>
          <div className="zigzag-word zigzag-one">CREATIVE</div>
          <div className="zigzag-word zigzag-two">CURIOSITY</div>
          <div className="zigzag-word zigzag-three">CLARITY</div>
          <div className="zigzag-word zigzag-four">CREATE.</div>
        </section>

        <section className="contact-section" id="contact">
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
          <div className="closing-bottom"><span>SOFTWARE DEVELOPER · CSIT STUDENT</span><a href="#top">BACK TO TOP ↑</a><span>MADE WITH INTENTION</span></div>
        </footer>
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
