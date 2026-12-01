// Agent Builds a Game — make.fun entry (Node 22, standard library only).
//
// The entry itself is a post on X: a short video about an AI coding agent
// building a tiny Snake game from one prompt while you watch, posted natively
// from a public account. This program does the one job the grader needs: it
// copies POST.json (which names that post) from the repository root into
// /output/POST.json, where the gate reads it. Nothing else is scored here.
//
// Local check, the way the grader runs it:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });

const post = readFileSync(join(botDir, 'POST.json'), 'utf8');
const parsed = JSON.parse(post);
if (typeof parsed !== 'object' || parsed === null || typeof parsed.url !== 'string') {
  throw new Error('POST.json must be a JSON object with a url string');
}
if (!/^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[^/]+\/status\/\d+\/?$/.test(parsed.url)) {
  throw new Error(`POST.json url is not an X post address: ${parsed.url}`);
}

// Write the file's own bytes through, so /output/POST.json is byte for byte
// the repository's POST.json and the entry's two runs always agree.
writeFileSync(join(outputDir, 'POST.json'), post);
