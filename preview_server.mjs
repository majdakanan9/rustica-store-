import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.png':'image/png','.glb':'model/gltf-binary','.md':'text/markdown; charset=utf-8'};

export function createPreviewServer(){
  return createServer(async(req,res)=>{
    try{
      const url=new URL(req.url,'http://localhost');
      const pathname=decodeURIComponent(url.pathname);
      const file=path.resolve(root,`.${pathname==='/'?'/index.html':pathname}`);
      if(file!==root&&!file.startsWith(root+path.sep)){res.writeHead(403).end('Forbidden');return}
      const info=await stat(file);
      if(!info.isFile()){res.writeHead(404).end('Not found');return}
      res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream','Content-Length':info.size,'Cache-Control':'no-cache'});
      res.end(await readFile(file));
    }catch{res.writeHead(404).end('Not found')}
  });
}

export async function startPreviewServer({port=0,host='127.0.0.1'}={}){
  const server=createPreviewServer();
  await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(port,host,resolve)});
  return {server,host,port:server.address().port,url:`http://${host}:${server.address().port}/`};
}

if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const running=await startPreviewServer();
  console.log(`Majd Store preview: ${running.url}`);
  console.log('Keep this process running while you browse.');
}
