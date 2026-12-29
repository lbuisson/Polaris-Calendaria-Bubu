export function mockPack(){
  const docs=[];
  game.packs=new Map();
  const pack={collection:"world.registre-polaris",documentName:"JournalEntry",metadata:{packageType:"world"},getUserLevel:()=>0,
    getDocuments:async()=>docs,configure:async opts=>Object.assign(pack,opts)};
  foundry.documents={collections:{CompendiumCollection:{createCompendium:async()=>{
    game.packs.set(pack.collection,pack);return pack;
  }}},JournalEntry:{create:async(opts,{pack:id,broadcast})=>{
    if(broadcast!==false||id!==pack.collection)throw Error("Création hors du compendium");
    const doc={...opts,pack:id,getFlag(m,k){return this.flags[m]?.[k]},async update(patch,opts){
      if(opts.broadcast!==false)throw Error("Diffusion du registre");
      for(const [path,value] of Object.entries(patch)){const [,m,k]=path.split(".");this.flags[m][k]=value;}
      return this;
    }};
    docs.push(doc);return doc;
  }}};
  return {pack,docs};
}
