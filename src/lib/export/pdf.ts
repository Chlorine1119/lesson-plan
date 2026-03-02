import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

export async function exportAsPdfBuffer(title: string, sections: Array<{ title: string; content: string }>) {
  const pdf = await PDFDocument.create();
  const page = pdf.addPage([595, 842]);
  const font = await pdf.embedFont(StandardFonts.Helvetica);

  let y = 800;
  page.drawText(title, { x: 40, y, size: 18, font, color: rgb(0.1, 0.1, 0.1) });
  y -= 30;

  for (const section of sections) {
    page.drawText(section.title, { x: 40, y, size: 14, font });
    y -= 18;
    page.drawText(section.content.slice(0, 120), { x: 50, y, size: 11, font });
    y -= 24;
    if (y < 80) {
      y = 760;
      pdf.addPage([595, 842]);
    }
  }

  return Buffer.from(await pdf.save());
}
