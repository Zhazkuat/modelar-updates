import {readFileSync} from 'node:fs';
import {join,normalize} from 'node:path';

// Las rutas se sirven desde los paquetes npm exactamente versionados.
// No se modifica Modelar.html ni el importmap de producción.
export async function attachVendor(context){
 await context.route('https://cdn.jsdelivr.net/npm/**',async route=>{
  const url=new URL(route.request().url());
  const path=decodeURIComponent(url.pathname);
  let base,relative;
  if(path.startsWith('/npm/three@0.164.1/')){
   base='three';relative=path.slice('/npm/three@0.164.1/'.length);
  }else if(path.startsWith('/npm/@dimforge/rapier3d-compat@0.21.0/')){
   base=join('@dimforge','rapier3d-compat');relative=path.slice('/npm/@dimforge/rapier3d-compat@0.21.0/'.length);
  }else{
   console.error('DEPENDENCIA_NO_FIJADA '+path);
   return route.abort('failed');
  }
  if(!relative||relative.split('/').some(x=>x==='..'))return route.abort('failed');
  const file=join(process.cwd(),'node_modules',base,normalize(relative));
  try{
   const body=readFileSync(file);
   return route.fulfill({status:200,body,contentType:file.endsWith('.wasm')?'application/wasm':'text/javascript',headers:{'access-control-allow-origin':'*','cache-control':'no-store'}});
  }catch(error){
   console.error('DEPENDENCIA_FALTANTE '+file+' '+error.message);
   return route.abort('failed');
  }
 });
}
