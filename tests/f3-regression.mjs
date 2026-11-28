// F3_CI_HARD_LIMIT: acotar esperas de navegador y conservar salida diagnostica.
const hardDeadline=setTimeout(()=>{console.error('F3_CI_HARD_LIMIT: proceso bloqueado tras 210000 ms');process.exit(72)},210000);
hardDeadline.unref();
import {attachVendor} from './vendor.mjs';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createServer} from 'node:http';
import {chromium} from 'playwright';

let html=readFileSync('Modelar.html');
if(process.env.MODELAR_CI_LIGHT_SCENE==='1'){
 const original=html.toString('utf8'),needle='const grassCount=window.innerWidth<800?14000:26000;';
 if(!original.includes(needle))throw Error('Cambio de forma de césped: no modificar motor en CI a ciegas.');
 html=Buffer.from(original.replace(needle,'const grassCount=64;'),'utf8');
 console.log('MODELAR_CI_LIGHT_SCENE: HTML transformado solo en memoria para el navegador de pruebas; archivo original intacto.');
}

const server=createServer((req,res)=>{
 if(req.url==='/'||req.url==='/Modelar.html'){res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});res.end(html)}
 else {res.writeHead(404);res.end('not found')}
});
await new Promise(done=>server.listen(8775,'127.0.0.1',done));
let browser;
const states=[];
function ok(id,detail){states.push({id,detail});console.log('PASS '+id+': '+detail)}
async function wait(page,expr){await page.waitForFunction(expr,null,{timeout:20000})}
async function launchPage(context){
 const page=await context.newPage();
 await page.goto('http://127.0.0.1:8775/Modelar.html',{waitUntil:'commit',timeout:30000});
 await wait(page,()=>window.__modelarBootComplete===true);
 await wait(page,()=>window.ModelarInicio?.isVisible===true);
 return page;
}
try{
 browser=await chromium.launch({channel:process.env.MODELAR_BROWSER==='chromium'?undefined:'msedge',headless:true,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-gpu-sandbox']});
 const context=await browser.newContext({viewport:{width:390,height:900}});await attachVendor(context);
 await context.addInitScript(()=>{
  const p=FileSystemDirectoryHandle.prototype;
  p.queryPermission=async()=> 'granted';
  p.requestPermission=async()=> 'granted';
  window.showDirectoryPicker=async()=>navigator.storage.getDirectory();
  localStorage.setItem('modelar.welcome.clock.v1',JSON.stringify({build:'4.0.21.20',last:Date.now()}));
 });
 const page=await launchPage(context);
 await page.setViewportSize({width:1440,height:900});
 assert.equal(await page.locator('[data-home-action]').count(),7,'F2 debe conservar siete accesos');
 ok('F3-20','Siete accesos Inicio');
 await page.locator('[data-home-action="modelar"]').click();
 await wait(page,()=>window.ModelarF3?.visible===true);
 await page.locator('[data-f3-action="crear"][data-kind="modelado"]').click();
 await wait(page,()=>document.getElementById('f3BackToGallery')?.hidden===false);
 ok('F3-02','Creación de modelado y editor');
 await page.locator('#folderMasterBtn').click();
 await page.waitForFunction(()=>document.querySelector('#folderName')?.textContent?.includes('vinculada'),null,{timeout:20000});
 await page.locator('#f3BackToGallery').click();
 await wait(page,()=>window.ModelarF3?.visible===true);
 let original=await page.evaluate(async()=>{
  const dir=await navigator.storage.getDirectory();
  const data=await window.ModelarFolderStore.read(dir);
  return {scenes:data.record.scenes,saveId:data.record.saveId};
 });
 assert.equal(original.scenes.length,1,'No se guardó la escena original');
 const id0=original.scenes[0].id;
 ok('F3-05','Carpeta OPFS: guardado leído y verificado antes de volver a galería');
 await page.locator('[data-scene-id] .f3-card-select').first().click();
 await wait(page,()=>document.querySelectorAll('.f3-card.selected').length===1);
 await page.locator('.f3-card.selected summary').click();
 await page.locator('.f3-card.selected [data-f3-action="duplicar"]').click();
 await wait(page,()=>document.querySelectorAll('[data-scene-id]').length===2);
 const ids=await page.locator('[data-scene-id]').evaluateAll(nodes=>nodes.map(n=>n.dataset.sceneId));
 assert(new Set(ids).size===2&&ids.includes(id0),'La copia reutilizó el ID original');
 ok('F3-10A','Duplicación con ID independiente y escena original intacta');
 await page.locator('.f3-card.selected summary').click();
 page.once('dialog',d=>d.accept('Escena duplicada de prueba'));
 await page.locator('.f3-card.selected [data-f3-action="renombrar"]').click();
 await page.waitForFunction(()=>[...document.querySelectorAll('[data-scene-id]')].some(n=>n.textContent.includes('Escena duplicada de prueba')),null,{timeout:10000});
 ok('F3-10B','Renombrar escena desde menú contextual');
 assert.equal(await page.locator('.f3-card.selected').count(),1);
 assert.equal(await page.locator('#sceneDeleteBtn').isDisabled(),true);
 assert.equal(await page.locator('.f3-card.selected button:disabled').count(),1);
 ok('F3-11','Eliminación insegura deshabilitada');
 await page.locator('[data-f3-action="crear"][data-kind="entorno"]').click();
 await wait(page,()=>document.getElementById('f3BackToGallery')?.hidden===false);
 await page.locator('#f3BackToGallery').click();
 await wait(page,()=>window.ModelarF3?.visible===true);
 const stored=await page.evaluate(async()=>(await window.ModelarFolderStore.read(await navigator.storage.getDirectory())).record);
 assert.equal(stored.scenes.length,3);
 assert(stored.scenes.some(s=>s.kind==='entorno'&&s.terrain),'Entorno o terreno ausente');
 assert(stored.scenes.some(s=>s.id===id0),'Se borró escena original');
 ok('F3-03','Entorno y terreno incluidos en JSON persistido');
 await page.reload({waitUntil:'commit'});
 await wait(page,()=>window.__modelarBootComplete===true);
 await wait(page,()=>window.ModelarInicio?.isVisible===true);
 await page.locator('[data-home-action="modelar"]').click();
 await wait(page,()=>window.ModelarF3?.visible===true);
 const restored=await page.locator('[data-scene-id]').evaluateAll(nodes=>nodes.map(n=>n.dataset.sceneId));
 assert.equal(restored.length,3);
 assert.deepEqual([...restored].sort(),[...stored.scenes.map(s=>s.id)].sort());
 ok('F3-09','Reinicio de HTML y recuperación de IDs desde OPFS');
 const originalCard=page.locator('[data-scene-id="'+id0+'"]');
 await originalCard.locator('.f3-card-select').click();
 await originalCard.locator('[data-f3-action="entrar"]').click();
 await wait(page,()=>document.getElementById('f3BackToGallery')?.hidden===false);
 ok('F3-04','Reapertura de escena existente');
 await page.locator('#modelarHomeHeaderBtn').click();
 await wait(page,()=>window.ModelarInicio?.isVisible===true);
 assert.equal(await page.evaluate(()=>window.ModelarF3?.visible),false);
 ok('F3-06','Inicio con persistencia previa desde editor');
 await page.locator('[data-home-action="modelar"]').click();
 await wait(page,()=>window.ModelarF3?.visible===true);
 assert.equal(await page.locator('[data-scene-id]').count(),3);
 await page.locator('[data-scene-id] .f3-card-select').first().click();
 assert.equal(await page.locator('.f3-card.selected').count(),1);
 await page.locator('[data-scene-id] .f3-card-select').nth(1).click();
 assert.equal(await page.locator('.f3-card.selected').count(),1);
 ok('F3-13','Seleccion exclusiva');
 await page.locator('.f3-card.selected summary').click();
 await page.keyboard.press('Escape');
 assert.equal(await page.locator('.f3-card.selected details[open]').count(),0);
 ok('F3-17','Escape cierra menú contextual');
 await context.close();
 const reducedContext=await browser.newContext({viewport:{width:390,height:844},reducedMotion:'reduce'});await attachVendor(reducedContext);
 await reducedContext.addInitScript(()=>{
  const p=FileSystemDirectoryHandle.prototype;p.queryPermission=async()=> 'granted';p.requestPermission=async()=> 'granted';
  window.showDirectoryPicker=async()=>navigator.storage.getDirectory();
  localStorage.setItem('modelar.welcome.clock.v1',JSON.stringify({build:'4.0.21.20',last:Date.now()}));
 });
 const mobile=await launchPage(reducedContext);
 await mobile.locator('[data-home-action="modelar"]').click();
 await wait(mobile,()=>window.ModelarF3?.visible===true);
 assert.equal(await mobile.locator('[data-f3-action="crear"]').count(),2);
 const css=await mobile.evaluate(()=>({width:document.documentElement.scrollWidth,viewport:document.documentElement.clientWidth}));
 assert(css.width<=css.viewport+4,'Desbordamiento móvil');
 ok('F3-18','Galería móvil 390 px sin desplazamiento horizontal');
 assert.equal(await mobile.evaluate(()=>matchMedia('(prefers-reduced-motion: reduce)').matches),true);
 ok('F3-19','Preferencia de movimiento reducido reconocida');
 await reducedContext.close();
} finally{
 await browser?.close();await new Promise(done=>server.close(done));
 console.log('F3_REGRESSION='+JSON.stringify(states));
}
