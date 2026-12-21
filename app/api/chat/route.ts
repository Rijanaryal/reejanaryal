import OpenAI from "openai";
import { projects, skills } from "@/lib/portfolio";
import { localChat, localChatInstalled } from "@/lib/local-chat";

export const runtime = "nodejs";

const instructions = `You are Rijan AI, the independent assistant on Rijan Aryal's portfolio.
Help with general knowledge, coding, learning, writing or questions about Rijan. Respond in the user's language. Be clear and concise.
You are not Rijan. Do not invent personal facts, give private information, or claim live web access. Use only the supplied profile for facts about Rijan.`;

const profile = `Identity: Rijan Aryal, BSc CSIT student at Amrit Science Campus (ASCOL), Tribhuvan University, Kathmandu, Nepal.
Resume profile: web developer and aspiring software developer; enjoys practical projects, learning technologies and usable digital products.
Education: BSc CSIT at Amrit Science Campus, Tribhuvan University, 2026-present. Grade XII Science (Computer Science), NIST College, Kathmandu; NEB GPA 3.74; CSIT entrance rank 580.
Skills: ${skills.join(", ")}, HTML, CSS, SQL, GitHub, VS Code, UI/UX and basic photo/video editing. Currently learning TypeScript, MongoDB, Python fundamentals, data structures and algorithms, backend development and Git/GitHub workflow.
Portfolio feature: The AI Studio link opens a Canvas animation playground. Visitors choose silk waves, an orbit bloom, a particle globe or a spiral galaxy, then adjust colors, speed and density. They can copy or download standalone HTML. Prompts use OpenAI when configured or local matching. Never claim to have changed the preview yourself.
Projects:
${projects.map(p => `- ${p.name}: ${p.description} ${p.stack} ${p.live ?? ""}`).join("\n")}
Approach: Rijan likes to understand the problem first, keep the architecture thoughtful, and make digital products people can rely on. His portfolio highlights curiosity, clear structure, purposeful decisions and a considered experience from the first click to the last.
When describing his work, distinguish completed portfolio projects from concepts and do not invent user counts, business results, team roles, dates or project features that are not listed here.
Contact: phone +977 9764514855; email aryalreejan87@gmail.com.
LinkedIn: https://www.linkedin.com/in/rijan-aryal-1162163a8
GitHub: https://github.com/Rijanaryal
Resume: /resume.pdf`;

function portfolioAnswer(question: string) {
  const q = question.toLowerCase().trim();
  const compact = q.replace(/[^a-z0-9]/g, "");
  const project = projects.find(p => compact.includes(p.name.toLowerCase().replace(/[^a-z0-9]/g, "")));
  if (project) return [project.name, project.description, project.stack].join("\n");
  if (/\b(ai studio|code studio)\b/.test(q)) {
    return "Try “gold flowers on navy” in AI Code Studio. Open Code to see the HTML or use the download button to save an offline copy.";
  }
  if (!/\b(rijan|his|him|he|portfolio)\b/.test(q) &&
      !/^(skills?|your skills|projects?|contact|email|resume|cv|phone|github|education|ascol|linkedin)[?!. ]*$/.test(q)) return null;
  if (/\b(contact|email|phone|call|hire|linkedin|github)\b/.test(q)) {
    return "Email Rijan at aryalreejan87@gmail.com or call +977 9764514855. His GitHub username is @rijanaryal.";
  }
  if (/\b(skills?|technologies|technology|stack|toolkit)\b/.test(q)) {
    return `Rijan’s toolkit includes ${skills.join(", ")}. He’s learning TypeScript, MongoDB, data structures and backend development.`;
  }
  if (/\b(projects?|built|work)\b/.test(q)) {
    return `Rijan’s selected projects include ${projects.map(p => p.name).join(", ")}. Ask about a project by name for details.`;
  }
  if (/\b(study|education|college|ascol)\b/.test(q)) {
    return "Rijan studies BSc CSIT at Amrit Science Campus (ASCOL), Tribhuvan University. He completed Grade XII Science at NIST College, Kathmandu, with a GPA of 3.74.";
  }
  if (/\b(resume|cv)\b/.test(q)) return "You can view Rijan’s résumé below or open Resume from the navigation menu.";
  if (/^(who is rijan|about rijan|tell me about rijan|rijan)( aryal)?[?!. ]*$/.test(q)) {
    return "Rijan Aryal is a BSc CSIT student at Amrit Science Campus in Kathmandu. He builds web applications and experiments with AI and interactive design.";
  }
  return null;
}

function provider() {
  if (process.env.OPENAI_API_KEY) return "openai";
  return localChatInstalled() ? "local" : "portfolio";
}

export function GET() {
  return Response.json({ provider: provider() }, { headers: { "Cache-Control": "no-store" } });
}

type Message = { role: "user" | "assistant"; content: string };

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const messages: Message[] = Array.isArray(body?.messages) ? body.messages.slice(-10) : [];
  const last = messages.at(-1);
  if (last?.role !== "user" || messages.some(m => !m || !["user", "assistant"].includes(m.role)
    || typeof m.content !== "string" || !m.content.trim() || m.content.length > 5000) || last.content.length > 1500) {
    return Response.json({ error: "Please enter a question up to 1,500 characters." }, { status: 400 });
  }
  const recent = messages.map(({ role, content }) => ({ role, content: content.trim() }));
  const engine = provider();
  const fact = portfolioAnswer(last.content);
  if (engine !== "openai" && fact) return Response.json({ reply: fact, mode: "portfolio" });
  try {
    if (engine === "openai") {
      const openai = new OpenAI({ timeout: 25000, maxRetries: 0 });
      const completion = await openai.chat.completions.create({
        model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
        messages: [{ role: "system", content: instructions + "\n" + profile }, ...recent],
        max_tokens: 650,
      }, { signal: request.signal });
      const reply = completion.choices[0]?.message?.content?.trim();
      if (reply) return Response.json({ reply, mode: "openai" });
    } else if (engine === "local") {
      const about = /\b(rijan|aryal|portfolio|his projects|his skills)\b/i.test(last.content);
      const system = about ? instructions + "\n" + profile : "You are Rijan AI, a helpful general assistant. Answer the user's question clearly and concisely in their language.";
      const history = recent.slice(-5);
      while (history[0].role === "assistant") history.shift();
      const reply = await localChat(system, history, request.signal);
      if (reply === null) return Response.json({ error: "The local model is busy. Try again in a moment." }, { status: 429 });
      if (reply) return Response.json({ reply, mode: "local" });
    }
  } catch {
    console.warn("Chat provider unavailable:", engine);
  }
  if (fact) return Response.json({ reply: fact, mode: "portfolio" });
  const error = engine === "portfolio"
    ? "Only portfolio answers are available on this server. Try asking about Rijan’s skills or projects."
    : "I couldn’t finish that answer. Please try again or ask about Rijan’s projects.";
  return Response.json({ error }, { status: 503 });
}
