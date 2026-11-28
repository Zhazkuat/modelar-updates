import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createServer} from 'node:http';
import {chromium} from 'playwright';

// Contralor F3 exacto con estado editorial simulado. No prueba WebGL ni carpeta nativa.
const source=readFileSync('Modelar.html','utf8');
const begin=source.indexOf('const MODELAR_F3_GALLERY=(()=>{');
const terminator='window.ModelarF3=MODELAR_F3_GALLERY;';
const end=source.indexOf(terminator,begin);
assert(begin>0&&end>begin,'No existe controlador F3 en el HTML');
const controller=source.slice(begin,end+terminator.length);
const markup='<!doctype html><html><head><meta charset="utf-8"></head><body><div class="app"></div><button id="f3BackToGallery" hidden>Regresar</button><section id="modelarSceneGallery" hidden><h1 id="f3GalleryTitle">Galería de Escenas</h1><p id="f3GalleryStatus"></p><div id="f3GalleryGrid"></div></section></body></html>';
const server=createServer((req,res)=>{res.writeHead(200,{'content-type':'text/html; charset=utf-8'});res.end(markup)});
await new Promise(done=>server.listen(8779,'127.0.0.1',done));
let browser;
const pass=(id,detail)=>console.log('PASS '+id+' '+detail);
try{
 browser=await chromium.launch({channel:process.env.MODELAR_BROWSER==='chromium'?undefined:'msedge',headless:true,args:['--disable-gpu','--disable-software-rasterizer']});
 const context=await browser.newContext({viewport:{width:390,height:844},reducedMotion:'reduce'});
 const page=await context.newPage();
 await page.goto('http://127.0.0.1:8779/',{waitUntil:'domcontentloaded'});
 const boot=await page.evaluate(src=>{
  window.scenesReady=true;window.appMode='modelar';window.isWorldEditing=false;window.isPlaying=false;window.dataProtectionBusy=false;
  window.activeSceneId=null;
  window.modelarScenes=[
   {id:'scene-a',name:'Escena A',kind:'modelado',snapshot:{model:{object:{type:'Group'}}}},
   {id:'scene-b',name:'Entorno B',kind:'entorno',terrain:{heights:[0,0,0,0]},snapshot:{model:{object:{type:'Group'}}}}
  ];
  window.ModelarInicio={isVisible:true,show:()=>true};
  window.closeDrawers=()=>{};window.syncCurrentScene=()=>{};window.toast=message=>{window.lastToast=message};
  window.$=id=>document.querySelector(id);
  window.createNewModelarScene=kind=>{window.lastCreateKind=kind;return true};
  window.switchModelarScene=id=>{window.lastOpenedId=id;window.activeSceneId=id;window.ModelarF3.hide();return true};
  window.f3RenameSceneById=id=>{window.lastRenameId=id;return true};
  window.f3DuplicateSceneById=id=>{window.lastDuplicateId=id;return {id:'copy-'+id}};
  window.IntersectionObserver=class {constructor(callback){this.callback=callback;window.observer=this}observe(){}disconnect(){}fire(target){this.callback([{target,isIntersecting:true}])}};
  (0,eval)(src);
  return !!window.ModelarF3;
 },controller);
 assert(boot,'F3 no se construyó');
 assert(await page.evaluate(()=>window.ModelarF3.show()===true));
 assert.equal(await page.locator('#modelarSceneGallery').getAttribute('hidden'),null);
 assert.equal(await page.locator('[data-f3-action="crear"]').count(),2);
 assert.equal(await page.locator('[data-scene-id]').count(),2);
 pass('F3-01-CTRL','Galería y dos creaciones, DOM del controlador');
 await page.locator('[data-scene-id="scene-a"] .f3-card-select').click();
 assert.equal(await page.locator('.f3-card.selected').count(),1);
 assert.equal(await page.locator('.f3-card.selected').getAttribute('data-scene-id'),'scene-a');
 assert.equal(await page.locator('[data-scene-id="scene-a"] .f3-card-actions').getAttribute('aria-hidden'),'false');
 await page.locator('[data-scene-id="scene-b"] .f3-card-select').click();
 assert.equal(await page.locator('.f3-card.selected').count(),1);
 assert.equal(await page.locator('.f3-card.selected').getAttribute('data-scene-id'),'scene-b');
 pass('F3-13-CTRL','Solo una ficha seleccionada');
 await page.locator('.f3-card.selected summary').click();
 assert.equal(await page.locator('details[open]').count(),1);
 await page.keyboard.press('Escape');
 assert.equal(await page.locator('details[open]').count(),0);
 assert.equal(await page.locator('.f3-card.selected button:disabled').count(),1);
 pass('F3-11-17-CTRL','Eliminar inerte y Escape cierra menú');
 const fb=await page.evaluate(()=>{
  const frame=document.querySelector('[data-scene-id="scene-b"] .f3-preview');
  window.observer.fire(frame);
  return {text:frame.textContent,active:window.activeSceneId};
 });
 assert.match(fb.text,/Vista 3D no disponible/);assert.equal(fb.active,null);
 assert.equal(await page.locator('.f3-card.selected [data-f3-action="entrar"]').count(),1);
 pass('F3-16-CTRL','Fallback 3D y botón Entrar');
 assert.equal(await page.evaluate(()=>matchMedia('(prefers-reduced-motion: reduce)').matches),true);
 pass('F3-19-CTRL','Prefiere movimiento reducido');
 await page.locator('.f3-card.selected [data-f3-action="entrar"]').click();
 assert.equal(await page.evaluate(()=>window.lastOpenedId),'scene-b');
 assert.equal(await page.locator('#modelarSceneGallery').getAttribute('hidden'),'');
 pass('F3-04-CTRL','Abrir ID seleccionado y ocultar galería');
 await page.evaluate(()=>{window.activeSceneId=null;window.ModelarF3.show()});
 await page.locator('[data-f3-action="crear"][data-kind="modelado"]').click();
 assert.equal(await page.evaluate(()=>window.lastCreateKind),'modelado');
 await page.locator('[data-f3-action="crear"][data-kind="entorno"]').click();
 assert.equal(await page.evaluate(()=>window.lastCreateKind),'entorno');
 pass('F3-02-03-CTRL','Ambas acciones de creación conectadas');
 await page.evaluate(()=>window.ModelarF3.hide());
 assert.equal(await page.locator('#modelarSceneGallery').getAttribute('hidden'),'');
 assert.equal(await page.locator('.app').getAttribute('class'),'app');
 pass('F3-15-CTRL','La salida retira la galería');
 await context.close();
}finally{await browser?.close();await new Promise(done=>server.close(done))}
