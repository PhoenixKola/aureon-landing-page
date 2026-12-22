import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync,existsSync,statSync} from 'node:fs';
const read=p=>readFileSync(p,'utf8');
// Transpile with the project's own TypeScript so this runs on every supported Node (no type-stripping flag needed).
const load=async p=>{
 const ts=(await import('typescript')).default;
 const js=ts.transpileModule(read(p),{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText;
 return import('data:text/javascript;base64,'+Buffer.from(js).toString('base64'));
};
const shape=v=>Array.isArray(v)?v.map(shape):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,shape(v[k])])):v===null?null:typeof v;
const strings=(v,acc=[])=>{if(typeof v==='string')acc.push(v);else if(v&&typeof v==='object')Object.values(v).forEach(x=>strings(x,acc));return acc};

test('true React and Next.js TypeScript source is present',()=>{
 const p=JSON.parse(read('package.json'));assert.ok(p.dependencies.react);assert.ok(p.dependencies.next);assert.ok(p.devDependencies.typescript);
 assert.ok(existsSync('src/components/HomePage.tsx'));assert.ok(existsSync('src/components/hero/Hero.tsx'));assert.ok(existsSync('app/(en)/page.tsx'));
});
test('dependencies are pinned to exact versions',()=>{
 const p=JSON.parse(read('package.json'));
 for(const [name,v] of Object.entries({...p.dependencies,...p.devDependencies}))assert.match(v,/^\d+\.\d+\.\d+$/,name);
 assert.ok(existsSync('package-lock.json'));
});
test('every hero still exists and stays lightweight',()=>{
 for(const t of ['dark','light'])for(const s of ['desktop','mobile'])assert.ok(statSync(`public/assets/hero/gym-${s}-${t}.webp`).size<260_000,`${s}-${t}`);
});
test('every scene image ships in both themes and both sizes',()=>{
 for(const s of ['plates','bench','trainer','entrance','ceiling'])for(const t of ['dark','light'])for(const size of ['','-720'])assert.ok(existsSync(`public/assets/scenes/${s}-${t}${size}.webp`),`${s}-${t}${size}`);
});
test('the stylesheet entry imports every file in app/styles, once',()=>{
 const imported=[...read('app/globals.css').matchAll(/@import '\.\/styles\/([\w-]+\.css)'/g)].map(m=>m[1]);
 assert.deepEqual([...imported].sort(),readdirSync('app/styles').sort());
});
test('general copy is complete and parallel in EN/SQ/IT',async()=>{
 const {dictionaries:dictionary}=await load('src/content/dictionary.ts');
 assert.deepEqual(Object.keys(dictionary).sort(),['en','it','sq']);
 for(const l of ['sq','it'])assert.deepEqual(shape(dictionary[l]),shape(dictionary.en),l);
 for(const l of ['en','sq','it'])for(const s of strings(dictionary[l]))assert.ok(s.trim().length>0,`${l} empty string`);
});
test('no unsafe generic app destination',()=>{
 const conf=read('src/config/site.ts');assert.ok(conf.includes('verifiedHttpsUrl'));
 assert.ok(!conf.includes("'https://app.aureon.com'"));
});

test('sections 02–04 copy is complete and parallel in EN/SQ/IT',async()=>{
 const {sections}=await load('src/content/sections.ts');
 assert.deepEqual(shape(sections.sq),shape(sections.en));
 assert.deepEqual(shape(sections.it),shape(sections.en));
 for(const l of ['en','sq','it'])for(const s of strings(sections[l]))assert.ok(s.trim().length>0,`${l} empty string`);
 // Albanian/Italian must not fall back to English sentences (short product nouns like CRM/Dashboard/Staff are shared).
 const en=new Set(strings(sections.en).filter(s=>(s.match(/\p{L}{3,}/gu)||[]).length>=3));
 for(const l of ['sq','it'])for(const s of strings(sections[l]))assert.ok(!en.has(s),`${l} untranslated: ${s}`);
 assert.equal(sections.en.s03.roles.length,3);assert.equal(sections.en.s04.moments.length,5);
});

test('footer carries the exact Nivello credit, safely linked',()=>{
 const f=read('src/components/SiteFooter.tsx');
 assert.match(f,/Realizzato con <span aria-hidden="true">⚡️<\/span> da\{' '\}/);
 assert.match(f,/<a href="https:\/\/www\.nivello\.it" target="_blank" rel="noopener noreferrer">Nivello<\/a>/);
 assert.ok(!/className="[^"]*(text-sm|text-paper|font-extrabold|hover:text-amber)/.test(f),'no dead Tailwind classes');
});
test('closing CTA never fakes an app link',()=>{
 const cta=read('src/components/sections/FinalCta.tsx');const home=read('src/components/HomePage.tsx');
 assert.match(home,/<FinalCta c=\{x\.s06\} appEntryUrl=\{site\.appEntryUrl\}\/>/);
 assert.match(cta,/appEntryUrl\s*\n?\s*\?/);
 assert.ok(cta.includes('href="#platform"'));
 assert.ok(!/https?:\/\//.test(cta),'no hard-coded destinations');
});

test('unmatched URLs use a routing-level 404, legal routes are static',()=>{
 assert.match(read('next.config.ts'),/globalNotFound: true/);
 assert.ok(existsSync('app/global-not-found.tsx'));
 for(const dir of ['app/(en)/[slug]','app/(sq)/sq/[slug]','app/(it)/it/[slug]'])assert.ok(!existsSync(dir),dir);
 for(const base of ['app/(en)','app/(sq)/sq','app/(it)/it'])for(const s of ['privacy','terms','imprint','disclaimer','cookies'])assert.ok(existsSync(`${base}/${s}/page.tsx`),`${base}/${s}`);
 const nf=read('src/components/NotFoundPage.tsx');assert.ok(nf.includes('NF_LOCALE'));
 assert.match(read('app/global-not-found.tsx'),/robots: \{index: false/);
});
test('hosting configs keep a real 404 and a CSP the export can run under',()=>{
 const ht=read('infra/apache/.htaccess');const ng=read('infra/nginx/aureon-site.conf.example');
 assert.match(ht,/ErrorDocument 404 \/404\.html/);assert.match(ng,/error_page 404 \/404\.html/);
 for(const c of [ht,ng])assert.match(c,/script-src 'self' 'unsafe-inline'/);
});
