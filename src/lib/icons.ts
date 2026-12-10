import fs from 'node:fs';
import path from 'node:path';

const nm = path.resolve(process.cwd(), 'node_modules');
const siColors: Record<string, string> = { progress: '#5CE500' };

function scopeIds(svg: string, prefix: string) {
  const ids = [...svg.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  for (const id of ids) {
    const esc = id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    svg = svg
      .replace(new RegExp(`id="${esc}"`, 'g'), `id="${prefix}-${id}"`)
      .replace(new RegExp(`url\\(#${esc}\\)`, 'g'), `url(#${prefix}-${id})`)
      .replace(new RegExp(`href="#${esc}"`, 'g'), `href="#${prefix}-${id}"`);
  }
  return svg;
}

export function brandIcon(key: string, color?: string): string {
  let svg = '';
  if (key.startsWith('file:')) {
    svg = fs.readFileSync(path.resolve(process.cwd(), 'src/assets/icons', `${key.slice(5)}.svg`), 'utf8');
  } else if (key.startsWith('lh:')) {
    svg = fs.readFileSync(path.join(nm, '@lobehub/icons-static-svg/icons', `${key.slice(3)}.svg`), 'utf8');
  } else if (key.startsWith('si:')) {
    const n = key.slice(3);
    svg = fs.readFileSync(path.join(nm, 'simple-icons/icons', `${n}.svg`), 'utf8')
      .replace('<path ', `<path fill="${color ?? siColors[n] ?? 'currentColor'}" `);
  } else {
    const dir = path.join(nm, 'devicon/icons', key);
    const pick = [`${key}-original.svg`, `${key}-plain.svg`, `${key}-original-wordmark.svg`, `${key}-plain-wordmark.svg`]
      .find((f) => fs.existsSync(path.join(dir, f)));
    if (!pick) return '';
    svg = fs.readFileSync(path.join(dir, pick), 'utf8');
  }
  svg = svg.replace(/<\?xml[^>]*>/, '').replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<title>[\s\S]*?<\/title>/g, '')
    .replace(/<svg[^>]*>/, (tag) => tag.replace(/\s(width|height|style)="[^"]*"/g, ''))
    .replace('<svg', '<svg aria-hidden="true" focusable="false"');
  return scopeIds(svg, `i-${key.replace(/[^a-z0-9]/gi, '')}${color ? 'c' : ''}`);
}
