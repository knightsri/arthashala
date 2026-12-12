import { PDFDocument, type PDFFont, type PDFPage, StandardFonts, rgb } from 'pdf-lib';
import { formatValue } from './format.ts';
import type { ReportItem } from './model.ts';

/** Standard PDF fonts only cover WinAnsi; map common typography to safe equivalents. */
export function safe(s: string): string {
  return s
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[–—]/g, '-')
    .replace(/−/g, '-')
    .replace(/÷/g, '/')
    .replace(/×/g, 'x')
    .replace(/…/g, '...')
    .replace(/≥/g, '>=')
    .replace(/≤/g, '<=')
    .replace(/[^\x20-\x7E\u00A0-\u00FF\n]/g, '');
}

export interface ReportInput {
  title: string;
  householdName: string | null;
  notes: string;
  items: ReportItem[];
  changes: { label: string; before: number; after: number }[];
  version: string;
  buildHash: string;
}

const PAGE = { w: 612, h: 792, m: 54 };
const INK = rgb(0.165, 0.141, 0.2);
const MUTED = rgb(0.36, 0.33, 0.4);
const PRIMARY = rgb(0.357, 0.247, 0.549);

class Writer {
  page!: PDFPage;
  y = 0;
  constructor(
    private doc: PDFDocument,
    private font: PDFFont,
    private bold: PDFFont,
    private footer: string,
  ) {
    this.newPage();
  }

  newPage(): void {
    this.page = this.doc.addPage([PAGE.w, PAGE.h]);
    this.y = PAGE.h - PAGE.m;
    this.page.drawText(safe(this.footer), { x: PAGE.m, y: 28, size: 8, font: this.font, color: MUTED });
    this.page.drawText(String(this.doc.getPageCount()), { x: PAGE.w - PAGE.m - 10, y: 28, size: 8, font: this.font, color: MUTED });
  }

  ensure(h: number): void {
    if (this.y - h < PAGE.m + 20) this.newPage();
  }

  wrap(text: string, size: number, font: PDFFont, width: number): string[] {
    const out: string[] = [];
    for (const para of safe(text).split('\n')) {
      let line = '';
      for (const word of para.split(/\s+/)) {
        const tryLine = line ? `${line} ${word}` : word;
        if (font.widthOfTextAtSize(tryLine, size) > width && line) {
          out.push(line);
          line = word;
        } else line = tryLine;
      }
      out.push(line);
    }
    return out;
  }

  text(t: string, opts: { size?: number; bold?: boolean; color?: ReturnType<typeof rgb>; gap?: number; indent?: number } = {}): void {
    const size = opts.size ?? 10;
    const font = opts.bold ? this.bold : this.font;
    const x = PAGE.m + (opts.indent ?? 0);
    for (const line of this.wrap(t, size, font, PAGE.w - PAGE.m - x)) {
      this.ensure(size + 4);
      this.page.drawText(line, { x, y: this.y - size, size, font, color: opts.color ?? INK });
      this.y -= size + 4;
    }
    this.y -= opts.gap ?? 4;
  }

  row(cells: string[], widths: number[], opts: { bold?: boolean; size?: number } = {}): void {
    const size = opts.size ?? 9;
    this.ensure(size + 6);
    let x = PAGE.m;
    cells.forEach((c, i) => {
      const w = widths[i]!;
      let s = safe(c);
      const f = opts.bold ? this.bold : this.font;
      while (s.length > 1 && f.widthOfTextAtSize(s, size) > w - 6) s = `${s.slice(0, -2)}.`;
      this.page.drawText(s, { x, y: this.y - size, size, font: f, color: INK });
      x += w;
    });
    this.y -= size + 6;
  }

  rule(): void {
    this.ensure(10);
    this.page.drawLine({ start: { x: PAGE.m, y: this.y - 2 }, end: { x: PAGE.w - PAGE.m, y: this.y - 2 }, thickness: 0.5, color: rgb(0.85, 0.82, 0.78) });
    this.y -= 10;
  }
}

export async function buildReportPdf(r: ReportInput): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  doc.setTitle(safe(r.title));
  doc.setCreator('Arthashala - A school of Wealth');
  doc.setProducer(`Arthashala ${r.version}`);
  const fixed = new Date(0);
  doc.setCreationDate(fixed);
  doc.setModificationDate(fixed);
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  const w = new Writer(doc, font, bold, `Arthashala - A school of Wealth · Education only, not advice · Build ${r.buildHash.slice(0, 12)}`);

  w.text('ARTHASHALA - A SCHOOL OF WEALTH', { size: 8, bold: true, color: PRIMARY, gap: 2 });
  w.text(r.title, { size: 22, bold: true, gap: 2 });
  w.text(`${r.householdName ? `${r.householdName} · ` : ''}Prepared ${new Date().toLocaleDateString('en-US', { dateStyle: 'long' })} on this device`, { size: 9, color: MUTED, gap: 10 });
  if (r.notes.trim()) {
    w.text('Notes', { size: 12, bold: true });
    w.text(r.notes, { gap: 10 });
  }
  if (r.changes.length) {
    w.text('What changed since the last report', { size: 12, bold: true });
    w.row(['', 'Then', 'Now', 'Change'], [180, 110, 110, 104], { bold: true });
    for (const c of r.changes) w.row([c.label, formatValue(c.before, 'USD'), formatValue(c.after, 'USD'), formatValue(c.after - c.before, 'USD')], [180, 110, 110, 104]);
    w.y -= 8;
  }
  for (const item of r.items) {
    w.ensure(90);
    w.rule();
    w.text(item.title, { size: 14, bold: true, gap: 0 });
    w.text(`Tax year ${item.year} · added ${new Date(item.addedAt).toLocaleDateString('en-US')}`, { size: 8, color: MUTED, gap: 6 });
    w.text(`${item.headline.label}: ${formatValue(item.headline.value, item.headline.unit)}`, { size: 12, bold: true, color: PRIMARY, gap: 2 });
    w.text(item.meaning, { gap: 6 });
    for (const o of item.outputs) if (o.value !== '') w.row([o.label, formatValue(o.value, o.unit)], [300, 204]);
    if (item.note) w.text(`Note: ${item.note}`, { size: 9, gap: 4 });
    if (item.rules.length) {
      w.y -= 4;
      w.text('Rule values used', { size: 9, bold: true, gap: 0 });
      for (const rr of item.rules) w.text(`${rr.label}: ${rr.value} (${rr.overridden ? 'your override' : rr.status}${rr.source ? `; ${rr.source}` : ''})`, { size: 8, color: MUTED, gap: 0, indent: 8 });
      w.y -= 4;
    }
    if (item.assumptions.length) {
      w.text('Assumptions', { size: 9, bold: true, gap: 0 });
      for (const a of item.assumptions) w.text(`- ${a}`, { size: 8, color: MUTED, gap: 0, indent: 8 });
      w.y -= 6;
    }
  }
  w.rule();
  w.text('For education only. Not tax, legal or investment advice. Figures are estimates from the inputs, assumptions and rule values shown. Draft disclaimer pending attorney review.', { size: 8, color: MUTED });
  return doc.save();
}
