import assert from 'node:assert/strict';
import { startPreviewServer } from './preview_server.mjs';

const {server,url,port}=await startPreviewServer();
try{
  const page=await fetch(url);
  assert.equal(page.status,200,'homepage is served');
  assert.match(await page.text(),/Majd Store/,'homepage contains the site');
  const model=await fetch(`${url}models/halloumi-salad.glb`);
  assert.equal(model.status,200,'GLB model is served');
  assert.equal(model.headers.get('content-type'),'model/gltf-binary','GLB MIME type is correct');
  assert.ok((await model.arrayBuffer()).byteLength>1000,'GLB response contains model bytes');
  console.log(`Local preview server passed on an automatically assigned port (${port}).`);
}finally{
  await new Promise((resolve,reject)=>server.close(error=>error?reject(error):resolve()));
}
