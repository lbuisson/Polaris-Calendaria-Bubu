import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {edition,crossed,ambience} from "../vigie.mjs";
const events=JSON.parse(readFileSync(new URL("../chronologie.json",import.meta.url)));
const date={year:567,month:9,day:12};
const bulletins=edition(events,date,"day",{});
assert(bulletins.some(e=>e.text.includes("pieuvres")));
assert(!edition(events,{...date,day:11},"day",{}).some(e=>e.text.includes("pieuvres")));
assert.equal(edition(events,{year:568,month:1,day:6},"day",{}).length,2);
assert.equal(edition(events,{year:568,month:1,day:6},"day",{},false,true).length,3);
assert.equal(crossed({year:567,month:1,day:1},{year:568,month:1,day:6}).length,2);
assert(!crossed(date,date).length);
assert(!edition(events,{year:567,month:3,day:1},"day",{}).some(e=>e.label.includes("Mère")));
console.log("OK · gazette, jours de diffusion et sauts de temps");

assert.equal(ambience(date,"city",-1,-1),"");
assert.equal(ambience({...date,hour:21},"ambassades",7,20),"Ambassades · éclairage tamisé");
assert.equal(ambience({...date,hour:21},"equinoxe",7,20),"Équinoxe · activité continue");
