'use strict';
const assert=require('node:assert/strict'),path=require('node:path');
const {chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({headless:true,args:['--disable-web-security','--use-gl=swiftshader','--enable-webgl']});
 let page;
 try{
  page=await browser.newPage({viewport:{width:1280,height:860},reducedMotion:'reduce'});
  const runtimeErrors=[];
  page.on('pageerror',e=>{if(/modelarf4|visuales|palette/i.test(String(e)))runtimeErrors.push(String(e))});
  await page.goto('file://'+path.resolve('Modelar.html'),{waitUntil:'domcontentloaded',timeout:90000});
  await page.waitForFunction(()=>!!window.ModelarF4,{timeout:12000});
  const initial=await page.evaluate(()=>({count:ModelarF4.palettes.length,theme:document.documentElement.dataset.f4Theme,mark:document.documentElement.dataset.f4Ready}));
  assert.equal(initial.count,50);assert.equal(initial.mark,'true');
  await page.evaluate(()=>window.ModelarF4.open());
  assert.equal(await page.locator('.f4-theme-choice').count(),50);
  assert.equal(await page.locator('.f4-family-group').count(),10);
  await page.evaluate(()=>document.querySelector('[data-f4-theme="jardin-lavanda"]').click());
  assert.equal(await page.evaluate(()=>document.documentElement.dataset.f4Theme),'jardin-lavanda');
  await page.evaluate(()=>document.getElementById('f4Cancel').click());
  assert.equal(await page.evaluate(()=>document.documentElement.dataset.f4Theme),initial.theme,'cancelar debe revertir la vista previa');
  await page.evaluate(()=>{ModelarF4.open();document.querySelector('[data-f4-theme="arcade-neon"]').click();document.querySelector('[data-f4-mode="dia"]').click();});
  const preview=await page.evaluate(()=>({mode:document.documentElement.dataset.f4Mode,theme:document.documentElement.dataset.f4Theme,colors:ModelarF4.appliedColors}));
  assert.equal(preview.theme,'arcade-neon','vista previa del tema de arcade');
  assert.equal(preview.mode,'dia','vista previa de la variante de día'); // appliedColors devuelve aplicado, no borrador
  await page.screenshot({path:'F4_visual_preview.png',fullPage:false});
  await page.evaluate(()=>document.getElementById('f4Apply').click());
  await page.waitForFunction(()=>!document.getElementById('modelarF4Dialog').open,{timeout:8000});
  assert.equal(await page.evaluate(()=>ModelarF4.settings.id),'arcade-neon');
  assert.equal(await page.evaluate(()=>ModelarF4.settings.mode),'dia');
  assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('modelar.visual.settings.v1')).id),'arcade-neon');
  await page.reload({waitUntil:'domcontentloaded',timeout:90000});
  await page.waitForFunction(()=>!!window.ModelarF4,{timeout:12000});
  assert.equal(await page.evaluate(()=>ModelarF4.settings.id),'arcade-neon');
  assert.equal(await page.evaluate(()=>document.documentElement.dataset.f4Mode),'dia');
  assert.deepEqual(runtimeErrors,[]);
  await page.setViewportSize({width:390,height:750});
  await page.evaluate(()=>ModelarF4.open());
  assert.equal(await page.locator('.f4-theme-choice').count(),50);
  await page.screenshot({path:'F4_visual_mobile.png',fullPage:false});
  console.log('PASS navegador: 50 temas, 10 familias, preview, cancelar, aplicar, día, persistencia y móvil.');
 }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
