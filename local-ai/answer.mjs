import { fileURLToPath } from "node:url";
import { getLlama, LlamaChatSession } from "node-llama-cpp";

// One isolated request per process. The parent writes only text messages to stdin.
process.stdin.setEncoding("utf8");
let input = "";
for await (const chunk of process.stdin) input += chunk;
const { system, messages } = JSON.parse(input);
const llama = await getLlama({ gpu: false, build: "never", logger: () => {} });
try {
  const model = await llama.loadModel({ modelPath: fileURLToPath(new URL("model.gguf", import.meta.url)) });
  const context = await model.createContext({ contextSize: 3072, threads: 4 });
  const session = new LlamaChatSession({ contextSequence: context.getSequence(), systemPrompt: system });
  const question = messages.pop();
  const history = messages.map(({ role, content }) => role === "user"
    ? { type: "user", text: content }
    : { type: "model", response: [content] });
  session.setChatHistory([{ type: "system", text: system }, ...history]);
  const reply = await session.prompt(question.content, {
    maxTokens: 260,
    temperature: 0.25,
    repeatPenalty: { penalty: 1.12 },
  });
  process.stdout.write(JSON.stringify({ reply }));
} finally {
  await llama.dispose();
}
