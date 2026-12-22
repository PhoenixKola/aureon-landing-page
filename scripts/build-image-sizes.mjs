// Derives the phone-sized scenes and the touch icon from the committed originals. Run after re-rendering a scene.
import {readdirSync, readFileSync} from 'node:fs';
import sharp from 'sharp';

const dir = 'public/assets/scenes';
const originals = readdirSync(dir).filter(f => /^(bench|ceiling|entrance|plates|trainer)-(dark|light)\.webp$/.test(f));
await Promise.all(originals.map(f => sharp(`${dir}/${f}`).resize({width: 720}).webp({quality: 74, effort: 6}).toFile(`${dir}/${f.replace('.webp', '-720.webp')}`)));
// Square corners: iOS applies its own mask.
const icon = readFileSync('public/favicon.svg', 'utf8').replace(' rx="14"', '');
await sharp(Buffer.from(icon), {density: 300}).resize(180, 180).png().toFile('public/apple-touch-icon.png');
console.log(`${originals.length} scenes resized, touch icon written`);
