import { AppError } from "../utils/AppError.js";
import { parseId } from "../utils/parseId.js";
import { validateTemplate } from "../utils/validator.js";
import { removeUpload, uploadPath } from "../utils/files.js";
import * as Template from "../models/templateModel.js";

function readTemplate(body) {
  const error = validateTemplate(body);
  if (error) throw new AppError(error, 400);
  return { name: body.name.trim(), occasion: body.occasion.trim(), description: body.description.trim() };
}

// The file path stays on the server; the browser only needs to know a PDF exists.
function publicTemplate({ pdf_path, ...rest }) {
  return { ...rest, has_pdf: Boolean(pdf_path) };
}

async function getTemplateOr404(req) {
  const template = await Template.findTemplate(parseId(req.params.id, "template"));
  if (!template) throw new AppError("Template not found", 404);
  return template;
}

export async function listTemplates(req, res) {
  res.json({ templates: (await Template.findTemplates()).map(publicTemplate) });
}

export async function addTemplate(req, res) {
  const template = await Template.createTemplate(readTemplate(req.body));
  res.status(201).json({ message: "Template added", template: publicTemplate(template) });
}

export async function editTemplate(req, res) {
  const { id } = await getTemplateOr404(req);
  const template = await Template.updateTemplate(id, readTemplate(req.body));
  res.json({ message: "Template updated", template: publicTemplate(template) });
}

export async function removeTemplate(req, res) {
  const current = await getTemplateOr404(req);
  await Template.deleteTemplate(current.id);
  await removeUpload(current.pdf_path);
  res.json({ message: "Template deleted" });
}

export async function uploadTemplatePdf(req, res) {
  if (!req.file) throw new AppError("Choose a PDF to upload", 400);
  const newPath = `documents/${req.file.filename}`;
  try {
    const current = await getTemplateOr404(req);
    const template = await Template.setPdf(current.id, newPath);
    await removeUpload(current.pdf_path);
    res.json({ message: "PDF uploaded", template: publicTemplate(template) });
  } catch (error) {
    await removeUpload(newPath);
    throw error;
  }
}

export async function removeTemplatePdf(req, res) {
  const current = await getTemplateOr404(req);
  const template = await Template.setPdf(current.id, null);
  await removeUpload(current.pdf_path);
  res.json({ message: "PDF removed", template: publicTemplate(template) });
}

export async function viewTemplatePdf(req, res, next) {
  const template = await getTemplateOr404(req);
  if (!template.pdf_path) throw new AppError("This template has no PDF", 404);
  res.sendFile(
    uploadPath(template.pdf_path),
    { headers: { "Content-Disposition": "inline" } },
    (err) => {
      if (err && !res.headersSent) next(new AppError("File not found", 404));
    }
  );
}
