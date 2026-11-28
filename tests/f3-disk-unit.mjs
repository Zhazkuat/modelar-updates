import assert from 'node:assert/strict';
import { readFile, writeFile, rename, rm, mkdtemp, stat } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const html=readFileSync('Modelar.html','utf8');
const core=html.match(/<script id="modelarFolderCore">([\s\S]*?)<\/script>/)?.[1];
assert(core,'Núcleo de carpeta madre ausente en Modelar.html');
const window={ModelarGameProjectCore:{fromRecord(record){if(record.gameProjects!==undefined&&!Array.isArray(record.gameProjects))throw Error('gameProjects inválido');return []}}};
vm.runInNewContext(core,{window,Blob,console});
const store=window.ModelarFolderStore,dirName=await mkdtemp(join(tmpdir(),'modelar-f3-physical-'));
let granted=true,injectWriteFailure=false,aborted=false;
function directory(){
 return {
  name:'MODELAR_PRUEBA',
  async queryPermission(){return granted?'granted':'denied'},
  async requestPermission(){return granted?'granted':'denied'},
  async getFileHandle(name,options={}){
   assert.equal(name,'Modelar_proyecto.modelar.json','No se permite modificar otros archivos');
   const path=join(dirName,name);
   let exists=true;try{await stat(path)}catch{exists=false}
   if(!exists&&!options.create){const e=new Error('No existe');e.name='NotFoundError';throw e}
   return {
    async getFile(){
     const data=await readFile(path);
     return {size:data.length,text:async()=>data.toString('utf8')};
    },
    async createWritable(){
     const tmp=path+'.f3-temporal';let written=false;
     return {
      async write(text){if(injectWriteFailure)throw Error('Fallo de escritura simulado');await writeFile(tmp,text,'utf8');written=true},
      async close(){if(!written)throw Error('Sin contenido');await rename(tmp,path)},
      async abort(){aborted=true;await rm(tmp,{force:true})}
     };
    }
   };
  }
 }
}
const record={app:'Modelar',saveId:'f3-write-001',
 model:{object:{type:'Group',uuid:'scene-uuid'}},
 scenes:[{id:'esc-001',name:'Modelo',kind:'modelado',snapshot:{model:{object:{type:'Group',uuid:'model-001'}}}}],
 library:[{id:'lib-001',name:'Elemento original'}],
 worlds:[{id:'world-001',name:'Entorno'}],gameProjects:[]};
const path=join(dirName,store.filename);let count=0;function pass(message){count++;console.log('PASS F3-FS-'+String(count).padStart(2,'0'),message)}
try{
 assert.equal(await store.read(directory()),null);pass('Sin proyecto no se inventan datos');
 await store.write(directory(),record,null);
 const savedBytes=await readFile(path,'utf8');assert.equal(JSON.parse(savedBytes).saveId,record.saveId);
 pass('Escritura física en carpeta temporal de Windows/Linux y confirmación exacta');
 const fresh=await store.read(directory());
 assert.equal(fresh.record.scenes[0].id,'esc-001');
 assert.equal(fresh.record.library[0].id,'lib-001');
 assert.equal(fresh.record.worlds[0].id,'world-001');
 pass('Reapertura desde identificador de carpeta nuevo, sin pérdida de escenas/Biblioteca/mundos');
 await assert.rejects(()=>store.write(directory(),{...record,saveId:'bad-stale'},null),/cambió/);
 assert.equal(await readFile(path,'utf8'),savedBytes);
 pass('Bloqueo de escritura obsoleta sin modificar archivo físico');
 granted=false;
 await assert.rejects(()=>store.write(directory(),{...record,saveId:'permission-denied'},record.saveId),/permiso/);
 assert.equal(await readFile(path,'utf8'),savedBytes);granted=true;
 pass('Permiso denegado: proyecto físico intacto');
 injectWriteFailure=true;
 await assert.rejects(()=>store.write(directory(),{...record,saveId:'disk-failure'},record.saveId),/Fallo de escritura/);
 assert(aborted);assert.equal(await readFile(path,'utf8'),savedBytes);injectWriteFailure=false;
 pass('Error en escritura aborta temporal y conserva archivo maestro');
 const external={...record,saveId:'f3-external-edit'};
 await writeFile(path,JSON.stringify(external),'utf8');
 const externalBytes=await readFile(path,'utf8');
 await assert.rejects(()=>store.write(directory(),{...record,saveId:'overwrite'},record.saveId),/cambió/);
 assert.equal(await readFile(path,'utf8'),externalBytes);
 pass('Cambio físico externo impide sobrescritura por una cola antigua');
 await writeFile(path,'{json-corrupto','utf8');
 const corruptBytes=await readFile(path,'utf8');
 await assert.rejects(()=>store.write(directory(),record,null),/no se puede leer/);
 assert.equal(await readFile(path,'utf8'),corruptBytes);
 pass('Proyecto ilegible se conserva y bloquea escritura');
 console.log('F3_WINDOWS_DISK_UNIT_PASSED='+count);
}finally{await rm(dirName,{recursive:true,force:true})}
