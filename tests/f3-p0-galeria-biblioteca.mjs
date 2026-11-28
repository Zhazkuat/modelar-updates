import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createServer} from 'node:http';
import {chromium} from 'playwright';
import {attachVendor} from './vendor.mjs';

const html=readFileSync('Modelar.html');
const server=createServer((req,res)=>{
 if(req.url==='/Modelar.html'||req.url==='/'){res.writeHead(200,{'content-type':'text/html; charset=utf-8','cache-control':'no-store'});res.end(html)}
 else {res.writeHead(404);res.end('not found')}
});
await new Promise(done=>server.listen(8782,'127.0.0.1',done));
let browser,context,page;
const passed=[];
function pass(id,msg){passed.push(id);console.log('PASS '+id+' '+msg)}
async function until(fn,t=30000){await page.waitForFunction(fn,null,{timeout:t})}
try{
 browser=await chromium.launch({channel:process.env.MODELAR_BROWSER==='chromium'?undefined:'msedge',headless:true,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-gpu-sandbox']});
 context=await browser.newContext({viewport:{width:1440,height:900}});
 await attachVendor(context);
 await context.addInitScript(()=>{
  const proto=FileSystemDirectoryHandle.prototype;
  proto.queryPermission=async()=> 'granted';
  proto.requestPermission=async()=> 'granted';
  window.showDirectoryPicker=async()=>navigator.storage.getDirectory();
  localStorage.setItem('modelar.welcome.clock.v1',JSON.stringify({build:'4.0.21.20',last:Date.now()}));
 });
 page=await context.newPage();
 const jsErrors=[];page.on('pageerror',e=>jsErrors.push(String(e)));
 await page.goto('http://127.0.0.1:8782/Modelar.html',{waitUntil:'commit',timeout:25000});
 await until(()=>window.__modelarBootComplete===true,90000);
 await until(()=>window.ModelarInicio?.isVisible===true,15000);
 await page.locator('[data-home-action="modelar"]').click();
 await until(()=>window.ModelarF3?.visible===true);
 assert.equal(await page.locator('[data-scene-id]').count(),0,'El proyecto de prueba debe iniciar sin escenas');
 await page.locator('[data-f3-action="biblioteca"]').click();
 await until(()=>window.ModelarF3?.visible===false);
 const libraryState=await page.evaluate(()=>({
  libraryPageVisible:!!document.getElementById('libraryPage')&&!document.getElementById('libraryPage').hidden,
  readOnlyNoticeVisible:!!document.getElementById('libraryReadOnlyNotice')&&!document.getElementById('libraryReadOnlyNotice').hidden,
  categoryCount:document.querySelectorAll('#libraryCategoryCards button').length,
  overlayActive:!document.getElementById('sceneGateOverlay').hidden,
  activeSceneText:document.getElementById('sceneStatusNotice').textContent
 }));
 assert(libraryState.libraryPageVisible,'Biblioteca quedó oculta desde Galería: '+JSON.stringify(libraryState));
 assert(libraryState.readOnlyNoticeVisible,'Aviso de Biblioteca de consulta ausente');
 assert(libraryState.categoryCount>0,'No hay categorías consultables');
 pass('F3-12A','Biblioteca consultable sin escena, con aviso de lectura');
 await page.locator('#libraryCategoryCards button[aria-label="Abrir categoría Geometría"]').click();
 await until(()=>!document.getElementById('librarySubView').hidden);
 const buttons=page.locator('#libraryGeometrySection [data-shape]');
 assert(await buttons.count()>0,'La categoría Geometría carece de recursos');
 assert.equal(await buttons.first().isDisabled(),true,'Insertar está habilitado sin escena activa');
 assert.equal(libraryState.overlayActive,true,'El editor debe conservar bloqueo sin escena');
 pass('F3-12B','Inserción prohibida sin escena; visor protegido');
 await page.locator('#gateOpenScenesBtn').click();
 await until(()=>window.ModelarF3?.visible===true);
 await page.locator('[data-f3-action="crear"][data-kind="modelado"]').click();
 await until(()=>document.getElementById('f3BackToGallery')?.hidden===false);
 await page.locator('#libraryCategoryCards button[aria-label="Abrir categoría Geometría"]').click().catch(()=>{});
 await page.locator('#libraryGeometrySection [data-shape="cubo"]').click();
 await page.locator('#folderMasterBtn').click();
 await until(()=>document.getElementById('folderName')?.textContent?.includes('vinculada'));
 await page.locator('#f3BackToGallery').click();
 await until(()=>window.ModelarF3?.visible===true);
 await until(()=>[...document.querySelectorAll('[data-scene-id] .f3-preview img')].some(im=>im.src.startsWith('data:image/')),40000);
 const modelPreview=await page.locator('[data-scene-id] .f3-preview img').first().getAttribute('src');
 assert(modelPreview?.startsWith('data:image/'),'Vista previa no renderizada desde escena real');
 const activeBefore=await page.locator('#sceneStatusNotice').textContent();
 const recordBefore=await page.evaluate(async()=>JSON.stringify((await window.ModelarFolderStore.read(await navigator.storage.getDirectory())).record));
 await page.locator('[data-scene-id] .f3-card-select').first().click();
 await page.waitForTimeout(1200);
 const liveCanvas=await page.locator('.f3-card.selected .f3-preview canvas').count();
 const activeAfter=await page.locator('#sceneStatusNotice').textContent();
 const recordAfter=await page.evaluate(async()=>JSON.stringify((await window.ModelarFolderStore.read(await navigator.storage.getDirectory())).record));
 assert.equal(activeAfter,activeBefore,'Previsualizar cambió la escena activa');
 assert.equal(recordAfter,recordBefore,'Previsualización modificó el JSON físico');
 assert(liveCanvas>=1,'Ficha seleccionada no muestra preview giratoria');
 pass('F3-14','Miniatura WebGL desde escena y preview giratoria sin alterar escena activa ni archivo físico');
 await page.locator('.f3-card.selected [data-f3-action="entrar"]').click();
 await until(()=>window.ModelarF3?.visible===false);
 assert.equal(await page.locator('.f3-preview canvas').count(),0,'Canvas WebGL continúa tras entrar al editor');
 await page.locator('#f3BackToGallery').click();
 await until(()=>window.ModelarF3?.visible===true);
 assert.equal(jsErrors.length,0,'Errores JavaScript durante el ciclo: '+jsErrors.join('; '));
 pass('F3-15','Cerrar Galería libera preview WebGL; reabrir no genera errores');
 console.log('F3_P0_EXTRA_PASSED='+passed.length);
}finally{
 await page?.close().catch(()=>{});
 await context?.close().catch(()=>{});
 await browser?.close().catch(()=>{});
 await new Promise(done=>server.close(done));
}
