import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { facts, formatDay, groupByCategory, sourceUrl } from "./model";

const crimson = rgb(0.62, 0.04, 0.16);
const ink = rgb(0.10, 0.16, 0.22);
const paper = rgb(0.99, 0.97, 0.93);
const margin = 48;
const width = 499;

function printable(value) {
  return String(value || "")
    .replace(/₹/g, "Rs. ")
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[–—]/g, "-")
    .replace(/…/g, "...")
    .replace(/\s+/g, " ")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\x20-\x7e\xa0-\xff]/g, " ")
    .trim();
}

function lines(text, font, size) {
  const result = [];
  let line = "";
  for (const token of printable(text).split(/\s+/)) {
    let word = token;
    if (line && font.widthOfTextAtSize(`${line} ${word}`, size) > width) {
      result.push(line);
      line = "";
    }
    while (word && font.widthOfTextAtSize(word, size) > width) {
      let end = 1;
      while (end < word.length && font.widthOfTextAtSize(word.slice(0, end + 1), size) <= width) end++;
      result.push(word.slice(0, end));
      word = word.slice(end);
    }
    line = line ? `${line} ${word}` : word;
  }
  if (line) result.push(line);
  return result;
}

export async function createEditionPdf(edition) {
  const doc = await PDFDocument.create();
  const [serif, sans, bold] = await Promise.all([
    StandardFonts.TimesRomanBold, StandardFonts.Helvetica, StandardFonts.HelveticaBold,
  ].map((font) => doc.embedFont(font)));
  const date = formatDay(edition.date);
  doc.setTitle(`Samachar.AI | ${date}`);
  doc.setAuthor("Samachar.AI");
  let page;
  let y;

  function newPage() {
    page = doc.addPage([595, 842]);
    page.drawRectangle({ x: 0, y: 0, width: 595, height: 842, color: paper });
    page.drawRectangle({ x: 0, y: 836, width: 595, height: 6, color: crimson });
    page.drawText("Samachar", { x: margin, y: 779, font: serif, size: 35, color: ink });
    page.drawText(".AI", { x: margin + serif.widthOfTextAtSize("Samachar", 35), y: 779, font: serif, size: 35, color: crimson });
    page.drawText(`INDIA EDITION  /  ${date.toUpperCase()}`, { x: margin, y: 755, font: bold, size: 9, color: crimson });
    page.drawLine({ start: { x: margin, y: 744 }, end: { x: 547, y: 744 }, color: crimson, thickness: 1.6 });
    y = 713;
  }

  function write(value, font = sans, size = 11, color = ink, gap = 5) {
    const rows = lines(value, font, size);
    if (!rows.length) return;
    for (const row of rows) {
      if (y < 64) newPage();
      page.drawText(row, { x: margin, y, font, size, color });
      y -= size * 1.45;
    }
    y -= gap;
  }

  const groups = groupByCategory(edition.articles);
  newPage();
  write("The Daily Revision Edition", serif, 27);
  write(`${edition.articles.length} stories  /  Current affairs for aspirants`, sans, 11, ink, 22);
  write("IN THIS EDITION", bold, 10, crimson);
  for (const [category, articles] of groups) {
    if (y < 105) newPage();
    write(`${category}  /  ${articles.length}`, serif, 15);
    for (const article of articles) write(article.title);
    y -= 7;
  }

  newPage();
  for (const [category, articles] of groups) {
    if (y < 180) newPage();
    write(category, serif, 22, crimson, 9);
    for (const article of articles) {
      if (y < 150) newPage();
      write(article.title, serif, 17);
      const score = article.exam_relevance_score ? `${article.exam_relevance_score}/10 relevance` : "";
      write([article.source_name, score].filter(Boolean).join("  /  "), bold, 9, crimson, 7);
      write(article.summary);
      for (const [heading, items] of [["KEY POINTS", facts(article.key_points)], ["EXAM FACTS", facts(article.important_facts)]]) {
        if (items.length) {
          if (y < 100) newPage();
          write(heading, bold, 9, crimson);
          items.forEach((item, index) => write(`${index + 1}. ${item}`));
        }
      }
      if (sourceUrl(article)) write(`Source: ${sourceUrl(article)}`, sans, 8);
      y -= 14;
    }
  }

  const pages = doc.getPages();
  pages.forEach((sheet, index) => {
    sheet.drawLine({ start: { x: margin, y: 47 }, end: { x: 547, y: 47 }, color: crimson, thickness: 0.5 });
    sheet.drawText("SAMACHAR.AI  /  DAILY REVISION EDITION", { x: margin, y: 30, size: 8, font: bold, color: crimson });
    sheet.drawText(`${index + 1} / ${pages.length}`, { x: 507, y: 30, size: 8, font: sans, color: ink });
  });
  return doc.save();
}
