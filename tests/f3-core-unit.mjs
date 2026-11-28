import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const html=readFileSync('Modelar.html','utf8');
const core=html.match(/<script id="modelarFolderCore">([\s\S]*?)<\/script>/);
assert(core,'No se encontró el núcleo de archivo físico');
const window={ModelarGameProjectCore:{fromRecord:r=>{
 if(r.gameProjects!==undefined&&!Array.isArray(r.gameProjects))throw Error('gameProjects inválido');
 return [];
}}};
vm.runInNewContext(core[1],{window,Blob,console});
const store=window.ModelarFolderStore;
assert.equal(store.filename,'Modelar_proyecto.modelar.json');
let text=null,granted=true;
const fileHandle={
 getFile:async()=>({size:text===null?0:new Blob([text]).size,text:async()=>text}),
 createWritable:async()=>({write:async value=>{text=String(value)},close:async()=>{},abort:async()=>{}})
};
const dir={
 queryPermission:async()=>granted?'granted':'denied',
 getFileHandle:async(name,opt)=>{
  assert.equal(name,store.filename);
  if(text===null&&!opt?.create){const e=new Error('No encontrado');e.name='NotFoundError';throw e}
  return fileHandle;
 }
};
const record={app:'Modelar',scenes:[],worlds:[],library:[],model:{object:{type:'Group',uuid:'CI'}},saveId:'f3-unidad-a'};
let passed=0;
const pass=(name)=>{passed++;console.log('PASS',name)};
assert.equal(await store.read(dir),null);
pass('F3-U01 lectura de carpeta vacía');
await store.write(dir,record,null);
assert.equal((await store.read(dir)).record.saveId,record.saveId);
pass('F3-U02 escritura y relectura exacta');
await assert.rejects(()=>store.write(dir,{...record,saveId:'cambio-externo'},null),/cambió/);
assert.equal((await store.read(dir)).record.saveId,record.saveId);
pass('F3-U03 rechazo de versión obsoleta y conservación de archivo');
granted=false;
await assert.rejects(()=>store.write(dir,{...record,saveId:'denegado'},record.saveId),/permiso/);
assert.equal((await store.read(dir)).record.saveId,record.saveId);
pass('F3-U04 permiso denegado no altera proyecto');
granted=true;
await assert.rejects(()=>store.write(dir,{...record,scenes:null},record.saveId),/no es válido/);
assert.equal((await store.read(dir)).record.saveId,record.saveId);
pass('F3-U05 registro inválido no altera proyecto');
console.log('F3_UNIDADES_APROBADAS='+passed);
