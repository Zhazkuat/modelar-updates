// F3_CI_HARD_LIMIT: acotar esperas de navegador y conservar salida diagnostica.
const hardDeadline=setTimeout(()=>{console.error('F3_CI_HARD_LIMIT: proceso bloqueado tras 210000 ms');process.exit(72)},210000);
hardDeadline.unref();
import {attachVendor} from './vendor.mjs';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { chromium } from 'playwright';

let html=readFileSync('Modelar.html');
if(process.env.MODELAR_CI_LIGHT_SCENE==='1'){
 const original=html.toString('utf8'),needle='const grassCount=window.innerWidth<800?14000:26000;';
 if(!original.includes(needle))throw Error('Cambio de forma de césped: no modificar motor en CI a ciegas.');
 html=Buffer.from(original.replace(needle,'const grassCount=64;'),'utf8');
 console.log('MODELAR_CI_LIGHT_SCENE: HTML transformado solo en memoria para el navegador de pruebas; archivo original intacto.');
}

const source=html.toString('utf8');
const sha=createHash('sha256').update(html).digest('hex');
const failures=[];
const results=[];
function record(id,detail){results.push({id,detail});console.log('PASS '+id+': '+detail)}
async function test(id,task){
 try{await task();record(id,'aprobado');}
 catch(e){failures.push({id,message:String(e.stack||e)});console.error('FAIL '+id+': '+String(e.stack||e))}
}
async function awaitReady(page){
 await page.goto('http://127.0.0.1:8774/Modelar.html',{waitUntil:'commit',timeout:60000});
 await page.waitForFunction(()=>!!window.__modelarBootComplete||!!window.__modelarBootError,null,{timeout:45000}).catch(()=>{});
 const status=await page.evaluate(()=>({ready:!!window.__modelarBootComplete,error:window.__modelarBootError||'',welcome:!!window.ModelarWelcome?.isOpen,bridge:!!window.ModelarInicioBridge,scenes:!!window.__modelarScenesInitialized,readyState:document.readyState,bodyExists:!!document.body,scriptCount:document.scripts.length,resources:performance.getEntriesByType('resource').filter(x=>/\.js|three|rapier/.test(x.name)).slice(0,15).map(x=>({name:x.name,status:x.responseStatus,duration:Math.round(x.duration)}))}));
 assert(status.ready,'El editor no arrancó con motores reales: '+JSON.stringify(status));
 await page.evaluate(()=>{
  if(window.ModelarWelcome?.isOpen){
   document.getElementById('modelarWelcomeNext').click();
   document.getElementById('modelarWelcomeFinish').click();
   document.getElementById('modelarWelcomeEnter').click();
  }
 });
 await page.waitForFunction(()=>window.ModelarInicio?.isVisible===true,null,{timeout:12000});
}
const server=createServer((req,res)=>{
 if(req.url==='/Modelar.html'||req.url==='/'){
  res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'});res.end(html);
 }else{res.writeHead(404);res.end('not found')}
});
await new Promise(resolve=>server.listen(8774,'127.0.0.1',resolve));
let browser;
try{
 await test('EST-01',async()=>{
  assert.match(source,/<meta name="modelar-build" content="4\.0\.21\.20"/);
  assert.match(source,/const MODELAR_BUILD='4\.0\.21\.20'/);
  assert.match(source,/const BUILD='4\.0\.21\.20', PERIOD=/);
  const ids=[...source.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(new Set(ids).size,ids.length,'ID HTML duplicado');
  assert(source.includes('ModelarFolderStore.read(workDirectory)'));
  assert(source.includes('!result.folderSaved'));
 });
 console.log('SOURCE_SHA256='+sha);
 browser=await chromium.launch({channel:process.env.MODELAR_BROWSER==='chromium'?undefined:'msedge',headless:true,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-gpu-sandbox']});
 await test('F3-22-UNIDAD',async()=>{
  const context=await browser.newContext();await attachVendor(context);
  const page=await context.newPage();
  await page.goto('http://127.0.0.1:8774/Modelar.html',{waitUntil:'commit'});
  await page.waitForFunction(()=>!!window.ModelarFolderStore&&!!window.ModelarGameProjectCore,null,{timeout:15000});
  const testResult=await page.evaluate(async()=>{
   const base=await navigator.storage.getDirectory();
   const folder={name:'prueba-OPFS',getFileHandle:(...args)=>base.getFileHandle(...args),queryPermission:async()=> 'granted'};
   const record={app:'Modelar',scenes:[],library:[],worlds:[],model:{object:{uuid:'abc',type:'Group'}},saveId:'f3-ci-id-1'};
   const store=window.ModelarFolderStore;
   if(!store.valid(record))throw Error('Modelo de prueba rechazado');
   await store.write(folder,record,null);
   const first=await store.read(folder);
   if(first.record.saveId!==record.saveId)throw Error('No persistió el saveId');
   let staleBlocked=false;
   try{await store.write(folder,{...record,saveId:'f3-ci-id-2'},null)}catch(e){staleBlocked=String(e).includes('cambió')}
   if(!staleBlocked)throw Error('La cola obsoleta sobrescribió el archivo');
   const after=await store.read(folder);
   if(after.record.saveId!=='f3-ci-id-1')throw Error('El archivo cambió pese al rechazo');
   return true;
  });
  assert(testResult);
  await context.close();
 });
 const context=await browser.newContext({viewport:{width:390,height:850}});await attachVendor(context);
 const page=await context.newPage();
 const errors=[];page.on('pageerror',e=>errors.push(String(e)));
 await test('F3-01-390',async()=>{
  await awaitReady(page);
  await page.locator('[data-home-action="modelar"]').click();
  await page.waitForFunction(()=>window.ModelarF3?.visible===true,null,{timeout:12000});
  assert.equal(await page.locator('#modelarSceneGallery').isVisible(),true);
  assert.equal(await page.locator('#f3GalleryGrid [data-f3-action="crear"]').count(),2);
  const metric=await page.evaluate(()=>({width:document.documentElement.scrollWidth,client:document.documentElement.clientWidth,card:document.querySelector('.f3-card').getBoundingClientRect().width}));
  assert(metric.card>150,'Tarjeta angosta');
  assert(metric.width<=metric.client+4,'Desbordamiento movil '+JSON.stringify(metric));
 });
 await test('F3-01-1440',async()=>{
  await page.setViewportSize({width:1440,height:850});
  assert.equal(await page.locator('#modelarSceneGallery').isVisible(),true);
  assert.equal(await page.locator('#f3GalleryGrid [data-f3-action="crear"]').count(),2);
  const metric=await page.evaluate(()=>({width:document.documentElement.scrollWidth,client:document.documentElement.clientWidth}));
  assert(metric.width<=metric.client+4,'Desbordamiento desktop '+JSON.stringify(metric));
 });
 await test('F3-02',async()=>{
  await page.locator('[data-f3-action="crear"][data-kind="modelado"]').click();
  await page.waitForFunction(()=>window.ModelarF3?.visible===false&&document.getElementById('f3BackToGallery')?.hidden===false,null,{timeout:20000});
  assert.equal(await page.locator('#f3BackToGallery').isVisible(),true);
  assert.match(await page.locator('#sceneStatusNotice').textContent(),/Escena abierta:/);
 });
 await test('F3-07',async()=>{
  await page.locator('#f3BackToGallery').click();
  await page.waitForTimeout(600);
  assert.equal(await page.locator('#f3BackToGallery').isVisible(),true,'Sin carpeta abandonó el editor');
  assert.equal(await page.evaluate(()=>window.ModelarF3.visible),false);
 });
 await test('F3-05',async()=>{
  await page.evaluate(()=>{
   const p=FileSystemDirectoryHandle.prototype;
   p.queryPermission=async()=> 'granted';
   p.requestPermission=async()=> 'granted';
   window.showDirectoryPicker=async()=>navigator.storage.getDirectory();
  });
  await page.locator('#folderMasterBtn').click();
  await page.waitForFunction(()=>document.getElementById('folderName')?.textContent.includes('vinculada'),null,{timeout:20000});
  await page.locator('#f3BackToGallery').click();
  await page.waitForFunction(()=>window.ModelarF3?.visible===true,null,{timeout:20000});
  const disk=await page.evaluate(async()=>(await window.ModelarFolderStore.read(await navigator.storage.getDirectory())).record);
  assert(disk.scenes?.length===1,'No hay escena escrita en OPFS');
 });
 await test('F3-01-810',async()=>{
  await page.setViewportSize({width:810,height:850});
  assert.equal(await page.locator('#modelarSceneGallery').isVisible(),true);
  const metric=await page.evaluate(()=>({width:document.documentElement.scrollWidth,client:document.documentElement.clientWidth}));
  assert(metric.width<=metric.client+4,'Desbordamiento tablet '+JSON.stringify(metric));
 });
 await test('F3-03',async()=>{
  await page.locator('[data-f3-action="crear"][data-kind="entorno"]').click();
  await page.waitForFunction(()=>document.getElementById('f3BackToGallery')?.hidden===false,null,{timeout:20000});
  assert.match(await page.locator('#sceneStatusNotice').textContent(),/Escena abierta:/);
  await page.locator('#f3BackToGallery').click();
  await page.waitForFunction(()=>window.ModelarF3?.visible===true,null,{timeout:20000});
  const disk=await page.evaluate(async()=>(await window.ModelarFolderStore.read(await navigator.storage.getDirectory())).record);
  assert.equal(disk.scenes.length,2);
  assert(disk.scenes.some(sc=>sc.kind==='entorno'));
 });
 await test('F3-21-ERRORES',async()=>assert.equal(errors.length,0,errors.join('; ')));
 await context.close();
}finally{await browser?.close();await new Promise(resolve=>server.close(resolve))}
console.log('CHECKS='+JSON.stringify(results));
if(failures.length){console.error('BLOCKERS='+JSON.stringify(failures));process.exitCode=1}
else console.log('F3_SMOKE_PASSED='+results.length);
