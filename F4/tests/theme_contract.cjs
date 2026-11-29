'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const html=fs.readFileSync('Modelar.html','utf8');
const catalog=JSON.parse(fs.readFileSync('F4/Modelar_50_Paletas_6_Colores.json','utf8'));
const m=html.match(/<script id="modelarF4Controller">\s*([\s\S]*?)\s*<\/script>/);
assert(m,'falta controlador F4');
assert.match(html,/<meta name="modelar-build" content="4\.0\.22"/);
assert.match(html,/data-home-action="ajustes" aria-label="Ajustes" title="Elegir temas y apariencia"/);
assert.match(html,/if\(key==='ajustes'\)/);
const history=html.match(/const BUILD_HISTORY=Object\.freeze\(\[([\s\S]*?)\n\]\);\nconst SSOT_SPEC/);
assert(history,'historial Desarrollo no encontrado');
const lastHistory=history[1].trim().match(/\{version:'([^']+)',date:'[^']+',title:'[^']+'[^}]*\},?$/);
assert(lastHistory,'historial de Desarrollo no termina correctamente');
assert.equal(lastHistory[1],'4.0.22','la última versión de Desarrollo debe ser 4.0.22');
assert.match(html,/const MODELAR_README="# MODELAR v4\.0\.22[^\n]*\\n\\n\*\*Build vigente:\*\* v4\.0\.22/,'README embebido F4 vigente');
assert.equal(catalog.paletas.length,50);
const roles=['fondo','superficie','texto','principal','secundario','acento'];
const compact=catalog.paletas.map(p=>[p.id,p.nombre,p.familia,p.patron,p.modo,...roles.map(k=>p.colores[k])].join('|')).join('\n');
let fnv=2166136261;
for(const char of compact)fnv=Math.imul(fnv^char.codePointAt(0),16777619)>>>0;
assert.equal(fnv,0x2d6c1050,'los 300 colores y nombres deben ser idénticos a la fuente PDF');
assert.equal(new Set(catalog.paletas.map(p=>p.familia)).size,10);
assert.equal(new Set(catalog.paletas.map(p=>p.patron)).size,10);
const events=new Map(),values=new Map(),elements=new Map();
class FauxElement{
 constructor(tag='div',id=''){this.tag=tag;this.id=id;this.dataset={};this.attributes={};this.children=[];this.style={values:{},setProperty:(k,v)=>{this.style.values[k]=v},getPropertyValue:k=>this.style.values[k]||''};this.textContent='';this.open=false;this.disabled=false;this.value='';this.nextElementSibling={textContent:''};}
 append(...children){this.children.push(...children)}
 replaceChildren(...children){this.children=[...children]}
 setAttribute(k,v){this.attributes[k]=String(v)}
 addEventListener(k,fn){events.set(this.id+':'+k,fn)}
 querySelectorAll(){return []}
 focus(){}
 showModal(){this.open=true}
 close(){this.open=false;events.get(this.id+':close')?.()}
 closest(){return this}
}
const get=id=>{if(!elements.has(id))elements.set(id,new FauxElement('div',id));return elements.get(id)};
const doc={
 documentElement:new FauxElement('html','documentElement'),
 getElementById:get,
 createElement:tag=>new FauxElement(tag),
 querySelector:q=>q==='meta[name="theme-color"]'?get('meta-theme'):null
};
const store=new Map();
const localStorage={getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)};
const win={};
const context={window:win,document:doc,localStorage,setInterval:()=>0,console,Date,confirm:()=>true,Error};
vm.createContext(context);
new vm.Script(m[1],{filename:'F4/visuales.js-inline'}).runInContext(context,{timeout:5000});
const f4=win.ModelarF4;
assert(f4);
assert.equal(f4.palettes.length,50);
assert.equal(f4.settings.mode,'auto');
assert.equal(doc.documentElement.dataset.f4Ready,'true');
assert.deepEqual(roles.map(k=>f4.palettes[0].colores[k]),roles.map(k=>catalog.paletas[0].colores[k]));
assert.equal(f4.folderFilename,'Modelar_apariencia.json');
assert(!html.includes('Modelar_proyecto.modelar.json",{create:true}'),'el sistema de temas no debe escribir el proyecto');
f4.open();assert.equal(get('modelarF4Dialog').open,true);
assert.equal(get('f4Themes').children.length,10,'deben renderizarse 10 familias agrupadas');
const click=dataset=>events.get('modelarF4Dialog:click')({target:{closest:()=>({dataset,id:'',setAttribute(){}})}});
click({f4Theme:'jardin-lavanda'});
assert.equal(doc.documentElement.dataset.f4Theme,'jardin-lavanda','la vista previa debe colorear la UI');
f4.close();
assert.equal(doc.documentElement.dataset.f4Theme,'aurora-boreal','Cancelar restaura el tema aplicado');
f4.open();click({f4Theme:'arcade-neon'});
assert.equal(doc.documentElement.dataset.f4Theme,'arcade-neon');
click({f4Mode:'dia'});
assert.equal(doc.documentElement.dataset.f4Mode,'dia');
const saved=store.get('modelar.visual.settings.v1');
assert.equal(saved,undefined,'la vista previa no persiste antes de Aplicar');
click({f4Theme:'bosque-claro'});
assert.equal(doc.documentElement.dataset.f4Theme,'bosque-claro');
const apply=events.get('modelarF4Dialog:click');
apply({target:{closest:()=>({dataset:{},id:'f4Apply'})}});
setImmediate(async()=>{
 try{
 assert.equal(f4.settings.id,'bosque-claro');
 assert.equal(f4.settings.mode,'dia');
 assert.equal(JSON.parse(store.get('modelar.visual.settings.v1')).id,'bosque-claro');
 assert.equal(doc.documentElement.dataset.f4Theme,'bosque-claro');
 let wrote=null;
 const folder={
  kind:'directory',
  queryPermission:async()=> 'granted',
  getFileHandle:async name=>{
    assert.equal(name,'Modelar_apariencia.json','nunca tocar Modelar_proyecto.modelar.json');
    if(!wrote)throw Object.assign(new Error('No existe'),{name:'NotFoundError'});
    return {getFile:async()=>({text:async()=>wrote}),createWritable:async()=>({write:async v=>{wrote=v},close:async()=>{}})};
  }
 };
 await f4.attachFolder(folder);
 assert.equal(f4.settings.id,'bosque-claro');
 console.log('PASS: 50 paletas / 300 códigos exactos / 10 familias / preview / Cancelar / Aplicar / persistencia independiente / Día-Noche');
 }catch(e){console.error(e);process.exitCode=1}
});
