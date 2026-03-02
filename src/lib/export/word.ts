import { Document, Packer, Paragraph } from "docx";

export async function exportAsWordBuffer(title: string, sections: Array<{ title: string; content: string }>) {
  const doc = new Document({
    sections: [
      {
        children: [
          new Paragraph({ text: title, heading: "Heading1" }),
          ...sections.flatMap((s) => [
            new Paragraph({ text: s.title, heading: "Heading2" }),
            new Paragraph({ text: s.content })
          ])
        ]
      }
    ]
  });

  return Packer.toBuffer(doc);
}
