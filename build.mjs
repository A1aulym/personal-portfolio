import { cpSync, mkdirSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';
const dist = resolve('dist');
rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });
for (const file of ['index.html','styles.css','translations.js','script.js','artwork.js']) cpSync(file, resolve(dist,file));
mkdirSync(resolve(dist,'assets'), {recursive:true});
cpSync('assets',resolve(dist,'assets'),{recursive:true});
console.log('Static release generated in dist/; no runtime dependencies.');
