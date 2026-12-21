export const scenes = {
  waves: "Silk waves",
  bloom: "Orbit bloom",
  globe: "Particle globe",
  galaxy: "Spiral galaxy",
};

export type Scene = keyof typeof scenes;
export type Design = {
  scene: Scene;
  primary: string;
  accent: string;
  background: string;
  speed: number;
  density: number;
};

export const presets: Record<Scene, Design> = {
  waves: { scene: "waves", primary: "#ac8aff", accent: "#ffbb91", background: "#130f23", speed: 0.8, density: 1 },
  bloom: { scene: "bloom", primary: "#ffb466", accent: "#ff738e", background: "#200f22", speed: 0.6, density: 1 },
  globe: { scene: "globe", primary: "#51e5e4", accent: "#8194ff", background: "#061526", speed: 1, density: 1 },
  galaxy: { scene: "galaxy", primary: "#fe87c9", accent: "#967aff", background: "#100c21", speed: 1, density: 1.2 },
};

const hex = /^#[0-9a-f]{6}$/i;
export function isDesign(value: unknown): value is Design {
  if (!value || typeof value !== "object") return false;
  const d = value as Partial<Design>;
  return typeof d.scene === "string" && Object.hasOwn(scenes, d.scene)
    && [d.primary, d.accent, d.background].every(color => typeof color === "string" && hex.test(color))
    && typeof d.speed === "number" && d.speed >= 0.2 && d.speed <= 2
    && typeof d.density === "number" && d.density >= 0.5 && d.density <= 1.5;
}

const colors: Record<string, string> = {
  red: "#ff465e", orange: "#ff8844", gold: "#ffcd67", golden: "#ffcd67", yellow: "#ffe56c",
  pink: "#ff86c8", rose: "#ff98aa", peach: "#ffbb91", coral: "#ff887a", amber: "#ffb34a",
  purple: "#a87aff", lavender: "#c5abff", violet: "#9d72ff", indigo: "#797aff",
  green: "#71ee98", mint: "#8affe0", teal: "#36d9c5", cyan: "#5cecff", aqua: "#70f4ff",
  blue: "#519eff", sky: "#85cfff", silver: "#c6cee5", white: "#ffffff", black: "#050509",
  navy: "#09162e", midnight: "#0c1023", dark: "#0e0b19", light: "#f7f5ff",
};

// Match a brief to the nearest scene vocabulary, keeping the current scene
// for changes like "faster" or "more particles".
const vocabulary: Record<Scene, string[]> = {
  waves: ["wave", "silk", "ocean", "ribbon", "ripple", "aurora", "flowing", "water", "sea", "fabric", "tide", "line", "wind", "river"],
  bloom: ["bloom", "orbit", "petal", "flower", "floral", "mandala", "ring", "circle", "lotus", "blossom", "spirograph"],
  galaxy: ["galaxy", "galaxie", "spiral", "nebula", "star", "cosmos", "cosmic", "space", "vortex", "universe", "milky", "stardust"],
  globe: ["globe", "world", "earth", "sphere", "planet", "ball", "spherical", "orb", "3d", "moon"],
};

function matchScene(text: string) {
  const terms = new Set(text.match(/[a-z0-9]+/g));
  let best: Scene | null = null;
  let score = 0;
  for (const scene of Object.keys(vocabulary) as Scene[]) {
    const hits = vocabulary[scene].filter(word => terms.has(word) || terms.has(word + "s")).length;
    if (hits > score) {
      score = hits;
      best = scene;
    }
  }
  if (!best && /\bparticles?\b/.test(text) && !/more|less|fewer/.test(text)) return "globe";
  return best;
}

// Small, deterministic vocabulary for offline use and provider outages.
export function matchLocally(prompt: string, current: Design): Design | null {
  const text = prompt.toLowerCase();
  const scene = matchScene(text);
  const next = { ...(scene && scene !== current.scene ? presets[scene] : current) };
  const palette: string[] = [];
  let matched = Boolean(scene);
  for (const token of text.matchAll(/#[a-f0-9]{6}\b|\b[a-z]+\b/g)) {
    const word = token[0];
    if (!word.startsWith("#") && !Object.hasOwn(colors, word)) continue;
    const color = colors[word] ?? word;
    const before = text.slice(0, token.index).trim();
    const after = text.slice((token.index ?? 0) + word.length).trim();
    if (/^(background|backdrop|canvas)\b/.test(after) || /\b(on|over|background|backdrop)\s*(a|the|to|is)?$/.test(before)
      || ["black", "navy", "midnight", "dark", "light"].includes(word)) {
      next.background = color;
    } else if (/\b(accent|secondary)\s*(to|is)?$/.test(before)) next.accent = color;
    else palette.push(color);
    matched = true;
  }
  if (palette.length) {
    next.primary = palette[0];
    next.accent = palette[1] ?? palette[0];
  }
  const speed = text.match(/\b(0?\.\d+|[12](?:\.\d+)?)x\b/);
  if (speed) next.speed = Math.min(2, Math.max(.2, Number(speed[1])));
  else if (/slower|slow down/.test(text)) next.speed = Math.max(.2, next.speed * .65);
  else if (/faster|speed up/.test(text)) next.speed = Math.min(2, next.speed * 1.5);
  else if (/slow|calm|soft|gentle|relax/.test(text)) next.speed = .4;
  else if (/fast|quick|rapid|energetic/.test(text)) next.speed = 1.7;
  if (/dense|more (dots|particles|lines)|thick/.test(text)) next.density = 1.5;
  else if (/sparse|fewer|less|minimal/.test(text)) next.density = .6;
  matched ||= next.speed !== current.speed || next.density !== current.density;
  next.speed = Math.round(next.speed * 100) / 100;
  return matched ? next : null;
}
