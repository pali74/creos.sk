import fs from 'fs/promises';
import path from 'path';

async function getHighlighter() {
  const shiki = await import('shiki');
  // Use the same createHighlighter pattern as src/lib/highlight.ts
  if (typeof shiki.createHighlighter === 'function') {
    return shiki.createHighlighter({ themes: ['nord'], langs: [] });
  }
  // If createHighlighter isn't available, try getHighlighter as a lesser fallback
  if (typeof shiki.getHighlighter === 'function') {
    return shiki.getHighlighter({ theme: 'nord' });
  }
  throw new Error('Unsupported shiki API');
}

function decodeEntities(s) {
  return s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
}

async function processFile(file, highlighter) {
  let content = await fs.readFile(file, 'utf8');
  const preRe = /<pre\s+data-language="([^"]*)">([\s\S]*?)<\/pre>/g;
  let m;
  let changed = false;
  const parts = [];
  let lastIndex = 0;
  while ((m = preRe.exec(content))) {
    parts.push(content.slice(lastIndex, m.index));
    const lang = m[1] || 'text';
    const inner = decodeEntities(m[2] || '');
    const highlighted = highlighter.codeToHtml(inner, { lang });
    parts.push(highlighted);
    lastIndex = preRe.lastIndex;
    changed = true;
  }
  parts.push(content.slice(lastIndex));
  if (changed) {
    const out = parts.join('');
    await fs.writeFile(file, out, 'utf8');
  }
  return changed;
}

async function main() {
  const dist = path.join(process.cwd(), 'dist');
  try {
    const exists = await fs.stat(dist).then(() => true).catch(() => false);
    if (!exists) {
      console.error('dist directory not found');
      process.exit(1);
    }
    const highlighter = await getHighlighter();
    const changedFiles = [];
    async function walk(dir) {
      const entries = await fs.readdir(dir, { withFileTypes: true });
      for (const e of entries) {
        const p = path.join(dir, e.name);
        if (e.isDirectory()) await walk(p);
        else if (p.endsWith('.html')) {
          const changed = await processFile(p, highlighter);
          if (changed) changedFiles.push(p);
        }
      }
    }
    await walk(dist);
    if (changedFiles.length) {
      console.log('Updated files:');
      changedFiles.forEach(f => console.log(' -', f));
      process.exit(0);
    } else {
      console.log('No files needed processing');
      process.exit(0);
    }
  } catch (err) {
    console.error(err);
    process.exit(2);
  }
}

main();
