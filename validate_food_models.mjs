import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const catalog=JSON.parse(await readFile(path.join(root,'data/model-catalog.json'),'utf8'));
assert.equal(catalog.models.length,20,'Expected 20 3D models');
const app=await readFile(path.join(root,'app.js'),'utf8');
const productModels=[...app.matchAll(/model:'(models\/[^']+\.glb)'/g)].map(match=>match[1]);
assert.equal(productModels.length,12,'All 12 menu products need a model URL');
for(const model of catalog.models){
  const bytes=await readFile(path.join(root,model.url));
  assert.equal(bytes.toString('ascii',0,4),'glTF',`${model.url} has a valid GLB signature`);
  assert.equal(bytes.readUInt32LE(4),2,`${model.url} is GLB 2.0`);
  assert.equal(bytes.readUInt32LE(8),bytes.length,`${model.url} declares its full file size`);
  const jsonLength=bytes.readUInt32LE(12),jsonType=bytes.readUInt32LE(16);
  assert.equal(jsonType,0x4e4f534a,`${model.url} starts with a JSON chunk`);
  const gltf=JSON.parse(bytes.toString('utf8',20,20+jsonLength));
  assert.ok(gltf.meshes.length>0,`${model.url} has real mesh geometry`);
  assert.ok(gltf.materials.length>0,`${model.url} has PBR materials`);
  assert.ok(gltf.scenes[0].nodes.length>0,`${model.url} has a scene`);
  assert.ok(model.arEnabled,`${model.id} has AR enabled in the catalog`);
}
for(const model of productModels)assert.ok(catalog.models.some(item=>item.url===model),`${model} is listed in the catalog`);
console.log(`Validated ${catalog.models.length} GLBs, PBR geometry, menu associations, and AR catalog metadata.`);
