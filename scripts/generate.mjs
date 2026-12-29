#!/usr/bin/env node
// Usage: node scripts/generate.mjs <username> [output.svg] [theme] [accent-hex]
//        node scripts/generate.mjs --typing "Line one;Line two" [output.svg]
import { writeFileSync } from 'node:fs';
import { fetchStats, renderCard, renderTyping } from '../lib/card.js';
const [a, out = 'assets/card.svg', theme = 'dark', accent] = process.argv.slice(2);
if (!a) { console.error('username required'); process.exit(1); }
const svg = a === '--typing'
  ? renderTyping(String(process.argv[3] || 'Hello, world!').split(';'))
  : renderCard(await fetchStats(a, process.env.GITHUB_TOKEN), { theme, accent: accent ? '#' + accent : undefined });
writeFileSync(a === '--typing' ? (process.argv[4] || 'assets/typing.svg') : out, svg);
console.log('wrote card for', a);
