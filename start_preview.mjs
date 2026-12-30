import { spawn } from 'node:child_process';
import { startPreviewServer } from './preview_server.mjs';

const running=await startPreviewServer();
console.log(`Majd Store is available at ${running.url}`);
console.log('Keep this window open while you browse.');
if(process.platform==='win32'){
  const browser=spawn('cmd.exe',['/c','start','',running.url],{detached:true,stdio:'ignore',windowsHide:true});
  browser.unref();
}else{
  const browser=spawn('xdg-open',[running.url],{detached:true,stdio:'ignore'});
  browser.unref();
}
