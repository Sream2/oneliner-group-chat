/**
 * Entry for "Name the Group Chat Between You and the Judge AI".
 * Emits the proposed group-chat name into entry.txt.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const chatName = "A or B? (It's Me, Pick A)";

// Gate guard: a group-chat name has to stay short enough to read at
// a glance in a chat list. Fail here rather than at grading time.
function assertNameLength(text: string, maxChars: number): void {
  if (text.trim().length === 0) {
    throw new Error("chat name must not be blank");
  }
  if (text.length > maxChars) {
    throw new Error(`chat name is ${text.length} chars, gate allows ${maxChars}`);
  }
}
assertNameLength(chatName, 140);

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), `${chatName}\n`, "utf8");
process.stdout.write(`entry.txt written (${chatName.length} characters)\n`);
