import { execFile } from "node:child_process";
import { existsSync } from "node:fs";
import { join } from "node:path";

const folder = join(process.cwd(), "local-ai");

export function localChatInstalled() {
  return existsSync(join(folder, "model.gguf")) && existsSync(join(folder, "node_modules/node-llama-cpp"));
}

let running = false;

export async function localChat(system: string, messages: { role: string; content: string }[], signal: AbortSignal) {
  // Keep simultaneous requests from each starting a full copy of the model.
  if (running) return null;
  running = true;
  try {
    return await new Promise<string>((resolve, reject) => {
      const child = execFile(process.execPath, ["answer.mjs"], {
        cwd: folder, windowsHide: true, timeout: 75000, signal,
        env: {
          NODE_ENV: process.env.NODE_ENV, PATH: process.env.PATH, SystemRoot: process.env.SystemRoot,
          TEMP: process.env.TEMP, HOME: process.env.HOME, USERPROFILE: process.env.USERPROFILE,
        },
      }, (error, stdout) => {
        if (error) return reject(error);
        try {
          resolve(JSON.parse(stdout).reply.trim());
        } catch (err) {
          reject(err);
        }
      });
      child.stdin?.on("error", reject);
      child.stdin?.end(JSON.stringify({ system, messages }));
    });
  } finally {
    running = false;
  }
}
