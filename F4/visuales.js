/* MODELAR F4 · Apariencia global autónoma. Mantener separado de Modelar_proyecto.modelar.json. */
(function(){
'use strict';
const CATALOG=__PALETTE_DATA__;
const ROLES=['fondo','superficie','texto','principal','secundario','acento'];
const KEY='modelar.visual.settings.v1',FILE='Modelar_apariencia.json';
const PALETTES=Object.freeze(CATALOG.paletas.map(p=>Object.freeze(p)));
const LOOKUP=new Map(PALETTES.map(p=>[p.id,p]));
if(PALETTES.length!==50||ROLES.some(k=>PALETTES.some(p=>!/^#[0-9A-F]{6}$/.test(p.colores[k]))))throw Error('Catálogo F4 incompleto');
const D=document,root=D.documentElement,$=id=>D.getElementById(id),ui=$('modelarF4Dialog');
let folder=null,active=restore(),draft=copy(active),family='Todas',folderKnownContent=null,busy=false,lastAutoMode=null;
const PATTERNS={
 ondas:['repeating-radial-gradient(ellipse at 45% 60%,transparent 0 13px,currentColor 14px 15px,transparent 17px 33px)','112px 72px'],
 hojas:['radial-gradient(ellipse 7px 19px at 18px 16px,currentColor 37%,transparent 45%),radial-gradient(ellipse 8px 17px at 49px 49px,currentColor 34%,transparent 45%)','70px 70px'],
 olas:['repeating-radial-gradient(ellipse at 0% 100%,transparent 0 19px,currentColor 20px 21px,transparent 22px 42px)','95px 62px'],
 degradado:['linear-gradient(132deg,transparent 12%,currentColor 51%,transparent 89%)','165px 130px'],
 estrellas:['radial-gradient(circle at 12px 10px,currentColor 1px,transparent 2px),radial-gradient(circle at 66px 55px,currentColor 1.5px,transparent 2.5px)','90px 90px'],
 rejilla:['linear-gradient(currentColor 1px,transparent 1px),linear-gradient(90deg,currentColor 1px,transparent 1px)','40px 40px'],
 confeti:['linear-gradient(25deg,transparent 43%,currentColor 44% 48%,transparent 49%)','48px 58px'],
 pixeles:['linear-gradient(90deg,currentColor 7px,transparent 7px),linear-gradient(currentColor 7px,transparent 7px)','69px 69px'],
 dunas:['repeating-radial-gradient(ellipse at 6% 120%,transparent 0 19px,currentColor 21px 22px,transparent 24px 41px)','140px 80px'],
 flores:['radial-gradient(circle at 22px 22px,currentColor 3px,transparent 4px),radial-gradient(circle at 29px 16px,currentColor 3px,transparent 4px),radial-gradient(circle at 16px 29px,currentColor 3px,transparent 4px)','60px 60px']
};
function copy(x){return JSON.parse(JSON.stringify(x))}
function valid(x){return !!(x&&LOOKUP.has(x.id)&&['auto','dia','noche'].includes(x.mode)&&(!x.custom||typeof x.custom==='object')&&ROLES.every(k=>!x.custom?.[k]||/^#[0-9a-fA-F]{6}$/.test(x.custom[k])))}
function restore(){let saved=null;try{saved=JSON.parse(localStorage.getItem(KEY)||'null')}catch(_){}return valid(saved)?{id:saved.id,mode:saved.mode,custom:{...saved.custom},updatedAt:saved.updatedAt||null}:{id:'aurora-boreal',mode:'auto',custom:{},updatedAt:null}}
function hourMode(){const h=new Date().getHours();return h>=7&&h<19?'dia':'noche'}
function resolvedMode(config){return config.mode==='auto'?hourMode():config.mode}
function rgb(hex){return [1,3,5].map(n=>parseInt(hex.slice(n,n+2),16))}
function hex(parts){return '#'+parts.map(n=>Math.max(0,Math.min(255,Math.round(n))).toString(16).padStart(2,'0')).join('').toUpperCase()}
function mix(a,b,t){const p=rgb(a),q=rgb(b);return hex(p.map((v,i)=>v*(1-t)+q[i]*t))}
function lightness(hex){const [r,g,b]=rgb(hex).map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4});return .2126*r+.7152*g+.0722*b}
function contrast(a,b){const x=lightness(a),y=lightness(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)}
function accessible(fore,back,target=4.5){if(contrast(fore,back)>=target)return fore;const dark=lightness(back)>.22?'#141820':'#FFFFFF';for(let n=1;n<=20;n++){const c=mix(fore,dark,n/20);if(contrast(c,back)>=target)return c}return dark}
function colorsFor(config){
 const p=LOOKUP.get(config.id)||PALETTES[0],mode=resolvedMode(config),src=p.colores;
 let c={...src};
 if((mode==='noche'&&p.modo==='claro')||(mode==='dia'&&p.modo==='oscuro')){
   if(mode==='dia'){c.fondo=mix(src.principal,'#F8F9FA',.93);c.superficie=mix(src.principal,'#FFFFFF',.97);c.texto=accessible(mix(src.principal,'#1B2532',.90),c.fondo,7);c.principal=accessible(src.principal,c.superficie,3);c.secundario=mix(src.secundario,'#46637C',.32);}
   else{c.fondo=mix(src.principal,'#0D1220',.91);c.superficie=mix(src.principal,'#243043',.84);c.texto=accessible(mix(src.texto,'#F6F9FE',.91),c.fondo,7);c.principal=src.principal;c.secundario=src.secundario;}
 }
 for(const k of ROLES)if(config.custom?.[k])c[k]=config.custom[k].toUpperCase();
 return c;
}
function getReadableState(config){const c=colorsFor(config);return {c,ratio:Math.min(contrast(c.texto,c.fondo),contrast(c.texto,c.superficie))}}
function getOn(color){return contrast('#132027',color)>=contrast('#FFFFFF',color)?'#132027':'#FFFFFF'}
function decorate(node,prefix,config){
 const p=LOOKUP.get(config.id),c=colorsFor(config),pattern=PATTERNS[p.patron]||PATTERNS.ondas;
 node.style.setProperty('--'+prefix+'bg',c.fondo);
 node.style.setProperty('--'+prefix+'primary',c.principal);
 node.style.setProperty('--'+prefix+'secondary',c.secundario);
 node.style.setProperty('--'+prefix+'accent',c.acento);
 node.style.setProperty('--'+prefix+'text',c.texto);
 node.style.setProperty('--'+prefix+'pattern',pattern[0].replace(/currentColor/g,c.secundario));
 node.style.setProperty('--'+prefix+'size',pattern[1]);
}
function paint(config){
 const p=LOOKUP.get(config.id),mode=resolvedMode(config),c=colorsFor(config),pattern=PATTERNS[p.patron]||PATTERNS.ondas;
 const vals={bg:c.fondo,panel:c.superficie,panel2:mix(c.superficie,c.principal,.08),border:mix(c.superficie,c.principal,.30),muted:mix(c.texto,c.fondo,.27),txt:c.texto,accent:c.principal,accent2:c.secundario,dark:mix(c.fondo,'#000000',.24)};
 for(const [k,v] of Object.entries(vals))root.style.setProperty('--'+k,v);
 const theme={bg:c.fondo,surface:c.superficie,text:c.texto,primary:c.principal,secondary:c.secundario,accent:c.acento,'on-primary':getOn(c.principal),scheme:mode==='dia'?'light':'dark','pattern-image':pattern[0].replace(/currentColor/g,c.secundario),'pattern-size':pattern[1],'pattern-opacity':mode==='dia'?'.13':'.22'};
 for(const [k,v] of Object.entries(theme))root.style.setProperty('--f4-'+k,v);
 root.dataset.f4Ready='true';root.dataset.f4Mode=mode;root.dataset.f4Theme=config.id;root.dataset.f4Pattern=p.patron;
 const meta=D.querySelector('meta[name="theme-color"]');if(meta)meta.content=c.fondo;
 lastAutoMode=mode;
}
function showNote(message){const n=$('f4Status');if(n)n.textContent=message}
function selectedText(){const p=LOOKUP.get(draft.id);return p.nombre+' · '+(resolvedMode(draft)==='dia'?'Día':'Noche')+(draft.mode==='auto'?' (automático)':' (fijo)')}
function paintDraft(){paint(draft);const r=getReadableState(draft),btn=$('f4Apply');if(btn)btn.disabled=!!busy||r.ratio<4.5;showNote(r.ratio<4.5?'Contraste insuficiente: ajusta texto, fondo o superficie antes de Aplicar.': 'Vista previa: '+selectedText()+'. Pulsa Aplicar para guardar.');const preview=$('f4PreviewName');if(preview)preview.textContent=selectedText()}
function makeButton(label,attr,value,pressed){const b=D.createElement('button');b.type='button';b.textContent=label;b.dataset[attr]=value;b.setAttribute('aria-pressed',String(pressed));return b}
function renderFamilies(){
 const el=$('f4Families');el.replaceChildren();
 for(const item of ['Todas',...new Set(PALETTES.map(p=>p.familia))])el.append(makeButton(item,'f4Family',item,family===item));
}
function renderGallery(){
 const grid=$('f4Themes');grid.replaceChildren();
 const families=family==='Todas'?[...new Set(PALETTES.map(p=>p.familia))]:[family];
 for(const fam of families){
  const section=D.createElement('section');section.className='f4-family-group';const heading=D.createElement('h3');heading.textContent=fam+' · '+PALETTES.filter(x=>x.familia===fam).length+' temas';section.append(heading);
  const cards=D.createElement('div');cards.className='f4-theme-grid';
  for(const p of PALETTES.filter(x=>x.familia===fam)){
   const b=makeButton('','f4Theme',p.id,p.id===draft.id);b.className='f4-theme-choice';b.setAttribute('aria-label',p.nombre+', patrón '+p.patron);
   const art=D.createElement('div');art.className='f4-theme-art';
   decorate(art,'f4-mini-',{id:p.id,mode:draft.mode,custom:p.id===draft.id?draft.custom:{}});
   for(let i=0;i<3;i++)art.append(D.createElement('i'));
   const title=D.createElement('strong');title.textContent=p.nombre;
   const caption=D.createElement('small');caption.textContent=p.patron+' · '+(p.modo==='claro'?'base clara':'base oscura');
   b.append(art,title,caption);cards.append(b);
  }
  section.append(cards);grid.append(section);
 }
}
function renderColors(){
 const controls=$('f4ColorControls');controls.replaceChildren();const c=colorsFor(draft);
 const labels={fondo:'Fondo',superficie:'Superficie',texto:'Texto',principal:'Principal',secundario:'Secundario',acento:'Acento'};
 for(const role of ROLES){
  const label=D.createElement('label');const inp=D.createElement('input');inp.type='color';inp.value=c[role];inp.dataset.f4Color=role;inp.setAttribute('aria-label','Color '+labels[role]);
  const text=D.createElement('span');text.textContent=labels[role]+' · '+c[role];label.append(inp,text);controls.append(label);
 }
}
function render(){renderFamilies();renderGallery();renderColors();for(const b of ui.querySelectorAll('[data-f4-mode]'))b.setAttribute('aria-pressed',String(b.dataset.f4Mode===draft.mode));paintDraft()}
function open(){if(ui.open)return;draft=copy(active);family='Todas';render();ui.showModal();$('f4Close').focus({preventScroll:true})}
function close(){if(!ui.open)return;ui.close();draft=copy(active);paint(active)}
function configObject(value){return {schema:'modelar-apariencia-v1',app:'Modelar',id:value.id,mode:value.mode,custom:{...value.custom},updatedAt:value.updatedAt||new Date().toISOString()}}
function readConfig(raw){try{const parsed=JSON.parse(raw);if(parsed.schema!=='modelar-apariencia-v1'||parsed.app!=='Modelar'||!valid(parsed))return null;return configObject(parsed)}catch(_){return null}}
async function readFolder(){if(!folder)return null;let handle;try{handle=await folder.getFileHandle(FILE)}catch(e){if(e.name==='NotFoundError')return null;throw e}const f=await handle.getFile();return {raw:await f.text(),file:f}}
async function saveFolder(config,ask=true){
 if(!folder)throw Error('No hay carpeta madre conectada. Los ajustes siguen guardados en el navegador.');
 let permission=await folder.queryPermission?.({mode:'readwrite'});
 if(permission!=='granted'&&typeof folder.requestPermission==='function')permission=await folder.requestPermission({mode:'readwrite'});
 if(permission!=='granted')throw Error('Falta permiso de escritura en carpeta madre.');
 const prev=await readFolder(),raw=JSON.stringify(configObject(config),null,2)+'\n';
 if(ask&&prev&&prev.raw!==folderKnownContent&&prev.raw!==raw){
  if(!confirm('La carpeta contiene otra configuración visual. ¿Quieres reemplazar solo Modelar_apariencia.json? No se modificará ningún proyecto 3D.'))throw Error('Sincronización cancelada; permanece la apariencia guardada en el navegador.');
 }
 const handle=await folder.getFileHandle(FILE,{create:true}),writer=await handle.createWritable();
 try{await writer.write(raw);await writer.close()}catch(e){try{await writer.abort?.()}catch(_){}throw e}
 const check=await(await handle.getFile()).text();if(check!==raw)throw Error('No se confirmó la escritura de la configuración visual.');
 folderKnownContent=raw;return true;
}
function storeLocal(config){try{localStorage.setItem(KEY,JSON.stringify(configObject(config)));return true}catch(e){showNote('No se pudo guardar la preferencia del navegador: '+e.message);return false}}
async function apply(){
 if(busy)return;
 const r=getReadableState(draft);if(r.ratio<4.5){showNote('Contraste insuficiente para guardar.');return}
 busy=true;$('f4Apply').disabled=true;
 const next=configObject({...draft,updatedAt:new Date().toISOString()});
 if(!storeLocal(next)){busy=false;$('f4Apply').disabled=false;return}
 active={id:next.id,mode:next.mode,custom:{...next.custom},updatedAt:next.updatedAt};
 paint(active);
 let folderMessage='Solo navegador. Conecta la carpeta madre desde MODELAR para guardar también el archivo visual.';
 if(folder){try{await saveFolder(active);folderMessage='Tema guardado en navegador y carpeta madre.'}catch(e){folderMessage='Tema guardado en navegador. Carpeta pendiente: '+e.message}}
 busy=false;ui.close();draft=copy(active);
 const label=$('modelarHomeStatus');if(label)label.textContent=folderMessage;
}
async function attachFolder(dir){
 if(!dir||dir.kind!=='directory')return false;
 folder=dir;folderKnownContent=null;
 try{const found=await readFolder();if(found){const parsed=readConfig(found.raw);if(parsed){folderKnownContent=found.raw;if(!active.updatedAt){active={id:parsed.id,mode:parsed.mode,custom:parsed.custom,updatedAt:parsed.updatedAt};draft=copy(active);storeLocal(active);paint(active)}}}}
 catch(e){console.warn('Apariencia F4: lectura de carpeta pendiente',e)}
 if(ui.open)showNote('Carpeta madre conectada. Usa Aplicar para sincronizar, o Recuperar desde carpeta.');
 return true;
}
async function importFolder(){
 if(busy)return;try{
 const found=await readFolder();if(!found)throw Error('No existe '+FILE+' en la carpeta.');
 const parsed=readConfig(found.raw);if(!parsed)throw Error('Configuración visual no reconocida.');
 draft={id:parsed.id,mode:parsed.mode,custom:{...parsed.custom},updatedAt:parsed.updatedAt};family=LOOKUP.get(draft.id).familia;
 render();showNote('Configuración recuperada en vista previa. Pulsa Aplicar para confirmarla.');
 }catch(e){showNote('No se pudo recuperar: '+e.message)}
}
ui.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.f4Family){family=b.dataset.f4Family;renderFamilies();renderGallery();return}
 if(b.dataset.f4Theme){draft.id=b.dataset.f4Theme;draft.custom={};if(draft.mode==='auto')draft.mode=hourMode();render();return}
 if(b.dataset.f4Mode){draft.mode=b.dataset.f4Mode;render();return}
 if(b.id==='f4Reset'){draft.custom={};render();return}
 if(b.id==='f4Close'||b.id==='f4Cancel'){close();return}
 if(b.id==='f4Apply'){void apply();return}
 if(b.id==='f4FolderImport'){void importFolder();return}
 if(b.id==='f4FolderSave'){if(!folder){showNote('Conecta la carpeta madre desde el botón del editor.');return}void saveFolder(active).then(()=>showNote('Configuración aplicada guardada en carpeta madre.')).catch(e=>showNote(e.message));}
});
ui.addEventListener('input',e=>{if(!e.target.matches('[data-f4-color]'))return;draft.custom[e.target.dataset.f4Color]=e.target.value.toUpperCase();e.target.nextElementSibling.textContent=e.target.dataset.f4Color+' · '+draft.custom[e.target.dataset.f4Color];paintDraft()});
ui.addEventListener('cancel',e=>{e.preventDefault();close()});
ui.addEventListener('close',()=>{if(!busy)paint(active)});
paint(active);
setInterval(()=>{if(!ui.open&&active.mode==='auto'&&hourMode()!==lastAutoMode)paint(active)},60000);
window.ModelarF4=Object.freeze({open,close,attachFolder,get palettes(){return PALETTES},get settings(){return copy(active)},get folderFilename(){return FILE},get appliedColors(){return colorsFor(active)}});
})();
