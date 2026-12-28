import { readFile, writeFile, cp, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const source = fileURLToPath(new URL('../bio/', import.meta.url));
const output = fileURLToPath(new URL('../public/bio/', import.meta.url));
const read = async name => (await readFile(join(source,name),'utf8')).replaceAll('\r\n','\n').trimEnd();
let html = await read('index.html');
for (const file of ['theme.css','dialogs.html','page.js']) {
  const marker = '<!-- '+file+' -->';
  if (!html.includes(marker)) throw Error('Missing '+marker);
  const content = await read(file);
  html = html.replace(marker, () => content);
}
const origin = (process.env.NEXT_PUBLIC_SITE_URL || process.env.SITE_URL)?.replace(/\/+$/, '');
if (origin) {
  const url = new URL(origin);
  if (!/^https?:$/.test(url.protocol) || url.search || url.hash) throw Error('Invalid SITE_URL');
  html = html.replaceAll('https://elazazel.github.io/ilyas-azelkhanov-portfolio/bio/', url.href.replace(/\/+$/, '')+'/bio/');
}
await mkdir(output,{recursive:true});
await cp(join(source,'assets'),output,{recursive:true});
await writeFile(join(output,'index.html'),html+'\n');
