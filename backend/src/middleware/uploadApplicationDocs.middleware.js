import { randomUUID } from 'node:crypto';
import multer from 'multer';
import { fileTypeFromBuffer } from 'file-type';
import supabase from '../config/supabase.js';
import AppError from '../../utils/AppError.js';

const bucketName = process.env.SUPABASE_APPLICATION_DOCS_BUCKET || 'application-documents';
const maxFileSize = 10 * 1024 * 1024;
const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png'];

const documentFields = ['governmentId', 'businessPermit', 'proofAddress', 'tin']
  .map((name) => ({ name, maxCount: 1 }));

const parseFiles = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: maxFileSize, files: documentFields.length },
}).fields(documentFields);

const toMulterError = (error) => {
  if (!(error instanceof multer.MulterError)) return error;

  if (error.code === 'LIMIT_FILE_SIZE') {
    return new AppError('Each document must be 10 MB or smaller.', 400);
  }
  if (error.code === 'LIMIT_UNEXPECTED_FILE') {
    return new AppError('Only one file is allowed for each document field.', 400);
  }
  return new AppError('The uploaded documents could not be processed.', 400);
};

const makeUsername = (name, userId) => {
  const base = (name || 'user')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'user';

  return `${base}-${userId}`;
};

export function parseApplicationDocs(req, res, next) {
  parseFiles(req, res, (error) => next(error ? toMulterError(error) : undefined));
}

export async function removeFiles(paths) {
  const validPaths = paths.filter(Boolean);
  if (validPaths.length === 0) return;

  try {
    const { error } = await supabase.storage.from(bucketName).remove(validPaths);
    if (error) throw error;
  } catch (error) {
    console.error('Failed to remove documents:', validPaths, error);
  }
}

export async function uploadApplicationDocs(userName, userId, files = {}) {
  const checked = [];
  for (const file of Object.values(files).flat()) {
    const type = await fileTypeFromBuffer(file.buffer);
    if (!type || !allowedTypes.includes(type.mime)) {
      throw new AppError('Documents must be PDF, JPG, or PNG files.', 400);
    }
    checked.push({ file, type });
  }

  const paths = {};
  try {
    for (const { file, type } of checked) {
      const path = `${makeUsername(userName, userId)}/${file.fieldname}-${randomUUID()}.${type.ext}`;
      const { error } = await supabase.storage
        .from(bucketName)
        .upload(path, file.buffer, { contentType: type.mime, upsert: false });

      if (error) throw error;
      paths[file.fieldname] = path;
    }
    return paths;
  } catch (error) {
    console.error('Document upload failed:', error);
    await removeFiles(Object.values(paths));
    throw new AppError('Could not upload documents. Please try again.', 502);
  }
}