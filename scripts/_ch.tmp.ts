import { tao as chapters } from '/home/claude/tao-site/src/data/tao.ts';
const ns = process.argv.slice(2).map(Number);
for (const c of (chapters as any[])) if (ns.includes(c.n)) console.log(`=== ${c.n}\n${c.en}\n---\n${c.he}\n`);
