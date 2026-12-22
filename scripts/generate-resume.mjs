/**
 * Generates public/resume/Johannes-Acedo-Resume.pdf from the portfolio data files.
 * Dependency-free PDF writer (Helvetica, A4). Run: npm run resume
 * You can replace the output with your own designed PDF at any time — the site just links to it.
 */
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { siteConfig } from "../src/data/site.ts";
import { experiences } from "../src/data/experience.ts";
import {
  education,
  resumeContact,
  resumeHeadline,
  resumeSkills,
  resumeSummary,
  teaching,
} from "../src/data/resume.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outFile = join(root, "public", "resume", siteConfig.resume.fileName);

const PAGE = { width: 595.28, height: 841.89, margin: 50, top: 46, bottom: 54 };
const RIGHT = PAGE.width - PAGE.margin;
const CONTENT_WIDTH = RIGHT - PAGE.margin;
const COLORS = { text: [0.06, 0.09, 0.16], muted: [0.33, 0.39, 0.47], accent: [0.01, 0.45, 0.7] };

// Helvetica and Helvetica-Bold advance widths (1/1000 em) for ASCII 32–126, from the standard AFM metrics.
const WIDTHS = {
  regular: [
    278, 278, 355, 556, 556, 889, 667, 191, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556, 556, 556, 556, 556,
    556, 556, 556, 278, 278, 584, 584, 584, 556, 1015, 667, 667, 722, 722, 667, 611, 778, 722, 278, 500, 667, 556, 833,
    722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 278, 278, 278, 469, 556, 333, 556, 556, 500, 556,
    556, 278, 556, 556, 222, 222, 500, 222, 833, 556, 556, 556, 556, 333, 500, 278, 556, 500, 722, 500, 500, 500, 334,
    260, 334, 584,
  ],
  bold: [
    278, 333, 474, 556, 556, 889, 722, 238, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556, 556, 556, 556, 556,
    556, 556, 556, 333, 333, 584, 584, 584, 611, 975, 722, 722, 722, 722, 667, 611, 778, 722, 278, 556, 722, 611, 833,
    722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 333, 278, 333, 584, 556, 333, 556, 611, 556, 611,
    556, 333, 611, 611, 278, 278, 556, 278, 889, 611, 611, 611, 611, 389, 556, 333, 611, 556, 778, 556, 556, 500, 389,
    280, 389, 584,
  ],
};
// [regular, bold] widths and WinAnsi codes for the non-ASCII characters used in the content.
const SPECIAL_WIDTHS = {
  "—": [1000, 1000],
  "–": [556, 556],
  "•": [350, 350],
  "·": [278, 278],
  "’": [222, 278],
  "‘": [222, 278],
  "“": [333, 500],
  "”": [333, 500],
  "…": [1000, 1000],
};
const WIN_ANSI = { "—": 0x97, "–": 0x96, "•": 0x95, "·": 0xb7, "’": 0x92, "‘": 0x91, "“": 0x93, "”": 0x94, "…": 0x85 };

const normalize = (text) => text.replace(/→/g, "->");

function measure(text, size, bold = false) {
  let units = 0;
  for (const char of normalize(text)) {
    const code = char.charCodeAt(0);
    if (SPECIAL_WIDTHS[char]) units += SPECIAL_WIDTHS[char][bold ? 1 : 0];
    else if (code >= 32 && code <= 126) units += WIDTHS[bold ? "bold" : "regular"][code - 32];
    else units += 556;
  }
  return (units / 1000) * size;
}

function encode(text) {
  let out = "";
  for (const char of normalize(text)) {
    const code = WIN_ANSI[char] ?? char.charCodeAt(0);
    const ch = String.fromCharCode(code > 255 ? 63 : code);
    out += ch === "(" || ch === ")" || ch === "\\" ? `\\${ch}` : ch;
  }
  return out;
}

/** Wraps runs of regular/bold text into lines of words that fit maxWidth. */
function layoutRuns(runs, size, maxWidth) {
  const words = runs.flatMap(({ text, bold = false }) =>
    text
      .split(/\s+/)
      .filter(Boolean)
      .map((word) => ({ word, bold })),
  );
  const lines = [];
  let current = [];
  let width = 0;
  for (const item of words) {
    const wordWidth = measure(item.word, size, item.bold);
    const spaceWidth = current.length ? measure(" ", size) : 0;
    if (current.length && width + spaceWidth + wordWidth > maxWidth) {
      lines.push(current);
      current = [];
      width = 0;
    }
    width += (current.length ? measure(" ", size) : 0) + wordWidth;
    current.push(item);
  }
  if (current.length) lines.push(current);
  return lines;
}

// ---- Page layout -------------------------------------------------------------
const pages = [];
let page = { ops: [], annots: [] };
let y = PAGE.height - PAGE.top;

function newPage() {
  pages.push(page);
  page = { ops: [], annots: [] };
  y = PAGE.height - PAGE.top;
}

function ensure(space) {
  if (y - space < PAGE.bottom) newPage();
}

function drawText(text, x, baseline, { size, bold = false, color = COLORS.text }) {
  page.ops.push(
    `BT /${bold ? "F2" : "F1"} ${size} Tf ${color.join(" ")} rg ${x.toFixed(2)} ${baseline.toFixed(2)} Td (${encode(text)}) Tj ET`,
  );
}

function drawWords(words, x, baseline, size, color) {
  let cursor = x;
  for (let i = 0; i < words.length; ) {
    const bold = words[i].bold;
    let text = words[i].word;
    let j = i + 1;
    while (j < words.length && words[j].bold === bold) text += ` ${words[j++].word}`;
    if (i > 0) cursor += measure(" ", size);
    drawText(text, cursor, baseline, { size, bold, color });
    cursor += measure(text, size, bold);
    i = j;
  }
}

function paragraph(runs, { size = 10, color = COLORS.text, x = PAGE.margin, width = RIGHT - x, gap = 1.4 } = {}) {
  const normalized = typeof runs === "string" ? [{ text: runs }] : runs;
  for (const words of layoutRuns(normalized, size, width)) {
    ensure(size * gap);
    drawWords(words, x, y, size, color);
    y -= size * gap;
  }
}

function bullet(runs, { size = 9.5 } = {}) {
  const normalized = typeof runs === "string" ? [{ text: runs }] : runs;
  const x = PAGE.margin + 12;
  layoutRuns(normalized, size, RIGHT - x).forEach((words, index) => {
    ensure(size * 1.4);
    if (index === 0) drawText("•", PAGE.margin + 2, y, { size, color: COLORS.accent });
    drawWords(words, x, y, size, COLORS.text);
    y -= size * 1.4;
  });
}

function heading(text) {
  y -= 8;
  ensure(48);
  drawText(text.toUpperCase(), PAGE.margin, y, { size: 10.5, bold: true, color: COLORS.accent });
  y -= 7;
  page.ops.push(`${COLORS.accent.join(" ")} RG 0.6 w ${PAGE.margin} ${y.toFixed(2)} m ${RIGHT} ${y.toFixed(2)} l S`);
  y -= 15;
}

/** A bold entry title with a right-aligned date, e.g. "Role — Company        May 2023 — Sep 2025". */
function entryTitle(title, date) {
  ensure(60);
  const dateWidth = measure(date, 9);
  drawText(date, RIGHT - dateWidth, y, { size: 9, color: COLORS.muted });
  paragraph([{ text: title, bold: true }], { size: 11, width: CONTENT_WIDTH - dateWidth - 16, gap: 1.4 });
}

function contactRow(items, size = 9) {
  const separator = "   ·   ";
  ensure(size * 1.7);
  let x = PAGE.margin;
  items.forEach((item, index) => {
    const separatorWidth = index ? measure(separator, size) : 0;
    const itemWidth = measure(item.text, size);
    if (index && x + separatorWidth + itemWidth > RIGHT) {
      y -= size * 1.5;
      x = PAGE.margin;
    } else if (index) {
      drawText(separator, x, y, { size, color: COLORS.muted });
      x += separatorWidth;
    }
    drawText(item.text, x, y, { size, color: item.uri ? COLORS.accent : COLORS.muted });
    if (item.uri) page.annots.push({ rect: [x, y - 2, x + itemWidth, y + size], uri: item.uri });
    x += itemWidth;
  });
  y -= size * 1.7;
}

const stripProtocol = (url) => url.replace(/^https?:\/\/(www\.)?/, "");

// ---- Content -------------------------------------------------------------------
drawText(siteConfig.fullName, PAGE.margin, y, { size: 24, bold: true });
y -= 22;
drawText(resumeHeadline, PAGE.margin, y, { size: 12, color: COLORS.accent });
y -= 20;
contactRow([
  { text: resumeContact.phone, uri: `tel:${resumeContact.phone.replace(/\s/g, "")}` },
  { text: siteConfig.email, uri: `mailto:${siteConfig.email}` },
  { text: resumeContact.location },
]);
contactRow([
  { text: stripProtocol(siteConfig.url), uri: siteConfig.url },
  { text: stripProtocol(siteConfig.socials.linkedin), uri: siteConfig.socials.linkedin },
  { text: stripProtocol(siteConfig.socials.github), uri: siteConfig.socials.github },
]);

heading("Professional Summary");
paragraph(resumeSummary, { size: 10 });

heading("Technical Skills");
const LABEL_WIDTH = 140;
for (const { label, value } of resumeSkills) {
  const lines = layoutRuns([{ text: value }], 9.5, CONTENT_WIDTH - LABEL_WIDTH);
  ensure(lines.length * 9.5 * 1.45);
  drawText(label, PAGE.margin, y, { size: 9.5, bold: true });
  for (const words of lines) {
    drawWords(words, PAGE.margin + LABEL_WIDTH, y, 9.5, COLORS.muted);
    y -= 9.5 * 1.45;
  }
  y -= 1.5;
}

heading("Professional Experience");
experiences.forEach((job, index) => {
  if (index) y -= 6;
  entryTitle(`${job.role} — ${job.company}`, job.period);
  paragraph(`${job.location}${job.client ? `  ·  Client: ${job.client}` : ""}`, { size: 9, color: COLORS.muted, gap: 1.7 });
  paragraph(job.summary, { size: 9.5 });
  y -= 2;
  for (const highlight of job.highlights ?? []) bullet(highlight);
  if (job.projects?.length) {
    y -= 2;
    paragraph([{ text: "Key projects:", bold: true }], { size: 9.5 });
    for (const project of job.projects) bullet([{ text: project.name, bold: true }, { text: `– ${project.description}` }]);
  }
  if (job.responsibilities?.length) {
    y -= 2;
    paragraph([{ text: "Responsibilities:", bold: true }], { size: 9.5 });
    for (const responsibility of job.responsibilities) bullet(responsibility);
  }
  y -= 2;
  paragraph([{ text: "Technical Environment:", bold: true }, { text: job.technologies.join(", ") }], {
    size: 8.5,
    color: COLORS.muted,
  });
});

heading("Teaching Experience");
teaching.forEach((role, index) => {
  if (index) y -= 6;
  entryTitle(`${role.role} — ${role.institution}`, role.period);
  paragraph(role.location, { size: 9, color: COLORS.muted, gap: 1.7 });
  paragraph(role.description, { size: 9.5 });
});

heading("Education");
entryTitle(`${education.degree}, ${education.major}`, `Graduated ${education.graduated}`);
paragraph(`${education.school}  ·  ${education.location}`, { size: 9, color: COLORS.muted });

pages.push(page);

// ---- PDF assembly ----------------------------------------------------------------
const objects = [];
const add = (body) => objects.push(body);
const catalogId = add(null);
const pagesId = add(null);
const fontRegular = add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>");
const fontBold = add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>");

const pageIds = pages.map(({ ops, annots }, index) => {
  const footerText = `${siteConfig.fullName} — Resume  ·  Page ${index + 1} of ${pages.length}`;
  const footer = `BT /F1 8 Tf ${COLORS.muted.join(" ")} rg ${PAGE.margin} 30 Td (${encode(footerText)}) Tj ET`;
  const stream = [...ops, footer].join("\n");
  const contentId = add(`<< /Length ${Buffer.byteLength(stream, "latin1")} >>\nstream\n${stream}\nendstream`);
  const annotIds = annots.map(({ rect, uri }) =>
    add(
      `<< /Type /Annot /Subtype /Link /Rect [${rect.map((n) => n.toFixed(2)).join(" ")}] /Border [0 0 0] /A << /S /URI /URI (${encode(uri)}) >> >>`,
    ),
  );
  const annotsEntry = annotIds.length ? ` /Annots [${annotIds.map((id) => `${id} 0 R`).join(" ")}]` : "";
  return add(
    `<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 ${PAGE.width} ${PAGE.height}] /Resources << /Font << /F1 ${fontRegular} 0 R /F2 ${fontBold} 0 R >> >> /Contents ${contentId} 0 R${annotsEntry} >>`,
  );
});

objects[catalogId - 1] = `<< /Type /Catalog /Pages ${pagesId} 0 R >>`;
objects[pagesId - 1] = `<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(" ")}] /Count ${pageIds.length} >>`;
const infoId = add(
  `<< /Title (${encode(`${siteConfig.fullName} — Resume`)}) /Author (${encode(siteConfig.fullName)}) /Subject (${encode(resumeHeadline)}) >>`,
);

let pdf = "%PDF-1.4\n%\xE2\xE3\xCF\xD3\n";
const offsets = [];
objects.forEach((body, index) => {
  offsets.push(Buffer.byteLength(pdf, "latin1"));
  pdf += `${index + 1} 0 obj\n${body}\nendobj\n`;
});
const xref = Buffer.byteLength(pdf, "latin1");
pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
pdf += offsets.map((offset) => `${String(offset).padStart(10, "0")} 00000 n \n`).join("");
pdf += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R /Info ${infoId} 0 R >>\nstartxref\n${xref}\n%%EOF\n`;

mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, Buffer.from(pdf, "latin1"));
console.log(`Resume written to ${outFile} (${pages.length} page${pages.length > 1 ? "s" : ""})`);
