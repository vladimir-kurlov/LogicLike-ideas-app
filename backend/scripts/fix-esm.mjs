import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const ROOT = join(process.cwd(), 'dist');

function processFile(filePath) {
  const source = readFileSync(filePath, 'utf8');
  // Append .js to extensionless relative imports/exports: import x from './foo' -> './foo.js'
  const rewritten = source.replace(/(from\s+['"]\.\.?\/[^'"\n]+)(['"];?)/g, (m, p1, p2) => {
    // Skip if already has extension
    const lastSegment = p1.split('/').pop();
    if (lastSegment && /\.[a-zA-Z0-9]+$/.test(lastSegment)) return m;
    return `${p1}.js${p2}`;
  });
  if (rewritten !== source) writeFileSync(filePath, rewritten, 'utf8');
}

function walk(dir) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) walk(full);
    else if (st.isFile() && extname(full) === '.js') processFile(full);
  }
}

walk(ROOT);
console.log('ESM fix: appended .js to extensionless relative imports in dist');


