import { fallbackData } from "../site/app/portfolio-data.ts";
import fs from "node:fs";
const H = JSON.parse(fs.readFileSync("sheet-data/headers.json","utf8").replace(/^\uFEFF/,""));
const L = i => String.fromCharCode(65+i);
const ops=[];
for (const [name, cols] of Object.entries(H)) {
  if (name==="site_settings") continue;
  const rows = fallbackData[name]; if(!rows.length) continue;
  for (const c of ["published","is_current","featured"]) {
    const i = cols.indexOf(c); if (i<0 || !rows.some(r=>c in r)) continue;
    ops.push({op:"write", range:`${name}!${L(i)}2:${L(i)}${rows.length+1}`, data: rows.map(r=>[r[c]==="TRUE"])});
  }
}
const ss=[["show_experience"],["show_publications"],["show_awards"],["show_certifications"]];
fs.writeFileSync("sheet-data/bool.json", JSON.stringify(ops),"utf8"); console.log(ops.length);
