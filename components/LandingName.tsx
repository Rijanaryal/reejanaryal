import type { CSSProperties } from "react";

const impacts = [[264, 248], [280, 204], [389, 204], [474, 230], [915, 186]];
const dust = [
  [-137, 30], [-114, 66], [-96, 17], [-81, 88], [-65, 42], [-51, 25], [-38, 62], [-24, 37], [-12, 96],
  [15, 48], [29, 77], [42, 28], [56, 54], [71, 93], [86, 21], [101, 58], [118, 42], [139, 19],
];

export default function LandingName() {
  return (
    <svg className="landing-name" aria-hidden="true" viewBox="0 0 1000 395">
      <defs>
        <radialGradient id="landing-powder">
          <stop stopColor="#ffe1ad" stopOpacity=".95"/>
          <stop offset=".46" stopColor="#d68b59" stopOpacity=".6"/>
          <stop offset="1" stopColor="#995341" stopOpacity="0"/>
        </radialGradient>
        <linearGradient id="name-silver" x1="0" y1="0" x2=".18" y2="1">
          <stop stopColor="#c6b5db"/>
          <stop offset=".22" stopColor="#fffaff"/>
          <stop offset=".42" stopColor="#dbcfe9"/>
          <stop offset=".52" stopColor="#fff"/>
          <stop offset=".76" stopColor="#ad9bbf"/>
          <stop offset="1" stopColor="#59446c"/>
        </linearGradient>
        <linearGradient id="name-gold" gradientUnits="userSpaceOnUse" x1="450" y1="280" x2="960" y2="190">
          <stop stopColor="#ec9536"/>
          <stop offset=".27" stopColor="#fff2ba"/>
          <stop offset=".58" stopColor="#ffbc60"/>
          <stop offset=".87" stopColor="#fff0bd"/>
          <stop offset="1" stopColor="#ffb65a"/>
        </linearGradient>
        <linearGradient id="signature-light">
          <stop stopColor="white" stopOpacity="0"/>
          <stop offset=".5" stopColor="white"/>
          <stop offset="1" stopColor="white" stopOpacity="0"/>
        </linearGradient>
        <mask id="signature-window" maskUnits="userSpaceOnUse" x="400" y="90" width="620" height="310">
          <rect className="signature-light" x="210" y="90" width="180" height="310" fill="url(#signature-light)"/>
        </mask>
      </defs>
      <g className="landing-metal" fill="url(#name-silver)" stroke="#fff7ff" strokeWidth="1.6">
        <path d="M0 23L259 15Q302 14 287 49L269 90Q258 118 213 119L169 121L276 254L188 215L107 124L123 87L208 83Q229 82 233 60Q235 52 221 52L64 59Q48 36 0 23ZM69 90L113 88L88 151L15 202Z"/>
        <path d="M335 15H385L304 202H255Z"/>
        <path d="M464 15H572L503 159Q480 202 429 202H352Q322 202 336 170L349 139L403 120L387 157Q382 169 397 169H423Q448 169 459 144L510 30Z"/>
        <path d="M459 235L650 15H705L734 184H695L689 150L588 158L621 121H684L673 49L539 202Z"/>
        <path d="M775 15H847L914 128L946 29L910 15H997L940 184H896L824 72L787 184H741L795 29Z"/>
      </g>
      <g className="landing-dust">
        {impacts.map(([x, y], letter) => (
          <g key={x} transform={`translate(${x} ${y})`}>
            {[-1, 1].map(side => (
              <ellipse key={side} rx="68" ry="30" fill="url(#landing-powder)"
                style={{"--drift": side * 82 + "px"} as CSSProperties}/>
            ))}
            {dust.map(([dx, height], i) => (
              <circle key={dx} r={2.5 + i % 5} fill={["#995341", "#ffc581", "#784541", "#fff0c9"][i % 4]}
                style={{"--dx": dx + "px", "--lift": -(height + (letter * 13 + i) % 17) + "px",
                  animationDuration: 620 + ((i * 73 + letter * 97) % 390) + "ms"} as CSSProperties}/>
            ))}
          </g>
        ))}
      </g>
      <g className="landing-script" fill="none" stroke="url(#name-gold)" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round">
        <g id="signature-strokes" stroke="inherit">
        <path d="M475 380Q519 294 626 195Q716 112 700 151C677 203 626 309 640 338M422 296Q484 260 715 221"/>
        <path d="M729 211L691 279Q756 193 759 213Q757 231 792 204C737 295 834 208 844 194C813 264 748 384 696 378C640 371 709 264 904 268"/>
        <path d="M910 194C891 173 826 248 854 239Q870 236 911 199C873 264 959 199 986 138C1010 82 943 157 930 215Q916 268 997 227"/>
        </g>
        <use href="#signature-strokes" stroke="white" mask="url(#signature-window)"/>
      </g>
    </svg>
  );
}
