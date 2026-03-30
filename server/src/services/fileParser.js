import fs from "fs/promises";
import pdfParse from "pdf-parse";

export const extractTextFromFile = async (file) => {
  if (!file) {
    return "";
  }

  if (file.mimetype === "text/plain") {
    return fs.readFile(file.path, "utf-8");
  }

  if (file.mimetype === "application/pdf") {
    const buffer = await fs.readFile(file.path);
    const parsed = await pdfParse(buffer);
    return parsed.text;
  }

  throw new Error("Unsupported file format. Please upload PDF or TXT.");
};
