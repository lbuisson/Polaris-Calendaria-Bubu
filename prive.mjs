import {MODULE} from "./core.mjs";
import {loadLedger,readLedger} from "./coffre.mjs";

// Le contenu d'un chuchotement Foundry est répliqué chez les autres
// clients. Seuls une référence opaque et un libellé neutre y figurent.
const queryName="polaris-calendaria.lecture";
export const placeholder="Transmission privée · Polaris";
let refreshing;
export async function readPrivate({messageId}={}, {user}={}){
  // L'identité provient du contexte de requête fourni par Foundry.
  // Une référence, un identifiant ou un rôle déclaré dans les données
  // de l'appelant ne constitue jamais une autorisation.
  if(!game.user?.isGM||typeof messageId!=="string"||!user?.id)return null;
  const message=game.messages.get(messageId);
  const receipt=message?.getFlag(MODULE,"receipt");
  if(!receipt||!message.author?.isGM||!message.whisper.includes(user.id))return null;
  refreshing??=loadLedger(true).finally(()=>{refreshing=null;});
  await refreshing;
  if(!game.user?.isGM||game.messages.get(messageId)!==message||game.users.get(user.id)!==user)return null;
  const matches=x=>x.receipt===receipt&&x.author===message.author.id&&x.private===true;
  const pending=readLedger("pendingDeliveries").find(matches);
  const data=pending??readLedger("deliveries").find(x=>matches(x)&&x.messageId===messageId);
  if(!data||(!user.isGM&&!data.players?.includes(user.id)))return null;
  const rows=pending?.rows??readLedger("deliveries").filter(x=>matches(x)&&x.messageId===messageId);
  if(!rows.length||rows.some(r=>!r.ids.includes(user.id)))return null;
  return {title:data.title,items:rows.map(({label,text})=>({label,text}))};
}

async function retrieve(message){
  const request={messageId:message.id};
  if(game.user.isGM)return readPrivate(request,{user:game.user});
  const gm=message.author?.active&&message.author.isGM?message.author:game.users.activeGM;
  if(!gm?.isGM||!gm.active)return null;
  return gm.query(queryName,request,{timeout:5000});
}

export function renderPrivate(message,html){
  if(!message.getFlag(MODULE,"receipt")||!message.whisper.length||!message.whisper.includes(game.user.id))return;
  const host=html.querySelector(".message-content");
  if(!host)return;
  const doc=host.ownerDocument;
  const button=doc.createElement("button");
  button.type="button";
  button.onclick=async()=>{
    button.disabled=true;
    button.textContent="Lecture de la transmission…";
    try{
      const data=await retrieve(message);
      if(!data?.items?.length)throw Error();
      const section=doc.createElement("section");
      section.className="pc-card";
      const header=doc.createElement("header");header.textContent=data.title;section.append(header);
      for(const row of data.items){
        const p=doc.createElement("p"),strong=doc.createElement("strong");
        strong.textContent=row.label;p.append(strong,doc.createTextNode(row.text));section.append(p);
      }
      host.replaceChildren(section);
    }catch{
      button.textContent="Transmission indisponible · Réessayer avec un MJ connecté";
      button.disabled=false;
    }
  };
  host.replaceChildren(button);
  return button.onclick();
}
export function registerPrivate(){
  if(!globalThis.CONFIG?.queries)return;
  CONFIG.queries[queryName]=readPrivate;
  Hooks.on("renderChatMessageHTML",renderPrivate);
}
