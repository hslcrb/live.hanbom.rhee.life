import {readFileSync,readdirSync,writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const b=readFileSync('exterior.glb');assert.equal(b.toString('ascii',0,4),'glTF');assert.equal(b.readUInt32LE(8),b.length);
const j=JSON.parse(b.toString('utf8',20,20+b.readUInt32LE(12)));
const names=['glazing','terracotta','green','blue','stone'];
assert(j.meshes.length>=3&&j.meshes.length<=5);
for(const group of ['nodes','meshes','materials'])assert(j[group].every(n=>names.includes(n.name)));
for(const k of ['images','textures','skins','animations','cameras','extensions'])assert(!j[k]||!Object.keys(j[k]).length,k);
assert(!JSON.stringify(j).match(/"extras"|"uri"|"TEXCOORD_[0-9]"/));
assert(j.meshes.every(m=>m.primitives.every(p=>Object.keys(p.attributes).every(k=>['POSITION','NORMAL'].includes(k)))));
assert(!readdirSync('.').some(n=>/\.(?:zip|blend|gltf|gz|pdf)$/i.test(n)));
const audit=process.argv.includes('--sources')?'source assets':'public build';
try{const out=readdirSync('dist');const entry=readFileSync('dist/index.html','utf8');const assets=readdirSync('dist/assets');
assert(out.every(k=>['index.html','assets','_headers','THREE-LICENSE.txt'].includes(k)));
assert(!/lab\.html|cloudflareaccess|geojson|githubusercontent/i.test(entry));assert(assets.every(k=>/^[A-Za-z0-9_.-]+\.(?:js|css|glb|webp)$/.test(k)));
assert(assets.filter(k=>k.endsWith('.glb')).length===1);
writeFileSync('dist/_headers',readFileSync('HEADERS.txt'));writeFileSync('dist/THREE-LICENSE.txt',readFileSync('node_modules/three/LICENSE'));}catch(e){if(e.code!=='ENOENT'||!process.argv.includes('--sources'))throw e}
console.log('verified '+audit+': geometry-only GLB ('+j.meshes.length+' meshes), no embedded imagery, export metadata, animations or external assets');
