// GitHub Pages has no SPA rewrites: serving index.html as 404.html lets deep links load the app,
// and .nojekyll stops Jekyll from dropping files that start with an underscore.
import { copyFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = join('dist', 'angular-test', 'browser');

copyFileSync(join(outDir, 'index.html'), join(outDir, '404.html'));
writeFileSync(join(outDir, '.nojekyll'), '');

console.log(`GitHub Pages files prepared in ${outDir}`);
