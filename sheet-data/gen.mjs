import { fallbackData } from "../site/app/portfolio-data.ts";
import fs from "node:fs";
const H = {
  site_settings: ["key","value"],
  profile: ["id","full_name","short_name","eyebrow","headline","rotating_titles","summary","location","email","phone","photo_url","resume_url","availability_text","primary_cta_label","primary_cta_url","secondary_cta_label","secondary_cta_url","published"],
  navigation: ["id","label","section_id","sort_order","published"],
  services: ["id","title","icon_key","short_description","sort_order","published"],
  projects: ["id","slug","title","category","short_description","long_description","tech_tags","image_url","repository_url","demo_url","project_date","featured","sort_order","published"],
  experience: ["id","job_title","company","employment_type","location","start_date","end_date","is_current","summary","achievements","sort_order","published","evidence_label","evidence_url"],
  education: ["id","institution","degree","major","start_year","end_year","gpa","description","thesis_title","sort_order","published"],
  skills: ["id","skill_name","skill_group","proficiency_label","icon_key","sort_order","published"],
  publications: ["id","title","authors","venue","publication_year","doi_or_url","sort_order","published"],
  awards: ["id","title","issuer","award_date","description","sort_order","published"],
  certifications: ["id","name","issuer","issue_year","credential_id","credential_url","sort_order","published"],
  social_links: ["id","platform","label","url","icon_key","sort_order","published"],
  contact_items: ["id","contact_type","label","value","url","icon_key","sort_order","published"],
};
const q = (v) => `"${String(v ?? "").replaceAll('"','""')}"`;
for (const [name, cols] of Object.entries(H)) {
  const rows = fallbackData[name];
  const lines = [cols.map(q).join(",")];
  for (const r of rows) lines.push(cols.map((c) => q(r[c])).join(","));
  fs.writeFileSync(`sheet-data/${name}.csv`, "\uFEFF" + lines.join("\r\n") + "\r\n");
}
