import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createServer} from 'node:http';
import {chromium} from 'playwright';
import {attachVendor} from './vendor.mjs';

const html=readFileSync('Modelar.html');
const srv=createServer((req,res)=>{if(req.url==='/Modelar.html'||req.url==='/'){res.writeHead(200,{'content-type':'text/html; charset=utf-8'});res.end(html)}else{res.writeHead(404);res.end('not found')}});
await new Promise(resolve=>srv.listen(8783,'127.0.0.1',resolve));
let browser,context,page;
const pass=(id,detail)=>console.log('PASS '+id+' '+detail);
async function until(expr,ms=22000){await page.waitForFunction(expr,null,{timeout:ms})}
try{
 browser=await chromium.launch({channel:process.env.MODELAR_BROWSER==='chromium'?undefined:'msedge',headless:true,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-gpu-sandbox']});
 context=await browser.newContext({viewport:{width:1440,height:850}});
 await attachVendor(context);
 await context.addInitScript(()=>{
  const p=FileSystemDirectoryHandle.prototype;p.queryPermission=async()=> 'granted';p.requestPermission=async()=> 'granted';
  window.showDirectoryPicker=async()=>navigator.storage.getDirectory();
  localStorage.setItem('modelar.welcome.clock.v1',JSON.stringify({build:'4.0.21.20',last:Date.now()}));
 });
 page=await context.newPage();
 const errors=[];page.on('pageerror',e=>errors.push(String(e)));
 await page.goto('http://127.0.0.1:8783/Modelar.html',{waitUntil:'commit',timeout:30000});
 await until(()=>window.__modelarBootComplete===true,90000);
 await until(()=>window.ModelarInicio?.isVisible===true,15000);
 await page.locator('[data-home-action="jugar"]').click();
 await until(()=>document.querySelector('.app')?.classList.contains('jugar-mode')===true);
 assert.equal(await page.locator('#gameHome').isVisible(),true);
 assert.equal(await page.locator('#gameGalleryGrid .game-create-tile').count(),1,'Falta Crear juego');
 assert.equal(await page.locator('#scenesList .scene-entry').count(),0,'Entrar a Jugar creó escena oculta');
 pass('F3-21A','Inicio a Jugar con galería real, sin escena creada');
 await page.locator('#modelarHomeHeaderBtn').click();
 await until(()=>window.ModelarInicio?.isVisible===true);
 assert.equal(await page.locator('#modelarHomeScreen').isVisible(),true);
 await page.locator('[data-home-action="modelar"]').click();
 await until(()=>window.ModelarF3?.visible===true);
 assert.equal(await page.locator('#f3GalleryGrid [data-f3-action="crear"]').count(),2);
 pass('F3-21B','Jugar a Inicio a Galería sin perder autoridad de interfaz');
 await page.locator('[data-f3-action="crear"][data-kind="modelado"]').click();
 await until(()=>document.getElementById('f3BackToGallery')?.hidden===false);
 await page.locator('#jugarTab').click();
 await page.waitForTimeout(550);
 assert.equal(await page.locator('#f3BackToGallery').isVisible(),true,'Salió del editor sin carpeta madre');
 assert.equal(await page.evaluate(()=>window.ModelarF3.visible),false);
 assert.equal(await page.locator('#mainLayout').evaluate(el=>el.classList.contains('jugar-layout')),false,'Entró en Jugar sin guardar');
 pass('F3-21C','Intento de entrar a Jugar bloqueado sin guardado físico');
 await page.locator('#folderMasterBtn').click();
 await until(()=>document.querySelector('#folderName')?.textContent?.includes('vinculada'));
 await page.locator('#f3BackToGallery').click();
 await until(()=>window.ModelarF3?.visible===true);
 await page.locator('[data-f3-action="inicio"]').click();
 await until(()=>window.ModelarInicio?.isVisible===true);
 await page.locator('[data-home-action="jugar"]').click();
 await until(()=>document.querySelector('.app')?.classList.contains('jugar-mode')===true);
 const disk=await page.evaluate(async()=>(await window.ModelarFolderStore.read(await navigator.storage.getDirectory())).record);
 assert.equal(disk.scenes?.length,1,'Al cambiar de modo se perdió la escena guardada');
 assert.equal(errors.length,0,'Errores de navegador: '+errors.join('; '));
 pass('F3-21D','Cambio seguro tras guardado y escena preservada en archivo aislado');
} finally {
 await page?.close().catch(()=>{});
 await context?.close().catch(()=>{});
 await browser?.close().catch(()=>{});
 await new Promise(done=>srv.close(done));
}
