import { experience } from "../data/experience";
import { profile } from "../data/profile";
import { projects, showProjects } from "../data/projects";
import { skillCategories, skills } from "../data/skills";

type Line = { text: string; size: number; bold: boolean; gap: number };

const wrapText = (text: string, max: number) =>
  text.split(" ").reduce<string[]>((lines, word) => {
    const last = lines[lines.length - 1];
    if (last !== undefined && `${last} ${word}`.length <= max) lines[lines.length - 1] = `${last} ${word}`;
    else lines.push(word);
    return lines;
  }, []);

function resumeLines() {
  const lines: Line[] = [];
  const add = (text: string, size = 10, bold = false, gap = 0) =>
    wrapText(text, size > 14 ? 50 : 92).forEach((t, i) => lines.push({ text: t, size, bold, gap: i ? 0 : gap }));
  const heading = (text: string) => add(text, 12, true, 12);

  add(profile.name, 22, true);
  add(profile.positioning.join(" | "), 10, false, 4);
  add([profile.location, profile.email].filter(Boolean).join(" | "));
  add([profile.linkedin, profile.github].filter(Boolean).join(" | ").replace(/https:\/\//g, ""));
  heading("Profile");
  add(`${profile.summary} ${profile.experienceSummary}`);
  heading("Skills");
  skillCategories.forEach((category) => {
    const names = skills.filter((s) => s.category === category).map((s) => s.tech.name);
    add(`${category}: ${names.join(", ")}`, 10, false, 2);
  });
  heading("Experience");
  const { title, company, dates } = profile.role;
  add([title, company, dates].filter(Boolean).join(" | "), 10, true, 2);
  experience.forEach((item) => {
    add(item.title, 10, true, 4);
    add(item.text);
  });
  if (showProjects) {
    heading("Selected work");
    projects.forEach((p) => {
      add(`${p.title}${p.status === "In development" ? " (in development)" : ""}`, 10, true, 4);
      add(p.description);
    });
  }
  return lines;
}

/** Builds a small text-only PDF from the data files, so the resume always matches the site. */
export function buildResumePdf() {
  const pages: string[] = [];
  let y = 0;
  let page = "";
  for (const line of resumeLines()) {
    const height = line.size * 1.4 + line.gap;
    if (y - height < 50) {
      if (page) pages.push(page);
      page = "";
      y = 800;
    }
    y -= height;
    // Plain ASCII only: byte offsets below rely on one byte per character.
    const safe = line.text.replace(/[’‘]/g, "'").replace(/[–—]/g, "-").replace(/[^\x20-\x7e]/g, "").replace(/[\\()]/g, "\\$&");
    page += `BT /F${line.bold ? 2 : 1} ${line.size} Tf 50 ${y.toFixed(1)} Td (${safe}) Tj ET\n`;
  }
  pages.push(page);

  const font = (name: string) => `<</Type/Font/Subtype/Type1/BaseFont/${name}>>`;
  const objects = ["<</Type/Catalog/Pages 2 0 R>>", "", font("Helvetica"), font("Helvetica-Bold")];
  const kids: string[] = [];
  pages.forEach((content) => {
    const id = objects.length + 1;
    kids.push(`${id} 0 R`);
    objects.push(
      `<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Resources<</Font<</F1 3 0 R/F2 4 0 R>>>>/Contents ${id + 1} 0 R>>`,
      `<</Length ${content.length}>>stream\n${content}endstream`,
    );
  });
  objects[1] = `<</Type/Pages/Kids[${kids.join(" ")}]/Count ${kids.length}>>`;

  let pdf = "%PDF-1.4\n";
  const offsets = objects.map((body, i) => {
    const at = pdf.length;
    pdf += `${i + 1} 0 obj\n${body}\nendobj\n`;
    return at;
  });
  const xref = pdf.length;
  const table = offsets.map((at) => `${String(at).padStart(10, "0")} 00000 n \n`).join("");
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n${table}`;
  return `${pdf}trailer\n<</Size ${objects.length + 1}/Root 1 0 R>>\nstartxref\n${xref}\n%%EOF`;
}

export function downloadResume() {
  const url = URL.createObjectURL(new Blob([buildResumePdf()], { type: "application/pdf" }));
  Object.assign(document.createElement("a"), {
    href: url,
    download: `${profile.name.replace(/\s+/g, "-")}-Resume.pdf`,
  }).click();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}
