import { cpSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';

const output = process.argv[2] || '_site';
mkdirSync(output, { recursive: true });
cpSync('web', output, { recursive: true });
const versions = new Map(['assets/js/app.js', 'assets/js/config.js', 'assets/css/styles.css'].map(file => [
  file, createHash('sha256').update(readFileSync(join(output, file))).digest('hex').slice(0, 12)
]));
for (const file of readdirSync(output).filter(file => file.endsWith('.html'))) {
  const path = join(output, file);
  let html = readFileSync(path, 'utf8');
  for (const [asset, version] of versions) {
    html = html.replaceAll(new RegExp(asset.replaceAll('.', '\\.') + '(?:\\?v=[^"\\s]*)?', 'g'), `${asset}?v=${version}`);
  }
  writeFileSync(path, html);
}
writeFileSync(join(output, '.nojekyll'), '');
