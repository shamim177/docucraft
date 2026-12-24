#!/usr/bin/env node
import fs from 'node:fs';
const file = process.argv[2];
if (!file) { console.error('Usage: node validate-plan.mjs path/to/edit-plan.json'); process.exit(2); }
let plan;
try { plan = JSON.parse(fs.readFileSync(file, 'utf8')); }
catch (e) { console.error(`Invalid JSON: ${e.message}`); process.exit(1); }
const errors = [];
if (!plan.project) errors.push('Missing project object.');
if (!Array.isArray(plan.sources)) errors.push('sources must be an array.');
if (!Array.isArray(plan.scenes)) errors.push('scenes must be an array.');
const ids = new Set((plan.sources ?? []).map(s => s.id));
for (const [i, scene] of (plan.scenes ?? []).entries()) {
  if (!scene.id) errors.push(`Scene ${i}: missing id.`);
  for (const seg of scene.source_segments ?? []) {
    if (!ids.has(seg.source_id)) errors.push(`Scene ${scene.id}: unknown source ${seg.source_id}.`);
    if (!(Number.isFinite(seg.in) && Number.isFinite(seg.out) && seg.in >= 0 && seg.out > seg.in))
      errors.push(`Scene ${scene.id}: invalid source in/out for ${seg.source_id}.`);
    const source = (plan.sources ?? []).find(s => s.id === seg.source_id);
    if (source && Number.isFinite(source.duration_seconds) && seg.out > source.duration_seconds)
      errors.push(`Scene ${scene.id}: out point exceeds duration of ${seg.source_id}.`);
  }
  for (const a of scene.audio_segments ?? []) {
    if (!ids.has(a.source_id)) errors.push(`Scene ${scene.id}: unknown audio source ${a.source_id}.`);
  }
}
if (errors.length) { console.error(errors.map(x => `ERROR: ${x}`).join('\n')); process.exit(1); }
console.log(`Basic structural validation passed: ${(plan.scenes ?? []).length} scenes, ${(plan.sources ?? []).length} sources.`);
console.log('This validator does not verify factual claims, asset rights, visual quality, or renderer compatibility.');
