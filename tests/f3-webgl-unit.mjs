import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createServer} from 'node:http';
import {chromium} from 'playwright';

const html=readFileSync('Modelar.html','utf8');
const match=html.match(/const grassMaterial=new THREE\.ShaderMaterial\(\{[\s\S]*?vertexShader:\x60([\s\S]*?)\x60\s*,\s*fragmentShader:\x60([\s\S]*?)\x60/);
assert(match,'No se pudo extraer el shader auténtico del césped');
const [,vertexShader,fragmentShader]=match;
assert(!/attribute\s+vec3\s+instanceColor\s*;/.test(vertexShader),'Three.js declara instanceColor automáticamente: definición duplicada');
assert(vertexShader.includes('vGrass=instanceColor*color'),'No se conserva el color de instancia');
const three=readFileSync('node_modules/three/build/three.module.js');
const server=createServer((req,res)=>{
 if(req.url==='/three.module.js'){res.writeHead(200,{'content-type':'text/javascript','cache-control':'no-store'});res.end(three)}
 else if(req.url==='/'){res.writeHead(200,{'content-type':'text/html'});res.end('<!doctype html><html><body><script type="module">import * as THREE from "/three.module.js";window.THREE=THREE;window.readyThree=true;</script></body></html>')}
 else {res.writeHead(404);res.end('no encontrado')}
});
await new Promise(resolve=>server.listen(8778,'127.0.0.1',resolve));
let browser;
const errors=[];
try{
 browser=await chromium.launch({channel:process.env.MODELAR_BROWSER==='chromium'?undefined:'msedge',headless:true,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-gpu-sandbox']});
 const page=await browser.newPage({viewport:{width:320,height:240}});
 page.on('console',message=>{if(message.type()==='error')errors.push(message.text())});
 page.on('pageerror',error=>errors.push(String(error)));
 await page.goto('http://127.0.0.1:8778/',{waitUntil:'domcontentloaded',timeout:20000});
 await page.waitForFunction(()=>window.readyThree===true,null,{timeout:15000});
 const result=await page.evaluate(({vertexShader,fragmentShader})=>{
  const THREE=window.THREE;
  const renderer=new THREE.WebGLRenderer({antialias:false,alpha:false});
  renderer.setSize(160,100,false);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x252e37);
  const geom=new THREE.BoxGeometry(.3,.5,.3);const pos=geom.getAttribute('position');
  geom.setAttribute('color',new THREE.Float32BufferAttribute(new Float32Array(pos.count*3).fill(.8),3));
  const material=new THREE.ShaderMaterial({side:THREE.DoubleSide,depthWrite:true,
   uniforms:{uTime:{value:0},uWind:{value:1},uFog:{value:new THREE.Color('#b6e1dd')}},
   vertexShader,fragmentShader
  });
  const mesh=new THREE.InstancedMesh(geom,material,2);
  const dummy=new THREE.Object3D();
  dummy.position.set(-.2,0,0);dummy.updateMatrix();mesh.setMatrixAt(0,dummy.matrix);mesh.setColorAt(0,new THREE.Color('#89ae68'));
  dummy.position.set(.2,0,0);dummy.updateMatrix();mesh.setMatrixAt(1,dummy.matrix);mesh.setColorAt(1,new THREE.Color('#b1d982'));
  mesh.instanceMatrix.needsUpdate=true;mesh.instanceColor.needsUpdate=true;
  scene.add(mesh);
  const camera=new THREE.PerspectiveCamera(50,1.6,.1,100);camera.position.set(0,1.2,3);camera.lookAt(0,0,0);
  renderer.render(scene,camera);
  const n=renderer.info.programs?.length||0;
  const shaderErrors=(renderer.info.programs||[]).flatMap(p=>p.diagnostics?.programLog?[p.diagnostics.programLog]:[]);
  renderer.dispose();
  return {programs:n,shaderErrors};
 },{vertexShader,fragmentShader});
 assert(result.programs>0,'No se compiló ningún programa WebGL');
 assert.equal(result.shaderErrors.length,0,'GLSL reporta errores: '+result.shaderErrors.join(','));
 assert.equal(errors.filter(x=>/shader error|redefinition|compilation|glsl/i.test(x)).length,0,'Errores shader: '+errors.join('\n'));
 console.log('PASS F3-WEBGL-01: shader real de césped compilado por Three.js sin instanceColor duplicado');
 console.log('PASS F3-WEBGL-02: InstancedMesh con dos colores de instancia renderizado');
 console.log('WEBGL_PROGRAMS='+result.programs);
 await page.close();
}finally{
 await browser?.close().catch(()=>{});
 await new Promise(done=>server.close(done));
}
