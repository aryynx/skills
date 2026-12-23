import fs from 'node:fs';
import path from 'node:path';

const root = path.join(import.meta.dirname, '..');
const skillDirs = [
  ...fs.readdirSync(root).filter((d) => d.startsWith('istmx-')),
  ...fs.readdirSync(path.join(root, 'istm-workflow')).map((d) => `istm-workflow/${d}`),
];
const errors = [];
const warnings = [];
const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true, recursive: true })
  .filter((e) => e.isFile()).map((e) => path.join(e.parentPath, e.name));

for (const dir of skillDirs) {
  const text = fs.readFileSync(path.join(root, dir, 'SKILL.md'), 'utf8').replace(/\r/g, '');
  const front = (text.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '') + '\nend:';
  const name = front.match(/^name:\s*(\S+)/m)?.[1];
  const desc = front.match(/^description:([\s\S]*?)\n[\w-]+:/m)?.[1].trim() ?? '';
  if (name !== path.basename(dir)) errors.push(`${dir}: name "${name}" does not match folder`);
  if (desc.length < 60 || desc.length > 1024) errors.push(`${dir}: description is ${desc.length} characters`);
  const lines = text.split('\n').length;
  if (lines > 500) warnings.push(`${dir}: SKILL.md is ${lines} lines (aim under 500)`);
  for (const file of walk(path.join(root, dir))) {
    const body = fs.readFileSync(file, 'utf8');
    const rel = path.relative(root, file);
    if (!body.trim()) errors.push(`${rel}: empty file`);
    if (/\.istm-context\/[\w<]|\/architect(?![a-z])/.test(body)) errors.push(`${rel}: points at a removed path or command`);
  }
  for (const [, ref] of text.matchAll(/`((?:references|scripts|templates|modes|sections)\/[\w./-]+\.\w+)`/g)) {
    if (!fs.existsSync(path.join(root, dir, ref))) errors.push(`${dir}: SKILL.md points at missing ${ref}`);
  }
}

warnings.forEach((w) => console.log(`warn  ${w}`));
errors.forEach((e) => console.log(`error ${e}`));
console.log(`${skillDirs.length} skills, ${errors.length} errors, ${warnings.length} warnings`);
process.exit(errors.length ? 1 : 0);
