import { copyFileSync, mkdirSync } from 'node:fs';

mkdirSync('src/assets/fonts', { recursive: true });
copyFileSync('node_modules/@fontsource/space-grotesk/files/space-grotesk-latin-700-normal.woff2', 'src/assets/fonts/space-grotesk-700.woff2');
copyFileSync('node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2', 'src/assets/fonts/inter-var.woff2');
console.log('fonts copied');
