"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Menu, X, Code2,
  Layers3, Sparkles, ExternalLink, Mail, Phone,
  Search, Sun, Moon
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ParticlePortrait from "./ParticlePortrait";
import SmoothScroll from "./SmoothScroll";
import { PulsePreview, PulseDetails, PulseResume, PulseStack } from "./DevPulse";
import LightBeam from "./LightBeam";
import MoonCity, { DescendingRider } from "./MoonCity";
import CityFooter from "./CityFooter";
import Wordmark from "./Wordmark";
import Contributions from "./Contributions";
import CodeStudio from "./CodeStudio";
import PortfolioAssistant from "./PortfolioAssistant";
import ZipReveal from "./ZipReveal";
import Valley from "./Valley";
import LandingName from "./LandingName";
import { devPulse, projects, skills, type Project } from "@/lib/portfolio";

function SkyLetters({ text, start }: { text: string; start: number }) {
  return <span aria-label={text}>{Array.from(text, (letter, i) => (
    <span key={i} aria-hidden="true" className={letter === "." ? "sky-letter splash-period" : "sky-letter"}
      style={{animationDelay: (start + i * (start ? 55 : 26)) + "ms"}}>
      <span className={letter === "L" && start > 0 ? "capital-l" : undefined}>{letter === " " ? "\u00a0" : letter}</span>
      {start > 0 && letter !== "." && <i className="impact" />}
    </span>
  ))}</span>;
}

function ChapterCurve({ id }: { id: string }) {
  return (
    <svg className="chapter-curve" viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0.85" y2="1">
          <stop stopColor="var(--wash-start)" />
          <stop offset="1" stopColor="var(--wash-end)" />
        </linearGradient>
      </defs>
      <path fill={`url(#${id})`} stroke="var(--wash-edge)" vectorEffect="non-scaling-stroke"
        d="M 240 -2 C 397 42 380 154 496 307 S 567 485 644 506 C 691 519 678 580 746 562 S 822 579 872 562 S 966 579 1004 559 V -4 Z" />
    </svg>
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
        <div className="project-modal-screen" data-lenis-prevent="">
          {project === devPulse ? <PulseDetails project={project} /> : project.live ? (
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
            {project.source && <a href={project.source} target="_blank" rel="noreferrer">GITHUB REPOSITORIES <Github size={14}/></a>}
          </div>
        </div>
      </motion.section>
    </div>
  );
}

export default function Portfolio({ aiEnabled }: { aiEnabled: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false);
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
      gsap.to(".topbar", {
        scale: .74, autoAlpha: 0, y: -12, ease: "power1.in",
        scrollTrigger: { trigger: ".intro-splash", start: "top top", end: "65% top", scrub: true }
      });
      gsap.to(".intro-splash h1", {
        y: () => window.innerHeight * .33, scale: .4, opacity: 0, ease: "power1.inOut",
        scrollTrigger: { trigger: ".intro-splash", start: "top top", end: "77% top", scrub: true, invalidateOnRefresh: true }
      });
      gsap.to(".splash-overline, .splash-bottom", {
        y: -55, opacity: 0, ease: "none",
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
        yPercent: () => window.innerWidth <= 850 ? 5 : 19, scale: 1.02, ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1.2, invalidateOnRefresh: true }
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
          yPercent: i % 2 ? -11 : 11,
          ease: "none",
          scrollTrigger: { trigger: ".zigzag-section", start: "top bottom", end: "bottom top", scrub: 0.55 }
        });
      });
    });
    return () => ctx.revert();
  }, [reduceMotion]);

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
      <ZipReveal />
      <header className="topbar">
        <div className="brand-tools">
          <a href="#top" className="wordmark"><Wordmark stacked /></a>
          <a className="studio-link" href="#studio" onClick={closeMenu}><Sparkles size={15} /> AI Studio</a>
        </div>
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
          <Valley />
          <div className="splash-noise"/>
          <span className="splash-overline"><SkyLetters text="A DIGITAL SPACE BY" start={0}/></span>
          <h1 aria-label="Rijan Aryal">
            <LandingName/>
            <svg className="name-orbit" aria-hidden="true" viewBox="0 0 540 220" preserveAspectRatio="none">
              <defs>
                <linearGradient id="orbit-ink">
                  <stop stopColor="currentColor"/>
                  <stop offset=".31" stopColor="currentColor" stopOpacity="0"/>
                  <stop offset=".69" stopColor="currentColor" stopOpacity="0"/>
                  <stop offset="1" stopColor="currentColor"/>
                </linearGradient>
              </defs>
              <path pathLength="1" fill="none" stroke="url(#orbit-ink)" strokeWidth="1.4"
                d="M106 216 C-75 227 -6 140 209 72 S585 1 527 58 C493 92 398 136 296 172"/>
              <polygon fill="currentColor" points="527,49 529,55 536,55 530.5,59 533,66 527,62 521,66 523.5,59 518,55 525,55"/>
            </svg>
          </h1>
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
          <div className="hero-index">01 — {projects[projects.length - 1].number}</div>
        </section>

        <section className="intro-section" id="about">
          <div className="chapter about-head">
            <ChapterCurve id="about-wash" />
            <div className="section-kicker reveal-up"><span>01 / ABOUT</span><span>THE PERSON BEHIND THE CODE</span></div>
            <div className="intro-grid">
              <h2 className="display-title reveal-up">Building<br/><em>with purpose.</em></h2>
              <div className="intro-copy reveal-up">
                <p className="intro-lead">Namaste, I’m Rijan.</p>
                <p>I’m a BSc CSIT student at Amrit Science Campus, Tribhuvan University, in Kathmandu, Nepal. I build web apps and experiment with conversational AI.</p>
                <p>My work often starts with a problem close to home. I built ASCOL CSIT Hub to give my classmates one place to find study resources.</p>
                <div className="chapter-links">
                  <a className="underlined-link" href="https://github.com/Rijanaryal" target="_blank" rel="noreferrer">GITHUB <ArrowUpRight size={15}/></a>
                  <a className="underlined-link" href="/resume.pdf" target="_blank" rel="noreferrer">VIEW RÉSUMÉ <ArrowUpRight size={15}/></a>
                </div>
              </div>
            </div>
          </div>
          <div className="skill-strip">
            <span>MY TOOLKIT</span><div>{skills.map((skill) => <b key={skill}>{skill}</b>)}</div>
          </div>
          <PulseResume project={devPulse} />
          <CodeStudio aiEnabled={aiEnabled} />
        </section>

        <div className="beam-world" ref={beamWorldRef}>
          <LightBeam rootRef={beamWorldRef} />
          <section className="work-section" id="projects">
            <div className="chapter work-head">
              <ChapterCurve id="work-wash" />
              <div className="section-kicker reveal-up"><span>02 / SELECTED WORK</span><span>IDEAS MADE TANGIBLE</span></div>
              <h2 className="display-title reveal-up">A few things<br/><em>I’ve built.</em></h2>
              <div className="work-intro reveal-up">
                <p className="intro-lead">From campus tools to infrastructure.</p>
                <p>Explore monitoring software, community tools, marketplaces and conversational AI.</p>
                <a className="underlined-link" href="#project-list">BROWSE ALL {projects.length} <ArrowDown size={15}/></a>
              </div>
            </div>
            <div className="project-route-label"><span>THE FILAMENT</span><span>01 — {projects[projects.length - 1].number}</span></div>
            <div className="filament-origin" data-beam-node="" aria-hidden="true" />
            <div className="project-list" id="project-list" style={{ "--steps": projects.length - 1 } as React.CSSProperties}>
              <div className="project-stage">
              <div className="project-timeline" aria-hidden="true">
                {projects.map(project => <span key={project.number}>{project.number}</span>)}
              </div>
              {projects.map((project, i) => (
                <button
                  className={`project-row project-row-${i + 1} ${hoveredProject?.number === project.number ? "project-row-active" : ""}`}
                  onMouseEnter={() => setHoveredProject(project)}
                  onMouseLeave={() => setHoveredProject(null)}
                  onFocus={() => setHoveredProject(project)}
                  onBlur={() => setHoveredProject(null)}
                  onClick={() => {
                    if (!project.live || window.matchMedia("(hover: none)").matches) setSelectedProject(project);
                    else window.open(project.live, "_blank", "noopener,noreferrer");
                  }}
                  key={project.number}
                  aria-label={project === devPulse ? "View Details for DevPulse" : `Preview ${project.name}`}
                >
                  <span className="project-number">{project.number}</span>
                  <div className={`project-art ${project.tone}`}>{project === devPulse ? <PulsePreview /> : <><span>{project.mark}</span><i>{project.number}</i></>}</div>
                  <span className="beam-node" data-beam-node="" aria-hidden="true" />
                  <div className="project-info">
                    <span className="project-type">{project.type}</span>
                    <h3>{project.name}</h3>
                    <p>{project.description}</p>
                    {project === devPulse ? <PulseStack /> : <span className="project-stack">{project.stack}</span>}
                  </div>
                  <span className="project-arrow"><ArrowUpRight/></span>
                </button>
              ))}
              </div>
            </div>
            <a className="all-projects" href="https://github.com/Rijanaryal?tab=repositories" target="_blank" rel="noreferrer">EXPLORE ALL REPOSITORIES <ArrowUpRight size={16}/></a>
          </section>

          <section className="statement-section">
            <div className="statement-content reveal-up">
              <span className="section-kicker">03 / MY APPROACH</span>
              <h2 className="display-title">Good code is<br/><em>only the start.</em></h2>
              <p>Strong software is more than a working feature. It’s clear thinking, a maintainable foundation, and a considered experience from the first click to the last.</p>
            </div>
            <MoonCity />
            <span className="approach-turn" data-beam-node="" aria-hidden="true"/>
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

        <Contributions />
        <DescendingRider />
        <span className="trail-node trail-floor" data-beam-node="" aria-hidden="true" />
        </div>
        <CityFooter />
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
