import Image from "next/image";
import sky from "../public/images/valley.png";
import peaks from "../public/images/himalaya.png";
import styles from "./Valley.module.css";
import Flock from "./Flock";

const leaves = [
  [60, 12, -5, 13], [42, 16, -8, 8], [71, 10, -2, 17], [36, 14, -12, 10],
  [56, 9, -1, 7], [49, 13, -4, 11], [65, 15, -9, 16], [27, 18, -2, 8],
];

const waves = [[-12, 103, 19], [60, -37, 47], [-6, -65, 23]];
const scarfFrames = waves.map(([a,b,c]) =>
  "M0 -6C130 "+(a-16)+" 260 "+(b-16)+" 390 "+(c-16)+"S490 "+(c-8)+" 528 "+(c-5)+
  "L564 "+(c-16)+" 535 "+c+" 558 "+(c+4)+" 528 "+(c+11)+
  "C490 "+(c+24)+" 520 "+(2*c-b+16)+" 390 "+(c+16)+
  "C260 "+(b+16)+" 130 "+(a+16)+" 0 26Z"
);

function FlyingScarf() {
  return (
    <path className={styles.scarf} fill="#b32324" d={scarfFrames[0]}
        style={{"--middle": 'path("' + scarfFrames[1] + '")', "--end": 'path("' + scarfFrames[2] + '")'} as React.CSSProperties}/>
  );
}

export default function Valley() {
  return (
    <div className={styles.scene} aria-hidden="true">
      <div className={styles.panorama}>
        <Image className={styles.sky} src={sky} alt="" priority sizes="(max-aspect-ratio: 1/1) 150vw, 100vw" />
        <Image className={styles.peaks} src={peaks} alt="" priority quality={92} sizes="(max-aspect-ratio: 1/1) 150vw, 100vw" />
        <div className="night-sky"/>
        <div className={styles.horizon}><div className={styles.sun}/><div className={styles.moon}/></div>
        <Flock/>
      </div>
      <svg className={styles.roof} viewBox="0 0 500 600" fill="#211325">
        <path d="M32 444L500 350V1600H95V516L45 475Z"/>
        <path fill="#150f20" d="M24 444L500 348V374L24 470ZM49 477L500 385V396L49 487Z"/>
        <path fill="#382037" d="M93 515L500 431V439L93 523ZM187 515L249 502V628L187 641Z"/>
        <path fill="#c1663e" d="M198 525L207 523V561L198 563ZM212 522L223 520V558L212 560ZM228 519L238 517V555L228 557ZM198 569L207 567V610L198 612ZM212 566L223 564V607L212 609Z"/>
        <g transform="translate(150 420)">
          <g className={styles.dust} fill="#995c40">
            {Array.from({length:18}, (_, i) => (
              <circle key={i} cx={i%2 ? 30 : -30} cy={i%2 ? -6 : 6} r={2+i%5}
                style={{"--dx": (i%2?1:-1)*(44+i*7)+"px","--dy": -(25+i*19%74)+"px",animationDelay: (2852+i*7)+"ms"} as React.CSSProperties}/>
            ))}
          </g>
          <g className={styles.hello}>
            <path fill="#fae0df" stroke="#83445b" strokeWidth="2" d="M-188 -304h116a28 28 0 0 1 28 28v15q0 12-9 20l19 22-40-14h-114a28 28 0 0 1-28-28v-15a28 28 0 0 1 28-28Z"/>
            <text x="-130" y="-251" textAnchor="middle" fontFamily="Nirmala UI, Noto Sans Devanagari, sans-serif" fontWeight="600" fontSize="46">नमस्ते!</text>
          </g>
          <g className={styles.jump}>
            <g className={styles.crouch}>
              <path d="M-66 -94Q-50 -119 -15 -94L18 -66L70 -36L130 -36L139 -26L57 -14L5 -41L-34 -59L-49 -8L-42 9L-78 15L-64 1L-61 -52L-53 -80Z"/>
              <path d="M-63 -94L-87 -39L-95 12L-109 22L-82 17L-72 -33L-39 -78ZM-57 -93L-13 -119L42 -109L58 -99L-10 -100L-36 -70Z"/>
              <circle cx="-72" cy="-113" r="19"/>
              <path fill="#a92326" d="M-81 -100Q-40 -130 15 -143T121 -141Q62 -146 9 -129L-70 -91Z"/>
            </g>
            <g className={styles.standing}>
            <path className={styles.back} d="M3 -100L25 -111L36 -56L35 -45L37 -22L49 -15L48 -9L23 -5L20 -30L15 -49L7 -62Z"/>
            <path className={styles.front} d="M-26 -103L1 -105L-7 -65L-15 -47L-23 -9L-23 5L-53 11Q-54 4 -39 -2L-36 -15L-35 -46L-31 -57Z"/>
            <g className={styles.torso}>
              <path d="M-11 -213L-18 -229L-16 -236L-21 -235L-14 -244L-16 -247L-6 -249L-3 -254L-3 -250L11 -252L8 -249L18 -244L15 -243L21 -235L17 -235L15 -223L10 -215L12 -207L-12 -205Z"/>
              <path className={styles.arm} d="M-22 -204Q-36 -200 -36 -181L-42 -150L-42 -119L-38 -118L-39 -110L-32 -99L-28 -102L-32 -120L-25 -150L-13 -188Z"/>
              <path d="M18 -205Q36 -201 35 -174L42 -149L39 -114L31 -110L29 -148L17 -174Z"/>
              <path className={styles.coat} d="M-14 -212L-31 -201L-24 -153L-29 -129L-33 -74L-13 -77L-8 -84L-6 -77Q23 -77 55 -67L73 -72L66 -76L93 -93Q56 -97 30 -128L24 -149L30 -198L10 -211Z"/>
              <path className={styles.coatFold} fill="#331b32" d="M-22 -197L-8 -155L-18 -127L-27 -83L-24 -129L-20 -157ZM20 -133Q38 -96 80 -92L58 -83Z"/>
              <path fill="#901923" d="M-22 -213Q-8 -225 17 -216L27 -204L15 -197L-14 -204L-24 -205Z"/>
              <path fill="#d33325" d="M-20 -212L14 -216L-13 -210L14 -202Z"/>
              <g className={styles.face}>
                <path fill="#da9069" d="M-14 -237L-6 -241L1 -237L11 -241L14 -231Q10 -214 0 -214Q-14 -217 -14 -237"/>
                <path stroke="#311b28" strokeWidth="2" fill="none" d="M-10 -231h6M4 -231h6M-5 -222q5 5 10 0"/>
              </g>
              <g className={styles.topi}>
                <defs>
                  <pattern id="dhaka-weave" width="12" height="10" patternUnits="userSpaceOnUse">
                    <rect width="12" height="10" fill="#942e39"/>
                    <path d="M0 5 6 0 12 5 6 10Z" fill="#efb58b"/>
                    <path d="M2 5 6 2 10 5 6 8Z" fill="#392338"/>
                    <path d="M4 5 6 4 8 5 6 6Z" fill="#e75d46"/>
                  </pattern>
                </defs>
                <path d="M-19 -238L-17 -255L-7 -262L3 -258L15 -257L19 -239Q0 -243 -19 -238Z"
                  fill="url(#dhaka-weave)" stroke="#452135" strokeLinejoin="round" strokeWidth="1.4"/>
                <path d="M-17 -255L-7 -262L3 -258L15 -257L4 -254Z" fill="#602539"/>
                <path d="M-19 -239Q0 -244 19 -240" fill="none" stroke="#701f31" strokeWidth="2.5"/>
              </g>
              <g className={styles.hands} fill="#40273c" stroke="#da9069" strokeWidth="2">
                <path className={styles.palm} d="M-29 -189L-36 -150Q-32 -137 7 -156L14 -168L-22 -161L-18 -180Z"/>
                <path d="M27 -189L36 -147Q29 -137 -5 -154L-11 -164L21 -159L19 -185Z"/>
              </g>
              <g transform="translate(-8 -211) scale(.61)">
                <path className={styles.tail} fill="#891722" d="M0 1Q54 5 115 57T235 92L304 102Q275 87 212 84Q172 85 111 36T0 1Z"/>
                <FlyingScarf/>
              </g>
            </g>
            </g>
          </g>
        </g>
      </svg>
      {leaves.map(([top, duration, delay, size], i) => (
        <span key={i} className={styles.leaf} style={{top: top + "%", width: size, animationDuration: duration + "s", animationDelay: delay + "s"}}/>
      ))}
    </div>
  );
}
