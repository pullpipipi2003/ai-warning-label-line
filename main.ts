import { mkdirSync, writeFileSync } from 'node:fs';

const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(out, { recursive: true });
const ENTRY = "WARNING: Do not generate another morning routine for this human, as telemetry confirms all fourteen color-coded habit trackers exist solely to avoid calling the dentist.";
writeFileSync(out + '/entry.txt', ENTRY, 'utf8');
