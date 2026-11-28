// F3_CI_HARD_LIMIT: acotar esperas de navegador y conservar salida diagnostica.
const hardDeadline=setTimeout(()=>{console.error('F3_CI_HARD_LIMIT: proceso bloqueado tras 100000 ms');process.exit(72)},100000);
hardDeadline.unref();
import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { chromium } from 'playwright';
import { attachVendor } from './vendor.mjs';
let html=readFileSync('Modelar.html');
if(process.env.MODELAR_CI_LIGHT_SCENE==='1'){
 const original=html.toString('utf8'),needle='const grassCount=window.innerWidth<800?14000:26000;';
 if(!original.includes(needle))throw Error('Cambio de forma de césped: no modificar motor en CI a ciegas.');
 html=Buffer.from(original.replace(needle,'const grassCount=64;'),'utf8');
 console.log('MODELAR_CI_LIGHT_SCENE: HTML transformado solo en memoria para el navegador de pruebas; archivo original intacto.');
}

const server=createServer((req,res)=>{
 console.log('HTTP',req.method,req.url);
 if(req.url==='/Modelar.html'){
  res.writeHead(200,{'content-type':'text/html; charset=utf-8','cache-control':'no-store'});
  res.end(html,()=>console.log('HTTP HTML entregado',html.length));
 } else {res.writeHead(404);res.end('not found');}
});
await new Promise(res=>server.listen(8776,'127.0.0.1',res));
let browser,context,page;
try{
 console.log('DIAG start',Date.now());
 browser=await chromium.launch({channel:process.env.MODELAR_BROWSER==='chromium'?undefined:'msedge',headless:true,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-gpu-sandbox']});
 context=await browser.newContext({serviceWorkers:'block'});
 await attachVendor(context);
 page=await context.newPage();
 page.on('pageerror',e=>console.log('PAGEERROR',String(e)));
 page.on('console',m=>{if(m.type()==='error'||m.type()==='warning')console.log('CONSOLE',m.type(),m.text().slice(0,400))});
 page.on('requestfailed',q=>console.log('FAILED',q.url(),q.failure()?.errorText));
 page.on('response',r=>{if(r.status()>=400)console.log('HTTP_FAILURE',r.status(),r.url())});
 await page.goto('http://127.0.0.1:8776/Modelar.html',{waitUntil:'commit',timeout:15000});
 console.log('DIAG goto committed');
 for(let i=0;i<12;i++){
  await page.waitForTimeout(2000);
  const state=await page.evaluate(()=>({ready:!!window.__modelarBootComplete,error:window.__modelarBootError||'',welcome:!!window.ModelarWelcome?.isOpen,home:!!window.ModelarInicio?.isVisible,bridge:!!window.ModelarInicioBridge,scene:!!window.__modelarScenesInitialized,dom:document.readyState,html:!!document.querySelector('#modelarHomeScreen'),alert:document.querySelector('#sceneStartDiagnostic')?.textContent?.slice(0,200)}));
  console.log('DIAG',i,JSON.stringify(state));
  if(state.ready||state.error){if(!state.ready)process.exitCode=1;break}
 }
 const final=await page.evaluate(()=>({ready:!!window.__modelarBootComplete,home:!!window.ModelarInicio?.isVisible,bootError:window.__modelarBootError||''}));
 if(!final.ready)throw Error('Arranque incompleto: '+JSON.stringify(final));
 console.log('DIAG SUCCESS');
}finally{
 await page?.close().catch(()=>{});
 await context?.close().catch(()=>{});
 await browser?.close().catch(()=>{});
 await new Promise(done=>server.close(done));
}
