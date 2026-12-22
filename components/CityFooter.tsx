import { useEffect, useRef } from "react";
import Wordmark from "./Wordmark";
import styles from "./CityFooter.module.css";
import { animateFlight } from "./animateFlight";

function Skydiver() {
  const scene = useRef<SVGSVGElement>(null);
  useEffect(() => animateFlight(scene.current!), []);

  return (
    <svg ref={scene} className={styles.scene} aria-hidden="true">
      <g className={styles.web}>
        <path data-web="" />
        <g data-hit="" opacity="0">
          <circle r="3" fill="white" />
          <path d="M-6 0H-14M6 0H14M0 -6V-14M0 6V14M4 4L8 8M-4 -4L-8 -8M4 -4L8 -8M-4 4L-8 8" />
        </g>
      </g>
      <g data-body="" visibility="hidden">
        <Figure />
      </g>
      <g data-hello="" opacity="0">
        <path fill="#faf2ff" d="M-16 14Q-33 12-33-3Q-33-21 0-21T33-3Q33 16 1 16H-4L-24 25Z" />
        <text y="5" className={styles.hello}>Hi!</text>
      </g>
    </svg>
  );
}

function Figure() {
  return (
    <>
      <defs>
        <linearGradient id="flight-jacket" x2="1" y2=".4">
          <stop stopColor="#8175b4" />
          <stop offset=".14" stopColor="#1a1735" />
          <stop offset=".54" stopColor="#09091b" />
          <stop offset=".88" stopColor="#203054" />
          <stop offset="1" stopColor="#71dbf9" />
        </linearGradient>
        <linearGradient id="flight-hood" x2=".4" y2="1">
          <stop stopColor="#ff9086" />
          <stop offset=".25" stopColor="#f11b43" />
          <stop offset=".72" stopColor="#a30830" />
          <stop offset="1" stopColor="#44092b" />
        </linearGradient>
      </defs>
      <g data-left-arm="">
        <path fill="#100f25" d="M45 38Q33 41 35 59L29 81L35 84L46 63L54 42Z"/>
        <path fill="url(#flight-hood)" d="M30 80L35 82L34 93L30 90L28 86Z"/>
      </g>
      <g data-left-leg="">
        <path fill="#100c20" d="M40 78L57 88L43 121L17 155L12 152L28 122L31 115Z"/>
        <path fill="#29233d" d="M38 83L30 113L35 117L33 112L45 93Z"/>
        <path fill="url(#flight-hood)" d="M15 148L20 152L15 160L12 174Q6 178 6 171L6 150Z"/>
        <path fill="#100d24" d="M8 154L15 155L11 171L8 172Z"/>
        <path fill="none" stroke="#ffcec7" strokeWidth="2" d="M6 150L6 170Q6 176 12 174"/>
      </g>
      <g data-right-leg="">
        <path fill="url(#flight-jacket)" d="M45 77L69 83L65 100L61 104L55 125L51 127L43 170L37 169L39 131L37 122L41 102L37 89Z"/>
        <path fill="#0b0918" d="M38 121L54 126L51 131L39 128Z"/>
        <path fill="#3b3858" d="M63 91L49 98L60 98L48 101L61 102Z"/>
        <path fill="url(#flight-hood)" d="M37 164L44 165L44 172L55 183Q57 188 50 188L32 177Z"/>
        <path fill="#141028" d="M35 171L43 169L42 175L52 183L47 183L34 176Z"/>
        <path fill="none" stroke="#ffccca" strokeWidth="2" d="M32 176L50 188L55 186"/>
        <path fill="none" stroke="#211635" d="M46 176Q54 180 48 199"/>
      </g>
      <path fill="url(#flight-hood)" d="M40 70L71 76L68 91L37 84Z"/>
      <path fill="url(#flight-jacket)" d="M49 27Q35 33 37 48L39 61L35 72L37 80L70 86L74 74L69 69L75 44Q75 32 59 28Z"/>
      <path fill="#364468" d="M40 64L56 66L41 60L38 45ZM68 76L46 70L59 75L49 75Z"/>
      <g data-right-arm="">
        <path fill="url(#flight-jacket)" d="M60 39Q68 29 74 43L80 61Q81 73 68 72L64 65Q57 51 60 39Z"/>
        <path fill="#364569" d="M61 45L67 56L77 60L65 59L74 65L63 60Z"/>
        <g data-elbow="">
          <path fill="url(#flight-jacket)" d="M68 71Q64 59 78 63L95 86L87 92Z"/>
          <path fill="url(#flight-hood)" d="M87 91L94 86L101 94L100 98L94 101L89 98L86 99Z"/>
          <path fill="none" stroke="#c4143e" strokeWidth="2.6" strokeLinecap="round" d="M99 94L104 97M97 96L102 101M95 98L98 103M92 99L94 103"/>
        </g>
      </g>
      <path fill="url(#flight-hood)" d="M37 21Q40 4 55 3Q69 4 69 22L72 33L62 29L51 35L40 30Z"/>
      <path fill="#540d31" d="M41 27Q52 17 64 21L57 23L66 27L51 26L46 31Z"/>
      <path fill="none" stroke="#ff6477" d="M39 19Q42 6 56 5L62 17"/>
    </>
  );
}

export default function CityFooter() {
  return (
    <footer className={styles.footer}>
      <Skydiver />
      <div className={styles.signature}><Wordmark /></div>
      <div className={styles.credits}>
        <span>Thank you for scrolling.</span>
        <a href="#top">Back to top ↑</a>
        <span>© Rijan Aryal · 2026</span>
      </div>
    </footer>
  );
}
