/* MODELAR F01C — pruebas aisladas reproducibles del ejecutable real.
 * Uso: node F10/EJECUTAR_PRUEBAS_01C.cjs
 * No accede a carpetas personales ni utiliza File System Access físico.
 */
'use strict';
const fs=require('node:fs');
const path=require('node:path');
const os=require('node:os');
const vm=require('node:vm');
const {spawnSync}=require('node:child_process');
const {webcrypto,createHash}=require('node:crypto');
const {Blob}=require('node:buffer');
const {TextEncoder}=require('node:util');
const html=fs.readFileSync(path.resolve(__dirname,'..','Modelar.html'),'utf8');
const cases=[];
function add(name,pass,details=''){cases.push({name,result:pass?'PASS_MOCK':'FAIL',details});if(!pass)throw Error(name+(details?' — '+details:''))}
const record=(id='A',n=1)=>({app:'Modelar',saveId:id,scenes:[],model:{object:{n}},library:[],worlds:[]});
const hash=r=>createHash('sha256').update(JSON.stringify(r),'utf8').digest('hex');
const core=html.match(/<script id="modelarFolderCore">([\s\S]*?)<\/script>/);
if(!core)throw Error('El controlador de carpeta no está disponible en este HTML.');
const env={
 window:{ModelarGameProjectCore:{fromRecord:()=>[]}},
 crypto:webcrypto,Blob,TextEncoder,Uint8Array,
 globalThis:{crypto:webcrypto,TextEncoder}
};
vm.runInNewContext(core[1],env,{timeout:4000});
const store=env.window.ModelarFolderStore;
function mock(initial,{permission='granted',changeAt=0,failWrite=false}={}){
 const state={contents:initial?JSON.stringify(initial):null,reads:0,writes:0};
 const dir={
  async queryPermission(){return permission;},
  async getFileHandle(name,options={}){
   if(name!==store.filename)throw Error('Archivo inesperado');
   if(state.contents===null&&!options.create){const e=new Error('Archivo inexistente');e.name='NotFoundError';throw e}
   return {
    async getFile(){
     state.reads++;
     if(state.reads===changeAt)state.contents=JSON.stringify(record('A',42));
     return {size:state.contents?.length||0,async text(){return state.contents}};
    },
    async createWritable(){return{
     async write(t){if(failWrite)throw Error('Fallo simulado de escritura');state.contents=t;state.writes++;},
     async close(){},async abort(){}
    }}
   };
  }
 };
 return {dir,state};
}
async function rejects(fn){try{await fn();return false}catch{return true}}
async function main(){
 let x;
 const h=hash(record());
 x=mock(record());
 await store.write(x.dir,record('A',2),'A',h);
 add('Revisión idéntica: escritura y relectura',x.state.writes===1&&x.state.reads>=3);
 x=mock(record('A',42));
 add('saveId igual, contenido diferente: denegar',await rejects(()=>store.write(x.dir,record('A',2),'A',h))&&x.state.writes===0);
 x=mock(record());
 await store.write(x.dir,record('A',2),'A');
 add('Compatibilidad con tres argumentos',x.state.writes===1);
 x=mock(record('B'));
 add('saveId diferente: denegar',await rejects(()=>store.write(x.dir,record('A',2),'A',h))&&x.state.writes===0);
 x=mock(record(),{permission:'denied'});
 add('Permiso revocado: denegar',await rejects(()=>store.write(x.dir,record('A',2),'A',h))&&x.state.writes===0);
 x=mock(null);
 add('Sin proyecto físico: denegar conciliación',await rejects(()=>store.write(x.dir,record(),null,h))&&x.state.writes===0);
 x=mock(record(),{changeAt:2});
 add('Cambio físico entre lecturas: denegar',await rejects(()=>store.write(x.dir,record('A',2),'A',h))&&x.state.writes===0);
 x=mock(record(),{failWrite:true});
 add('Escritura fallida: no confirmar',await rejects(()=>store.write(x.dir,record('A',2),'A',h)));
 x=mock(record());
 add('Digest inválido: denegar',await rejects(()=>store.write(x.dir,record('A',2),'A',{}))&&x.state.writes===0);
 x=mock(record());
 add('Registro de entrada inválido: denegar',await rejects(()=>store.write(x.dir,{},'A',h))&&x.state.writes===0);
 add('01B envía huella física observada',html.includes('ModelarFolderStore.write(workDirectory,preview.local,preview.disk.saveId,preview.diskHash)'));
 add('Huella definida en el controlador clásico',core[1].includes('async function fingerprint(record)')&&!core[1].includes('B2_ROLLBACK.digest'));
 const htmlIds=[...html.matchAll(/\bid\s*=\s*["']([^"']+)["']/g)].map(m=>m[1]);
 add('Sin IDs HTML duplicados',new Set(htmlIds).size===htmlIds.length,'IDs '+htmlIds.length);
 const tags=[...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
 let ok=0,skip=0;
 const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'modelar-01c-'));
 try{
  for(const tag of tags){
   const type=(tag[1].match(/\btype\s*=\s*["']([^"']+)/i)||[])[1]||'classic';
   if(/importmap|octet-stream/i.test(type)){skip++;continue}
   if(type==='module'){
    const filename=path.join(tmp,'modelar-check.mjs');
    fs.writeFileSync(filename,tag[2],'utf8');
    const test=spawnSync(process.execPath,['--check',filename],{encoding:'utf8'});
    if(test.status!==0)throw Error('Sintaxis módulo: '+test.stderr);
   }else new vm.Script(tag[2]);
   ok++;
  }
 }finally{fs.rmSync(tmp,{recursive:true,force:true})}
 add('Sintaxis de scripts comprobada',ok===27&&skip===2,'JS='+ok+' omitidos='+skip);
 const result={build:'v4.0.27-F01C',method:'Node.js, controlador HTML real con FileSystemAccess simulado',status:'AISLADO_NO_FISICO',
  sha256:createHash('sha256').update(html,'utf8').digest('hex'),
  jsScriptsParsed:ok,nonJsScriptsSkipped:skip,htmlIds:htmlIds.length,
  passed:cases.filter(x=>x.result==='PASS_MOCK').length,total:cases.length,cases,
  physicalEdgeWindows:'NO_EJECUTADO',physicalRecovery:'NO_EJECUTADO'};
 console.log(JSON.stringify(result,null,2));
}
main().catch(error=>{console.error('F01C FAIL:',error);process.exitCode=1});
