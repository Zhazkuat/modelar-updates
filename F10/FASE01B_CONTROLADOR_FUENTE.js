
// F01B: conciliación protegida; la carpeta nunca se escribe por abrir o comparar.
const MODELAR_F01B=(()=>{
 const $=id=>document.getElementById(id),dlg=$('f01bDialog'),message=$('f01bMessage'),check=$('f01bCheck');
 const actionIds=['f01bAdoptDisk','f01bWriteDisk','f01bRestoreF9'],actions=actionIds.map($);
 let preview=null,busy=false,epoch=0,downloads={local:false,disk:false};
 const digest=async record=>B2_ROLLBACK.digest(JSON.stringify(record));
 const valid=r=>{if(!window.ModelarFolderStore.valid(r)||!r.saveId||!r.model?.object)throw Error('Proyecto sin formato o identidad comprobable.');};
 const tell=s=>{message.textContent=s};
 const controls=()=>{
  const ready=!!preview&&!busy&&downloads.local&&downloads.disk&&check.checked;
  for(const b of actions)b.disabled=!ready;
  for(const id of ['f01bExportLocal','f01bExportDisk'])$(id).disabled=busy||!preview;
  $('f01bReload').disabled=busy;$('f01bCancel').disabled=busy;
 };
 async function store(key,value){
  await idbPut(key,value);
  const read=await idbGet(key);
  if(!read||await B2_ROLLBACK.digest(JSON.stringify(read))!==await B2_ROLLBACK.digest(JSON.stringify(value)))
   throw Error('El respaldo IndexedDB no pudo verificarse.');
 }
 function differences(a,b){
  const host=$('f01bChanges');host.replaceChildren();
  for(const [key,label] of [['scenes','Escenas'],['worlds','Mundos'],['library','Biblioteca'],['gameProjects','Videojuegos']]){
   const x=Array.isArray(a[key])?a[key]:[],y=Array.isArray(b[key])?b[key]:[];
   const left=new Map(x.filter(e=>e?.id).map(e=>[String(e.id),e])),right=new Map(y.filter(e=>e?.id).map(e=>[String(e.id),e]));
   let local=0,disk=0,changed=0;const names=[];
   for(const [id,e] of left)if(!right.has(id)){local++;if(names.length<7)names.push('Solo navegador: '+String(e.name||id).slice(0,80))}
    else if(JSON.stringify(e)!==JSON.stringify(right.get(id))){changed++;if(names.length<7)names.push('Distinto: '+String(e.name||id).slice(0,80))}
   for(const [id,e] of right)if(!left.has(id)){disk++;if(names.length<7)names.push('Solo carpeta: '+String(e.name||id).slice(0,80))}
   const box=document.createElement('section'),heading=document.createElement('strong');
   heading.textContent=label+' · navegador '+x.length+' / carpeta '+y.length+' · exclusivos '+local+'/'+disk+' · diferentes '+changed;box.append(heading);
   for(const name of names){const p=document.createElement('p');p.textContent=name;box.append(p)}host.append(box);
  }
 }
 async function prepare(){
  if(!folderReconcileRequired||!workDirectory||!editorDB)throw Error('Necesitas una carpeta enlazada en revisión e IndexedDB disponible.');
  if(!B2_AUTO_SAVE.manualSafe()||currentSceneSave)throw Error('Finaliza cualquier acción provisional o guardado en curso.');
  await projectCommitQueue;
  if(await workDirectory.queryPermission({mode:'read'})!=='granted')throw Error('Concede primero permiso de lectura.');
  const physical=await window.ModelarFolderStore.read(workDirectory);
  if(!physical?.record)throw Error('No hay proyecto físico para conciliar. Exporta el rescate y conserva el bloqueo.');
  const saved=await idbGet(EDITOR_KEY),local=(dirtyEditor||!saved)?makeEditorRecord():saved;
  valid(local);valid(physical.record);
  const localHash=await digest(local),diskHash=await digest(physical.record);
  const key='modelar.f01b.proteccion.'+Date.now().toString(36)+'-'+(crypto.randomUUID?.()||Math.random().toString(36).slice(2));
  const localKey=key+'.navegador',diskKey=key+'.carpeta';
  await store(localKey,{schema:'modelar-f01b-v1',sha256:localHash,record:local});
  await store(diskKey,{schema:'modelar-f01b-v1',sha256:diskHash,record:physical.record});
  return {directory:workDirectory,local,disk:physical.record,localHash,diskHash,localKey,diskKey,
   dirtyRevision,backupName:'Modelar_F01B_'+key.split('.').at(-1)+'.json'};
 }
 async function recheck(){
  if(!preview||!folderReconcileRequired||workDirectory!==preview.directory||
   dirtyRevision!==preview.dirtyRevision||!B2_AUTO_SAVE.manualSafe()||currentSceneSave)throw Error('El contexto cambió; vuelve a comparar.');
  await projectCommitQueue;
  if(await workDirectory.queryPermission({mode:'read'})!=='granted')throw Error('Lectura de carpeta no autorizada.');
  const current=await window.ModelarFolderStore.read(workDirectory);
  if(!current?.record||await digest(current.record)!==preview.diskHash)throw Error('La revisión física cambió; no se escribió.');
  for(const [key,expected] of [[preview.localKey,preview.localHash],[preview.diskKey,preview.diskHash]]){
   const backup=await idbGet(key);
   if(!backup||backup.sha256!==expected||await digest(backup.record)!==expected)throw Error('Respaldo doble ya no es verificable.');
  }
  if(!downloads.local||!downloads.disk||!check.checked)throw Error('Exporta ambos JSON y confirma que los conservaste.');
 }
 function exportRecord(record,kind){
  const url=URL.createObjectURL(new Blob([JSON.stringify(record,null,2)],{type:'application/json'}));
  const a=document.createElement('a');a.href=url;a.download='MODELAR_01B_'+kind+'_'+String(record.saveId).replace(/[^a-z0-9_-]/gi,'').slice(0,22)+'.modelar.json';
  document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),120000);
  downloads[kind==='NAVEGADOR'?'local':'disk']=true;controls();
  tell('Descarga iniciada: comprueba que guardaste y puedes abrir los dos archivos. El navegador no puede certificar su recepción en disco.');
 }
 async function backupPhysical(){
  const folder=await workDirectory.getDirectoryHandle('Modelar_respaldos',{create:true}),name=preview.backupName;
  try{await folder.getFileHandle(name);throw Error('Ya existe un respaldo con este nombre: no se sobrescribirá.')}
  catch(e){if(e.name!=='NotFoundError')throw e}
  const record={schema:'modelar-f01b-v1',source:'carpeta-madre',sha256:preview.diskHash,record:preview.disk};
  const text=JSON.stringify(record),f=await folder.getFileHandle(name,{create:true}),writer=await f.createWritable();
  try{await writer.write(text);await writer.close()}catch(e){try{await writer.abort?.()}catch(_){}throw e}
  const verified=await(await f.getFile()).text();
  if(verified!==text||await digest(JSON.parse(verified).record)!==preview.diskHash)throw Error('El respaldo físico no se verificó; no se reemplazó el proyecto.');
  return name;
 }
 async function open(){
  if(busy)return;const ticket=++epoch;preview=null;downloads={local:false,disk:false};check.checked=false;
  $('b2FolderInspectDialog')?.close?.();if(!dlg.open)dlg.showModal();tell('Leyendo proyectos y verificando respaldos independientes…');controls();
  busy=true;controls();
  try{
   const staged=await prepare();if(ticket!==epoch)return;preview=staged;
   $('f01bSummary').textContent='Navegador · saveId '+staged.local.saveId+' · SHA '+staged.localHash.slice(0,16)+'… | Carpeta · saveId '+staged.disk.saveId+' · SHA '+staged.diskHash.slice(0,16)+'…';
   differences(staged.local,staged.disk);
   tell('Dos copias independientes verificadas en IndexedDB. Exporta ambos JSON y comprueba su descarga antes de adoptar o escribir.');
  }catch(e){tell('Solo lectura: '+e.message)}
  finally{busy=false;controls()}
 }
 async function apply(choice){
  if(busy||!preview)return;busy=true;controls();
  try{
   await recheck();
   let chosen=choice==='physical'?preview.disk:choice==='f9'?await idbGet(F9_EXIT_RESCUE_KEY):preview.local;
   valid(chosen);
   const prompt=choice==='physical'?'Se adoptará el proyecto físico SOLO EN EL NAVEGADOR y se reiniciará MODELAR. ¿Confirmas?':
    choice==='f9'?'Se restaurará la copia F9 SOLO EN EL NAVEGADOR, conservando bloqueo físico y respaldos. ¿Confirmas?':
    'Se escribirá en Modelar_proyecto.modelar.json la revisión del navegador DESPUÉS de crear y verificar respaldo físico. ¿Confirmas?';
   if(!window.confirm(prompt)){tell('Cancelado: no se han modificado los proyectos.');return}
   await recheck();
   if(choice==='browser'){
    if(await workDirectory.queryPermission({mode:'readwrite'})!=='granted')throw Error('Permiso físico de escritura no concedido.');
    const savedName=await backupPhysical();
    await recheck();
    // Conserva ModelarFolderStore.write y su verificación estricta de saveId.
    await window.ModelarFolderStore.write(workDirectory,preview.local,preview.disk.saveId);
    const physical=await window.ModelarFolderStore.read(workDirectory);
    if(!physical||await digest(physical.record)!==preview.localHash)throw Error('Escritura sin verificación; conserva el bloqueo y el respaldo '+savedName);
   }
   // Las claves F9 y F01A no se sobrescriben; la recuperación anterior queda disponible.
   await store(EDITOR_KEY,chosen);
   if(choice==='f9'){
    await store(F01_LOCK_KEY,{blocked:true,physicalSaveId:preview.disk.saveId,folderName:workDirectory.name,source:'F9',recordedAt:new Date().toISOString()});
    folderReconcileRequired=true;folderSyncPending=true;
   }else{
    await idbPut(F01_LOCK_KEY,null);
    if((await idbGet(F01_LOCK_KEY))?.blocked)throw Error('No se verificó liberación del bloqueo.');
    folderReconcileRequired=true;folderSyncPending=true;folderRevisionKnown=true;folderExpectedSaveId=chosen.saveId;folderSaveError=Error('Conciliación confirmada: reinicia para activar la escritura segura.');
   }
   updateMotherFolderUI();dlg.close();window.location.reload();
  }catch(e){console.error('F01B conciliación:',e);tell('Operación incompleta: '+e.message+'. No se habilita escritura sin verificación.')}
  finally{busy=false;controls()}
 }
 $('f01bOpen')?.addEventListener('click',()=>void open());
 $('f01bReload')?.addEventListener('click',()=>void open());
 $('f01bExportLocal')?.addEventListener('click',()=>{if(preview&&!busy)exportRecord(preview.local,'NAVEGADOR')});
 $('f01bExportDisk')?.addEventListener('click',()=>{if(preview&&!busy)exportRecord(preview.disk,'CARPETA')});
 check.addEventListener('change',controls);
 $('f01bAdoptDisk')?.addEventListener('click',()=>void apply('physical'));
 $('f01bWriteDisk')?.addEventListener('click',()=>void apply('browser'));
 $('f01bRestoreF9')?.addEventListener('click',()=>void apply('f9'));
 $('f01bCancel')?.addEventListener('click',()=>{if(!busy)dlg.close()});
 dlg.addEventListener('close',()=>{if(!busy){epoch++;preview=null;controls()}});
 window.ModelarF01B=Object.freeze({open,status:()=>({blocked:folderReconcileRequired,busy,prepared:!!preview})});
 controls();return window.ModelarF01B;
})();
