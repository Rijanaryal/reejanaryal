import OpenAI from "openai";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

const portfolioContext = `
You are the portfolio assistant for Rijan Aryal. Answer in a friendly, concise way.
Only state facts in this context. If something is unknown, say so and invite the visitor to contact Rijan.
Identity: Rijan Aryal, BSc CSIT student at Amrit Science Campus (ASCOL), Tribhuvan University, Kathmandu, Nepal.
Resume profile: web developer and aspiring software developer; enjoys practical projects, learning technologies and usable digital products.
Education: BSc CSIT at Amrit Science Campus, Tribhuvan University, 2026-present. Grade XII Science (Computer Science), NIST College, Kathmandu; NEB GPA 3.74; CSIT entrance rank 580.
Skills: JavaScript, C, PHP, Python, HTML, CSS, React, Next.js, Node.js, Tailwind CSS, Three.js, MySQL, SQL, Git, GitHub, VS Code, Figma, UI/UX and basic photo/video editing. Currently learning TypeScript, MongoDB, Python fundamentals, data structures and algorithms, backend development and Git/GitHub workflow.
Projects:
- Taaja Bazar: fresh-produce marketplace concept connecting customers with fresh produce; live https://taaja-bazzar.vercel.app/
- ASCOL CSIT Hub: student community platform bringing resources and useful information together; live https://ascol-csit-hub.vercel.app/
- SwaadCup: food-focused web experience; live https://swaadcup.netlify.app/
- Haat: digital marketplace project; live https://haat.netlify.app/
- Electro-Bazzar: e-commerce-style project using PHP, MySQL, HTML, CSS and XAMPP.
- NepalGPT: Nepal-focused conversational AI concept using Python and FastAPI.
Approach: Rijan likes to understand the problem first, keep the architecture thoughtful, and make digital products people can rely on. His portfolio highlights curiosity, clear structure, purposeful decisions and a considered experience from the first click to the last.
When describing his work, distinguish completed portfolio projects from concepts and do not invent user counts, business results, team roles, dates or project features that are not listed here.
Contact: phone +977 9764514855; email aryalreejan87@gmail.com.
LinkedIn: https://www.linkedin.com/in/rijan-aryal-1162163a8
GitHub: https://github.com/Rijanaryal
Resume: /resume.pdf
Do not claim to be Rijan. You are his portfolio assistant.
`;

function localAnswer(question: string) {
  const q = question.toLowerCase();
  if (q.includes("who") || q.includes("about") || q.includes("background") || q.includes("rijan")) {
    return "Rijan Aryal is a BSc CSIT student at Amrit Science Campus (ASCOL), Tribhuvan University, in Kathmandu. He enjoys building practical web projects, learning new technologies and creating digital products people can use. His approach is to understand the problem, keep the architecture thoughtful and focus on clarity and reliability.";
  }
  if (q.includes("approach") || q.includes("value") || q.includes("goal") || q.includes("learning")) {
    return "Rijan values curiosity, clear structure and purposeful decisions. He is currently learning TypeScript, MongoDB, Python fundamentals, data structures and algorithms, backend development and Git/GitHub workflow.";
  }
  if (q.includes("contact") || q.includes("email") || q.includes("phone") || q.includes("call")) {
    return "You can contact Rijan by phone at +977 9764514855 or email at aryalreejan87@gmail.com. LinkedIn: https://www.linkedin.com/in/rijan-aryal-1162163a8 · GitHub: https://github.com/Rijanaryal";
  }
  if (q.includes("project") || q.includes("built") || q.includes("work")) {
    return "Rijan has worked on Taaja Bazar (https://taaja-bazzar.vercel.app/), ASCOL CSIT Hub (https://ascol-csit-hub.vercel.app/), SwaadCup (https://swaadcup.netlify.app/), Haat, Electro-Bazzar and NepalGPT. Ask me about any one of them!";
  }
  if (q.includes("skill") || q.includes("technology") || q.includes("stack")) {
    return "His skills include JavaScript, C, PHP, Python, React, Next.js, Node.js, Tailwind CSS, Three.js, MySQL, SQL, Git, GitHub and Figma. He is currently learning TypeScript, MongoDB, data structures and algorithms, and backend development.";
  }
  if (q.includes("study") || q.includes("education") || q.includes("college") || q.includes("ascol")) {
    return "Rijan is a BSc CSIT student at Amrit Science Campus (ASCOL), Tribhuvan University. He completed Grade XII Science (Computer Science) at NIST College, Kathmandu, with an NEB GPA of 3.74 and CSIT entrance rank 580.";
  }
  if (q.includes("resume") || q.includes("cv")) {
    return "You can view or download Rijan’s resume from the Resume item in the navigation menu, or open /resume.pdf directly.";
  }
  return "I can tell you about Rijan’s background, education, skills, projects and contact details. Try asking “What has he built?” or “How can I contact him?”";
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const messages = Array.isArray(body.messages) ? body.messages.slice(-10) : [];
    const lastUser = [...messages].reverse().find((m: { role?: string }) => m.role === "user");
    if (!lastUser?.content || typeof lastUser.content !== "string") {
      return NextResponse.json({ reply: "Please ask me a question about Rijan." }, { status: 400 });
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json({ reply: localAnswer(lastUser.content), mode: "portfolio-fallback" });
    }

    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const completion = await openai.chat.completions.create({
      model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
      messages: [
        { role: "system", content: portfolioContext },
        ...messages.map((m: { role: string; content: string }) => ({
          role: m.role === "assistant" ? "assistant" as const : "user" as const,
          content: String(m.content).slice(0, 2000),
        })),
      ],
      temperature: 0.45,
      max_tokens: 260,
    });
    return NextResponse.json({
      reply: completion.choices[0]?.message?.content || localAnswer(lastUser.content),
      mode: "ai",
    });
  } catch (error) {
    console.error("Portfolio assistant error:", error);
    return NextResponse.json({ reply: "I couldn’t answer just now. Please email Rijan at aryalreejan87@gmail.com." }, { status: 500 });
  }
}
