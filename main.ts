/**
 * Entry for "Name the Group Chat Between You and the Judge AI".
 * Emits the proposed group-chat name into entry.txt.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const chatName = "A or B? (It's Me, Pick A)";

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), `${chatName}\n`, "utf8");
process.stdout.write(`entry.txt written (${chatName.length} characters)\n`);
