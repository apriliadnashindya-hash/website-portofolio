import { fallbackData } from "../site/app/portfolio-data.ts";
import fs from "node:fs";
const H = JSON.parse(fs.readFileSync("sheet-data/headers.json","utf8").replace(/^\uFEFF/,""));
const ops = [];
for (const [name, cols] of Object.entries(H)) {
  if (name === "site_settings") continue;
  const rows = fallbackData[name].map(r => cols.map(c => String(r[c] ?? "")));
  ops.push({op:"clear", range:`${name}!A2:Z300`});
  ops.push({op:"write", range:`${name}!A1`, data:[cols, ...rows]});
}
const meta = {
  site_title:["text","Title of the website"], site_description:["text","Meta description"], site_language:["text","Site language"],
  copyright_text:["text","Footer copyright"], footer_quote:["text","Quote in footer"], footer_quote_author:["text","Quote author"],
  show_experience:["boolean","Toggle experience section"], show_publications:["boolean","Toggle publications section"],
  show_awards:["boolean","Toggle awards section"], show_certifications:["boolean","Toggle certifications"], default_projects_limit:["number","Projects shown on home"]};
const ss = [["key","value","data_type","description"], ...fallbackData.site_settings.map(r => [r.key, r.value, ...meta[r.key]]), ["contact_form_endpoint","","url","Form submission API (e.g., Formspree)"], ["last_updated","2026-12-28","date","Last content update"]];
ops.push({op:"clear", range:"site_settings!A2:D100"});
ops.push({op:"write", range:"site_settings!A1", data:ss});
fs.writeFileSync("sheet-data/batch.json", JSON.stringify(ops));
console.log(ops.length);

