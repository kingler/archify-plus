import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { stageSkillDistribution } from './stage-skill-distribution.mjs';

const pages = new Set(['index.html', 'gallery.html', 'guide.html', 'start.html']);

export function stagePublic(repo, target) {
  const files = execFileSync('git', ['ls-files', '-z', '--', 'docs/', 'website/public/'], { cwd: repo, encoding: 'utf8' }).split('\0').filter(Boolean);
  fs.rmSync(target, { recursive: true, force: true });
  fs.mkdirSync(target, { recursive: true });
  for (const file of files) {
    const isDocs = file.startsWith('docs/');
    const relative = file.slice(isDocs ? 'docs/'.length : 'website/public/'.length);
    if (pages.has(relative)) {
      if (!isDocs) throw new Error(`Public asset shadows an Astro page: ${file}`);
      continue;
    }
    // Validate every ancestor too: a tracked directory may have been replaced by a symlink locally.
    let source = repo;
    for (const segment of file.split('/')) {
      source = path.join(source, segment);
      if (fs.lstatSync(source).isSymbolicLink()) throw new Error(`Refusing public asset symlink: ${file}`);
    }
    const output = path.join(target, relative);
    if (fs.existsSync(output)) throw new Error(`Duplicate public URL: ${relative}`);
    fs.mkdirSync(path.dirname(output), { recursive: true });
    fs.copyFileSync(source, output);
  }
}

// The Enterprise Studio is a generated, self-contained page inside the Skill
// package. The site serves that exact tracked file; it is not copied into docs/.
export function stageEnterpriseStudio(repo, target) {
  const source = 'archify/enterprise/studio.html';
  const tracked = execFileSync('git', ['ls-files', '-z', '--', source], { cwd: repo, encoding: 'utf8' }).split('\0').filter(Boolean);
  if (tracked.length !== 1) throw new Error(`Enterprise Studio must be a tracked file: ${source}`);
  let current = repo;
  for (const segment of source.split('/')) {
    current = path.join(current, segment);
    if (fs.lstatSync(current).isSymbolicLink()) throw new Error(`Refusing public asset symlink: ${source}`);
  }
  const output = path.join(target, 'enterprise-studio.html');
  if (fs.existsSync(output)) throw new Error('Duplicate public URL: enterprise-studio.html');
  fs.copyFileSync(current, output);
}

// Render every view of the bundled example model with the Skill's own renderer,
// once per site theme, so the page shows exactly what the Skill draws.
export const ENTERPRISE_DIAGRAM_THEMES = ['light', 'dark'];
export async function stageEnterpriseDiagrams(repo, target) {
  const sources = ['archify/enterprise/lib/render.mjs', 'archify/enterprise/examples/order-to-cash.enterprise.json'];
  for (const source of sources) {
    const tracked = execFileSync('git', ['ls-files', '-z', '--', source], { cwd: repo, encoding: 'utf8' }).split('\0').filter(Boolean);
    if (tracked.length !== 1) throw new Error(`Enterprise diagram source must be a tracked file: ${source}`);
  }
  const directory = path.join(target, 'assets/enterprise');
  if (fs.existsSync(directory)) throw new Error('Public assets collide with generated Enterprise diagrams');
  fs.mkdirSync(directory, { recursive: true });
  const { renderView } = await import(pathToFileURL(path.join(repo, sources[0])).href);
  const model = JSON.parse(fs.readFileSync(path.join(repo, sources[1]), 'utf8'));
  for (const view of model.views) {
    for (const theme of ENTERPRISE_DIAGRAM_THEMES) {
      fs.writeFileSync(path.join(directory, `${view.id}-${theme}.svg`), `${renderView(model, view.id, { theme }).svg}\n`);
    }
  }
  return model.views.map(view => view.id);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const root = fileURLToPath(new URL('../', import.meta.url));
  stagePublic(path.resolve(root, '..'), path.join(root, '.public'));
  stageSkillDistribution(path.resolve(root, '..'), path.join(root, '.public'));
  stageEnterpriseStudio(path.resolve(root, '..'), path.join(root, '.public'));
  await stageEnterpriseDiagrams(path.resolve(root, '..'), path.join(root, '.public'));
  console.log('Staged tracked public URLs; four pages are rendered by Astro.');
}
