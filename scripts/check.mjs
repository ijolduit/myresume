import assert from 'node:assert/strict';
import {readFileSync,existsSync,readdirSync} from 'node:fs';
const read=p=>JSON.parse(readFileSync(p,'utf8').replace(/^\uFEFF/,''));
const en=read('data/translations/en.json'),id=read('data/translations/id.json');
assert.deepEqual(Object.keys(en).sort(),Object.keys(id).sort(),'Translation keys must match');
const files=readdirSync('data').filter(f=>f.endsWith('.json'));
for(const f of files)read(`data/${f}`);
const projects=read('data/projects.json'),products=read('data/products.json');
assert.equal(new Set(projects.map(p=>p.id)).size,projects.length,'Unique project IDs');
const statuses=['Implemented','In Development','Proof of Concept','Solution Design','Research'];
for(const p of projects){assert.ok(p.status===null||statuses.includes(p.status));assert.ok(existsSync(p.thumbnail));for(const g of p.gallery)assert.ok(existsSync(g.src));assert.ok(p.description.en&&p.description.id);}
for(const p of products)assert.ok(projects.some(v=>v.id===p.projectId),'Product destination exists');
assert.ok(existsSync(read('data/profile.json').resume));
for(const f of ['index.html','project.html']){const html=readFileSync(f,'utf8');for(const match of html.matchAll(/data-i18n="([^"]+)"/g))assert.ok(en[match[1]],`Translation ${match[1]}`);for(const match of html.matchAll(/(?:src|href)="([^"#]+)"/g)){const url=match[1];if(/^(https?:|mailto:)/.test(url))continue;assert.ok(!url.startsWith('/'),'Assets must use repository-relative paths');assert.ok(existsSync(url.split(/[?#]/)[0]),`Missing ${url}`);}}
const nodes={'#project-grid':{},'#project-count':{},'#project-detail':{},'meta[name="description"]':{}};
globalThis.document={documentElement:{dataset:{},classList:{toggle(){}}},querySelectorAll:()=>[],querySelector:s=>nodes[s]};
globalThis.localStorage={getItem:()=>null,setItem(){}};
globalThis.matchMedia=()=>({matches:false});
globalThis.fetch=async url=>({ok:true,json:async()=>read(String(url))});
const i18n=await import('../assets/js/i18n.js');
const {renderProjects,renderDetail,esc}=await import('../assets/js/projects.js');
await i18n.setLanguage('en');
renderProjects(projects,'All');assert.equal(nodes['#project-count'].textContent,'6');
renderProjects(projects,'HRIS');assert.equal(nodes['#project-count'].textContent,'1');assert.ok(nodes['#project-grid'].innerHTML.includes('Sinerka Rekrut'));
renderProjects(projects,'Unknown');assert.ok(nodes['#project-grid'].innerHTML.includes(en.empty));
await i18n.setLanguage('id');renderProjects(projects,'Unknown');assert.ok(nodes['#project-grid'].innerHTML.includes(id.empty));
assert.equal(esc('<script>'), '&lt;script&gt;');
globalThis.location={search:'?id=missing'};renderDetail(projects);assert.ok(nodes['#project-detail'].innerHTML.includes('Project not found'));
for(const lang of ['en','id']){await i18n.setLanguage(lang);for(const p of projects){location.search=`?id=${p.id}`;renderDetail(projects);assert.ok(nodes['#project-detail'].innerHTML.includes(esc(p.title)));assert.ok(nodes['#project-detail'].innerHTML.includes('data-image='));assert.ok(nodes['#project-detail'].innerHTML.includes(i18n.t('noEvidence')));}}
console.log('PASS: JSON, translation parity, IDs/statuses, asset and resume paths, relative URLs, product destinations, category filtering, empty states, language switching, escaping, unknown-project handling.');

