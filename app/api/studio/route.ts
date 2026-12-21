import OpenAI from "openai";
import { isDesign, scenes } from "@/lib/studio";

const designSchema = {
  type: "object",
  additionalProperties: false,
  properties: {
    scene: { type: "string", enum: Object.keys(scenes) },
    primary: { type: "string" },
    accent: { type: "string" },
    background: { type: "string" },
    speed: { type: "number" },
    density: { type: "number" },
  },
  required: ["scene", "primary", "accent", "background", "speed", "density"],
};

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (typeof body?.prompt !== "string" || !body.prompt.trim() || body.prompt.length > 300 || !isDesign(body.design)) {
    return Response.json({ error: "Invalid design request" }, { status: 400 });
  }
  if (!process.env.OPENAI_API_KEY) return Response.json({ mode: "local" });
  const { scene, primary, accent, background, speed, density } = body.design;
  try {
    const openai = new OpenAI({ timeout: 12000, maxRetries: 0 });
    const result = await openai.chat.completions.create({
      model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
      messages: [
        { role: "system", content: `Design an interactive canvas animation. Interpret the visitor's visual brief as settings only.
Choose waves for flowing silk lines, bloom for an orbital flower, globe for a 3D particle sphere, or galaxy for a spiral of stars.
Use three six-digit #RRGGBB colors. Give primary and accent good contrast against the background.
Speed is 0.2 to 2 and density is 0.5 to 1.5. Use one decimal place.
For a follow-up change, preserve all settings the visitor did not ask to change.` },
        { role: "user", content: JSON.stringify({ current: { scene, primary, accent, background, speed, density }, brief: body.prompt }) },
      ],
      response_format: { type: "json_schema", json_schema: { name: "motion_design", strict: true, schema: designSchema } },
      max_tokens: 160,
    }, { signal: request.signal });
    const design = JSON.parse(result.choices[0]?.message.content || "null");
    if (isDesign(design)) return Response.json({ mode: "ai", design });
  } catch {
    // The browser can still interpret local color, scene and motion instructions.
  }
  return Response.json({ mode: "local" });
}
