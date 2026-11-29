import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
import {readFile,writeFile,mkdir,rm,stat,rename,mkdtemp} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join,basename} from 'node:path';
import {webcrypto} from 'node:crypto';
import {TextEncoder} from 'node:util';

// Ejecuta exactamente el controlador que instala/restaura el archivo Modelar.html.
// El JSON de proyecto se coloca como centinela dentro de una carpeta temporal real.
const source=readFileSync('Modelar.html','utf8');
const currentVersion=source.match(/<meta name="modelar-build" content="([^"]+)"/)?.[1];
assert(currentVersion,'Falta número de versión en HTML actual');
const script=source.match(/<script id="modelarIndependentInstaller">([\s\S]*?)<\/script>/)?.[1];
assert(script,'Instalador independiente ausente');
const oldHtml='<!DOCTYPE html><html><head><meta name="modelar-build" content="4.0.21.19"></head><body>MODELAR anterior</body></html>';
const newHtml=source;
const sha=async text=>[...new Uint8Array(await webcrypto.subtle.digest('SHA-256',new TextEncoder().encode(text)))].map(x=>x.toString(16).padStart(2,'0')).join('');
const dirPath=await mkdtemp(join(tmpdir(),'modelar-f3-updater-'));
const projectPath=join(dirPath,'Modelar_proyecto.modelar.json');
const newFile=join(dirPath,'Modelar.html');
const protectedProject=JSON.stringify({app:'Modelar',scenes:[{id:'prueba'}],library:[{id:'biblio'}],worlds:[{id:'mundo'}],saveId:'original-alto-valor'});
await writeFile(projectPath,protectedProject);
await writeFile(newFile,oldHtml);
let blockNextHtml=false,granted=true,changedNames=[];
const known=new Set(['Modelar.html','.modelar-update-rollback.html','.modelar-actualizacion-pendiente.json']);
const dir={
 name:basename(dirPath),
 async queryPermission(){return granted?'granted':'denied'},
 async requestPermission(){return granted?'granted':'denied'},
 async removeEntry(name){if(!known.has(name))throw Error('Intento de eliminar archivo no permitido '+name);changedNames.push('delete:'+name);await rm(join(dirPath,name));},
 async getFileHandle(name,option={}){
  if(!known.has(name))throw Error('Intento de acceso a archivo no permitido '+name);
  const path=join(dirPath,name);
  if(!option.create){try{await stat(path)}catch(e){if(e.code==='ENOENT'){e.name='NotFoundError'}throw e}}
  return {
   async getFile(){const value=await readFile(path);const blob=new Blob([value]);return blob},
   async createWritable(){
    const temp=path+'.writing';
    return {
     async write(data){
      if(blockNextHtml&&name==='Modelar.html'){blockNextHtml=false;throw Error('Fallo de escritura HTML simulado')}
      const bytes=typeof data==='string'?data:data instanceof Blob?new Uint8Array(await data.arrayBuffer()):data;
      await writeFile(temp,bytes);
     },
     async close(){await rename(temp,path);changedNames.push('write:'+name)},
     async abort(){await rm(temp,{force:true})}
    };
   }
  };
 }
};
const nodes=new Map();
function node(id){if(!nodes.has(id)){const listeners={};nodes.set(id,{
 id,disabled:false,open:false,innerText:'',textContent:'',value:0,style:{setProperty(){}},
 classList:{add(){},remove(){},toggle(){}},
 addEventListener(name,fn){listeners[name]=fn},
 showModal(){this.open=true},close(){this.open=false},
 click(){listeners.click?.()},
 });}return nodes.get(id)}
const dom={getElementById:node,querySelector(selector){if(selector==='meta[name="modelar-build"]')return {content:currentVersion};return null},body:{classList:{add(){},remove(){}}}};
const loc={protocol:'file:',pathname:'/'+dir.name+'/Modelar.html'};
const window={};
const context={window,document:dom,location:loc,Blob,TextEncoder,crypto:webcrypto,console,setTimeout,clearTimeout};
vm.runInNewContext(script,vm.createContext(context),{filename:'modelarIndependentInstaller'});
const api=window.ModelarRecovery;
assert(api?.install&&api?.rollback&&api?.finalizePending&&api?.validate,'API de recuperación incompleta');
const candidate={html:newHtml,version:currentVersion,hash:await sha(newHtml)};
let count=0;
function pass(name){count++;console.log('PASS F3-UPD-'+String(count).padStart(2,'0')+' '+name)}
async function invariant(){
 assert.equal(await readFile(projectPath,'utf8'),protectedProject,'El actualizador modificó el proyecto');
 assert(!changedNames.some(x=>x.includes('Modelar_proyecto.modelar.json')),'Se tocó el JSON protegido');
}
try{
 // Debe escribir respaldo ANTES de instalar; conservar marcador hasta arranque certificado.
 const first=await api.install({directory:dir,candidate});
 assert.equal(first.pending,true);assert.equal(first.version,currentVersion);
 assert.equal(await readFile(newFile,'utf8'),newHtml);
 assert.equal(await readFile(join(dirPath,'.modelar-update-rollback.html'),'utf8'),oldHtml);
 assert((await api.readPending(dir)).version===currentVersion);
 await invariant();pass('Instalación escribe HTML y conserva respaldo y marcador');
 // Instalación pendiente bloquea otra instalación.
 await assert.rejects(()=>api.install({directory:dir,candidate}),/pendiente/);
 assert.equal(await readFile(newFile,'utf8'),newHtml);
 await invariant();pass('Doble instalación bloqueada');
 // Reversión restaura exactamente el HTML anterior.
 await api.rollback(dir);
 assert.equal(await readFile(newFile,'utf8'),oldHtml);
 assert.equal(await api.readPending(dir),null);
 await invariant();pass('Reversión exacta a versión anterior');
 // Fallo de escritura después del respaldo debe restaurar el HTML original.
 blockNextHtml=true;
 await assert.rejects(()=>api.install({directory:dir,candidate}),/Fallo de escritura HTML simulado/);
 assert.equal(await readFile(newFile,'utf8'),oldHtml);
 assert.equal(await api.readPending(dir),null);
 await invariant();pass('Escritura interrumpida activa restauración automática');
 // Permiso denegado no toca ningún archivo.
 granted=false;
 await assert.rejects(()=>api.install({directory:dir,candidate}),/autorizada/);
 assert.equal(await readFile(newFile,'utf8'),oldHtml);
 await invariant();granted=true;pass('Permiso denegado conserva instalación y proyecto');
 // Arranque incompleto no libera respaldo.
 await api.install({directory:dir,candidate});
 window.__modelarBootComplete=false;
 let finish=await api.finalizePending(dir);
 assert.equal(finish.pending,true);
 assert.equal(await readFile(join(dirPath,'.modelar-update-rollback.html'),'utf8'),oldHtml);
 await invariant();pass('Arranque no confirmado mantiene respaldo de reversión');
 // Arranque exitoso desde la carpeta y hash correcto permite finalizar.
 window.__modelarBootComplete=true;
 finish=await api.finalizePending(dir);
 assert.equal(finish.verified,true);
 assert.equal(finish.pending,false);
 assert.equal(await api.readPending(dir),null);
 assert.equal(await readFile(newFile,'utf8'),newHtml);
 await invariant();pass('Arranque y SHA confirmados finalizan sin tocar JSON de proyecto');
 console.log('F3_UPDATER_REAL_DISK_TEST_PASSED='+count);
} finally {await rm(dirPath,{recursive:true,force:true})}
