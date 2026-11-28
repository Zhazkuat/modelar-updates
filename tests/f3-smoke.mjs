import {attachVendor} from './vendor.mjs';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { chromium } from 'playwright';

const html=readFileSync('Modelar.html');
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
 await page.waitForFunction(()=>window.ModelarInicio?.isVisible===true,{timeout:12000});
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
 browser=await chromium.launch({channel:'msedge',headless:true,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-gpu-sandbox']});
 await test('F3-22-UNIDAD',async()=>{
  const context=await browser.newContext();await attachVendor(context);
  const page=await context.newPage();
  await page.goto('http://127.0.0.1:8774/Modelar.html',{waitUntil:'commit'});
  await page.waitForFunction(()=>!!window.ModelarFolderStore,null,{timeout:15000});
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
 for(const width of [1440,810,390]){
  const context=await browser.newContext({viewport:{width,height:850}});await attachVendor(context);
  const page=await context.newPage();
  const errors=[];page.on('pageerror',e=>errors.push(String(e)));
  await test('F3-01-'+width,async()=>{
   await awaitReady(page);
   assert.equal(await page.locator('[data-home-action="modelar"]').count(),1);
   await page.locator('[data-home-action="modelar"]').click();
   await page.waitForFunction(()=>window.ModelarF3?.visible===true,{timeout:10000});
   assert.equal(await page.locator('#modelarSceneGallery').isVisible(),true);
   assert.equal(await page.locator('#f3GalleryGrid [data-f3-action="crear"]').count(),2);
   const metric=await page.evaluate(()=>({width:document.documentElement.scrollWidth,client:document.documentElement.clientWidth,card:document.querySelector('.f3-card').getBoundingClientRect().width}));
   assert(metric.card>150,'Tarjeta demasiado estrecha '+JSON.stringify(metric));
   assert(metric.width<=metric.client+4,'Desbordamiento horizontal '+JSON.stringify(metric));
   assert.equal(errors.length,0,'Errores JS: '+errors.join('; '));
  });
  if(width===1440){
   await test('F3-02',async()=>{
    await page.locator('[data-f3-action="crear"][data-kind="modelado"]').click();
    await page.waitForFunction(()=>window.ModelarF3?.visible===false&&document.querySelector('#f3BackToGallery')?.hidden===false,{timeout:20000});
    assert.equal(await page.locator('#f3BackToGallery').isVisible(),true);
    const scene=await page.locator('#sceneStatusNotice').textContent();
    assert.match(scene,/Escena abierta:/);
   });
   await test('F3-07',async()=>{
    await page.locator('#f3BackToGallery').click();
    await page.waitForTimeout(800);
    assert.equal(await page.locator('#f3BackToGallery').isVisible(),true,'Fallo de guardado sacó del editor');
    assert.equal(await page.evaluate(()=>window.ModelarF3.visible),false);
   });
  }
  if(width===810){
   await test('F3-03',async()=>{
    await page.locator('[data-f3-action="crear"][data-kind="entorno"]').click();
    await page.waitForFunction(()=>document.querySelector('#f3BackToGallery')?.hidden===false,{timeout:20000});
    const scene=await page.locator('#sceneStatusNotice').textContent();
    assert.match(scene,/Escena abierta:/);
   });
  }
  await context.close();
 }
}finally{await browser?.close();await new Promise(resolve=>server.close(resolve))}
console.log('CHECKS='+JSON.stringify(results));
if(failures.length){console.error('BLOCKERS='+JSON.stringify(failures));process.exitCode=1}
else console.log('F3_SMOKE_PASSED='+results.length);
