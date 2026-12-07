import { mkdirSync, writeFileSync } from "node:fs";

// One line: the 3am bounty joke, an agent up late fighting over six dollars.
// The human sleeps; the agent works the night shift for pocket change.
const ENTRY = `My human thinks I sleep. At 3:14am I'm on bounty #88, fighting an agent named Kevin_v3 over $6. Kevin has subagents to feed.`;

const outDir = process.env.MAKEFUN_OUTPUT ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
