import {MODULE,check,confirm,primary} from "./core.mjs";

const id="world.registre-polaris",marker="registre2";
const fields=["alerts","cycles","groups","deliveries","voyages"];
const owner={GAMEMASTER:"OWNER",ASSISTANT:"OWNER",TRUSTED:"NONE",PLAYER:"NONE"};
let saved,loading,loadedPack;
const revision="revisionRegistre";
// Un compendium masqué ne suffit pas. Les écritures restent sans diffusion.
// Les autres MJ ne reçoivent qu’un numéro et relisent avec leurs propres droits.
async function changed(){
  try{await game.settings.set(MODULE,revision,(game.settings.get(MODULE,revision)??0)+1);}
  catch(e){ui.notifications.warn("Registre écrit. Les autres MJ doivent recharger leur session.");}
}
const flag=(doc,k)=>doc?.getFlag?.(MODULE,k);
const error=()=>Error("Registre Polaris indisponible. Contrôlez les droits et le contenu du compendium Registre Polaris.");
function validate(pack){
  if(pack?.collection!==id||pack.documentName!=="JournalEntry"||pack.metadata.packageType!=="world"||
     !["PLAYER","TRUSTED"].every(k=>["NONE","INHERIT"].includes(pack.ownership?.[k]))||
     Array.from(game.users).some(u=>!u.isGM&&pack.getUserLevel(u)>0))throw error();
  return pack;
}
function old(){
  const docs=Array.from(game.journal??[]).filter(j=>flag(j,marker));
  if(docs.length>1)throw Error("Deux registres Polaris détectés. Vérifiez les journaux du monde.");
  const doc=docs[0];
  if(doc&&Object.entries(doc.ownership).some(([k,v])=>v>0&&!game.users.find(u=>u.id===k)?.isGM))throw Error("Rétablissez les droits privés du registre Polaris avant utilisation.");
  return doc;
}
export function legacy(){return game.user.isGM&&!!old();}
export async function loadLedger(force=false){
  if(!game.user?.isGM)return;
  while(loading)await loading;
  const pack=game.packs?.get(id);
  if(!pack){
    if(loadedPack||game.settings?.get?.(MODULE,revision)>0||Array.from(game.journal??[]).some(j=>flag(j,"transfert341")))throw error();
    return;
  }
  validate(pack);
  if(!force&&loadedPack===pack&&saved)return;
  loading=(async()=>{
    const docs=await pack.getDocuments();
    if(docs.length!==1||!flag(docs[0],marker)||!Object.values(snapshot(docs[0])).every(Array.isArray))throw error();
    loadedPack=pack;saved=docs[0];
  })();
  try{await loading;}finally{loading=null;}
}
export function readLedger(field){
  if(!game.user.isGM)return [];
  const doc=old();
  if(!doc&&saved)validate(game.packs.get(id));
  return flag(doc??saved,field)??[];
}
const snapshot=doc=>Object.fromEntries(fields.map(k=>[k,flag(doc,k)??[]]));
async function create(data){
  check();
  if(!game.packs||game.packs.get(id))throw error();
  const Pack=foundry.documents.collections.CompendiumCollection;
  const pack=await Pack.createCompendium({name:"registre-polaris",label:"Registre Polaris",type:"JournalEntry",ownership:{...owner}});
  if(pack?.collection!==id)throw error();
  await pack.configure({ownership:{...owner},locked:false});
  validate(pack);check();
  const doc=await foundry.documents.JournalEntry.create({name:"Polaris · Registre du MJ",ownership:{default:0},
    flags:{[MODULE]:{[marker]:true,...data}}},{pack:id,broadcast:false});
  if(!doc)throw error();
  loadedPack=pack;saved=doc;
  await loadLedger(true);
}
let queue=Promise.resolve();
function serialize(fn){
  const task=queue.then(fn);
  queue=task.catch(()=>{});
  return task;
}
export async function writable(){
  check();
  await loadLedger();
  if(legacy())throw Error("Reprenez d’abord le registre depuis le tableau Polaris. Les anciennes données restent consultables.");
  if(saved&&validate(game.packs.get(id)).locked)throw error();
  check();
}
export function record(field,modify){
  return serialize(async()=>{
    if(field!=="reviews"&&!fields.includes(field))throw error();
    await loadLedger(true);
    await writable();
    const next=modify(readLedger(field));
    if(!Array.isArray(next))throw error();
    check();
    if(!saved)await create({[field]:next});
    else if(!await saved.update({["flags."+MODULE+"."+field]:next},{broadcast:false}))throw error();
    await changed();
  });
}
// Une seule écriture privée par bilan. Une interruption ne peut pas
// enregistrer les échéances sans les alertes, ni solder le bilan seul.
export function completeReview(build){
  return commitLists(["reviews","cycles","alerts","notices"],()=>build(readLedger("reviews")));
}
// La clôture d'une gazette entière et la mise à jour des envois sont
// indissociables. Aucune tentative ne rejoint l'ancien journal du monde.
export function updateDispatches(build){
  return commitLists(["pendingDeliveries","deliveries"],()=>{
    const pending=readLedger("pendingDeliveries");
    if(!Array.isArray(pending))throw error();
    return build(pending,readLedger("deliveries"));
  },true);
}
function commitLists(allowed,build,initialize=false){
  return serialize(async()=>{
    await loadLedger(true);
    await writable();
    const patch=build();
    const data={};
    for(const [field,rows] of Object.entries(patch)){
      if(!allowed.includes(field)||!Array.isArray(rows))throw error();
      data["flags."+MODULE+"."+field]=rows;
    }
    check();
    if(!saved&&initialize)await create(patch);
    else if(!saved||!await saved.update(data,{broadcast:false}))throw error();
    await changed();
  });
}
export async function migrateLedger(){
  check();
  const original=old();
  if(!original)return "Registre déjà repris.";
  const data=snapshot(original),stamp=JSON.stringify(data);
  if(!Object.values(data).every(Array.isArray))throw error();
  const counts=Object.values(data).map(x=>x.length).join(" / ");
  if(!await confirm("Reprendre le registre Polaris ?",[
    "Alertes / suivis / groupes / envois / voyages · "+counts,
    "Sauvegardez le monde et déconnectez les joueurs avant de confirmer.",
    "Après copie et relecture dans le compendium réservé aux MJ, les cinq listes seront retirées de l’ancien journal. Le journal et ses autres données restent en place.",
    "Cette opération ne rappelle pas les données déjà reçues. Rechargez les sessions après la reprise."
  ].join("\n")))return "Reprise annulée.";
  return serialize(async()=>{
    check();
    if(Array.from(game.users).some(u=>u.active&&!u.isGM))throw Error("Déconnectez les joueurs avant la reprise.");
    await loadLedger(true);
    if(!saved)await create(data);
    check();
    if(old()!==original||JSON.stringify(snapshot(original))!==stamp||
       JSON.stringify(snapshot(saved))!==stamp||Array.from(game.users).some(u=>u.active&&!u.isGM))
      throw Error("Écart de reprise. Les données de l’ancien journal sont conservées.");
    validate(game.packs.get(id));
    const patch=Object.fromEntries([...fields,marker].map(k=>["flags."+MODULE+".-="+k,null]));
    patch["flags."+MODULE+".transfert341"]=true;
    if(!await original.update(patch)||old()||fields.some(k=>flag(original,k)!=null))throw error();
    await changed();
    return "Registre repris et vérifié. Rechargez les sessions.";
  });
}
export function watchLedger(refresh){
  Hooks.once("init",()=>game.settings.register(MODULE,revision,{
    type:Number,scope:"world",restricted:true,config:false,default:0,
    onChange:()=>{
      if(game.user?.isGM&&!primary())loadLedger(true).then(()=>refresh()).catch(e=>ui.notifications.warn(e.message));
    }
  }));
  for(const name of ["createJournalEntry","updateJournalEntry","deleteJournalEntry"]){
    Hooks.on(name,doc=>{
      if(!game.user?.isGM||doc.pack!==id)return;
      if(name==="deleteJournalEntry")saved=null;
      loadLedger(true).then(()=>refresh()).catch(e=>console.warn(MODULE,e.message));
    });
  }
}
