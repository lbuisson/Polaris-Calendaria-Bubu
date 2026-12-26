import assert from "node:assert/strict";
import {age,annualNext,valid,remaining} from "../agenda.mjs";
const a={dateToTimestamp:d=>Date.UTC(d.year,d.month-1,d.day,d.hour,d.minute)/1000,
 timestampToDate:t=>{const d=new Date(t*1000);return {year:d.getUTCFullYear(),month:d.getUTCMonth()+1,day:d.getUTCDate(),hour:d.getUTCHours(),minute:d.getUTCMinutes()};}};
const leap={year:544,month:2,day:29,hour:9,minute:0},now={year:567,month:2,day:28,hour:9,minute:0};
assert(valid(leap,a));assert(!valid({...leap,year:567},a));
assert.equal(age(leap,now),22);assert.equal(annualNext(leap,now,a).year,568);
assert.equal(remaining(90060),"1 j 1 h 1 min");
console.log("OK · échéances, anniversaires et années bissextiles");
