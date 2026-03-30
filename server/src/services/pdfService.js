import PDFDocument from "pdfkit";

const drawDivider = (doc) => {
  const y = doc.y;
  doc
    .moveTo(doc.page.margins.left, y)
    .lineTo(doc.page.width - doc.page.margins.right, y)
    .strokeColor("#d1d5db")
    .lineWidth(1)
    .stroke();
  doc.moveDown();
};

const writeParagraph = (doc, text) => {
  if (!text) {
    return;
  }
  doc.font("Helvetica").fontSize(11).fillColor("#1f2937").text(String(text), {
    align: "left",
    lineGap: 3
  });
  doc.moveDown(0.7);
};

const writeBulletList = (doc, items = []) => {
  items.forEach((item) => {
    doc
      .font("Helvetica")
      .fontSize(11)
      .fillColor("#1f2937")
      .text(`• ${String(item)}`, {
        indent: 10,
        lineGap: 3
      });
    doc.moveDown(0.3);
  });
  doc.moveDown(0.5);
};

const writeKeyValueRows = (doc, rows = []) => {
  rows.forEach((row) => {
    doc.font("Helvetica-Bold").fontSize(11).fillColor("#166534").text(row.label);
    doc.font("Helvetica").fontSize(11).fillColor("#1f2937").text(String(row.value), {
      lineGap: 3
    });
    doc.moveDown(0.6);
  });
};

const writeObjectCards = (doc, items = [], fields = []) => {
  items.forEach((item, index) => {
    doc
      .font("Helvetica-Bold")
      .fontSize(12)
      .fillColor("#111827")
      .text(item.title || item.name || item.metric || `Item ${index + 1}`);
    doc.moveDown(0.3);
    fields.forEach((field) => {
      if (item[field.key] !== undefined && item[field.key] !== "") {
        doc
          .font("Helvetica-Bold")
          .fontSize(10)
          .fillColor("#166534")
          .text(field.label);
        doc
          .font("Helvetica")
          .fontSize(11)
          .fillColor("#1f2937")
          .text(String(item[field.key]), {
            lineGap: 3
          });
        doc.moveDown(0.3);
      }
    });
    doc.moveDown(0.5);
  });
};

export const streamProjectPdf = ({ title, subtitle, sections, res }) => {
  const doc = new PDFDocument({ margin: 48, size: "A4" });
  res.setHeader("Content-Type", "application/pdf");
  res.setHeader(
    "Content-Disposition",
    `attachment; filename="${title.toLowerCase().replace(/\s+/g, "-")}.pdf"`
  );

  doc.pipe(res);

  doc.font("Helvetica-Bold").fontSize(24).fillColor("#14532d").text(title);
  if (subtitle) {
    doc.moveDown(0.3);
    doc.font("Helvetica").fontSize(11).fillColor("#4b5563").text(subtitle);
  }
  doc.moveDown();
  drawDivider(doc);

  sections.forEach((section) => {
    doc.font("Helvetica-Bold").fontSize(16).fillColor("#166534").text(section.heading);
    doc.moveDown(0.5);

    if (section.intro) {
      writeParagraph(doc, section.intro);
    }

    if (section.paragraphs?.length) {
      section.paragraphs.forEach((paragraph) => writeParagraph(doc, paragraph));
    }

    if (section.bullets?.length) {
      writeBulletList(doc, section.bullets);
    }

    if (section.rows?.length) {
      writeKeyValueRows(doc, section.rows);
    }

    if (section.cards?.length) {
      writeObjectCards(doc, section.cards, section.fields || []);
    }

    drawDivider(doc);
  });

  doc.end();
};
