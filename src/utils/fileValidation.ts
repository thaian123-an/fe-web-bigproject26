import type { UploadFileItem, ValidationResult } from "../types/upload.types";

const ACCEPTED_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "application/pdf",
];

const ACCEPTED_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp", ".pdf"];

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const MAX_FILES = 2;

function isAcceptedFile(file: File) {
  const fileName = file.name.toLowerCase();

  return (
    ACCEPTED_TYPES.includes(file.type) ||
    ACCEPTED_EXTENSIONS.some((extension) => fileName.endsWith(extension))
  );
}

function createInvalidFile(file: File, error: string): UploadFileItem {
  return {
    id: crypto.randomUUID(),
    file,
    name: file.name,
    size: file.size,
    type: file.type || "unknown",
    progress: 0,
    status: "invalid",
    error,
  };
}

export function validateSelectedFiles(
  selectedFiles: File[],
  existingFileCount: number
): ValidationResult {
  const errors: string[] = [];
  const validFiles: File[] = [];
  const invalidFiles: UploadFileItem[] = [];

  if (selectedFiles.length === 0) {
    errors.push("Only 1 to 2 files are accepted per submission.");

    return {
      validFiles,
      invalidFiles,
      errors,
    };
  }

  const validCandidates: File[] = [];

  selectedFiles.forEach((file) => {
    if (!isAcceptedFile(file)) {
      const error = "Unsupported file format. Accepted: JPG, PNG, WEBP, PDF.";

      errors.push(`${file.name}: ${error}`);
      invalidFiles.push(createInvalidFile(file, error));
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      const error = "File exceeds the 10 MB size limit.";

      errors.push(`${file.name}: ${error}`);
      invalidFiles.push(createInvalidFile(file, error));
      return;
    }

    validCandidates.push(file);
  });

  const totalValidCount = existingFileCount + validCandidates.length;

  if (totalValidCount > MAX_FILES) {
    errors.push("Only 1 to 2 files are accepted per submission.");

    return {
      validFiles: [],
      invalidFiles,
      errors,
    };
  }

  validFiles.push(...validCandidates);

  return {
    validFiles,
    invalidFiles,
    errors,
  };
}

export const uploadRules = {
  acceptedFormats: "JPG, PNG, WEBP, PDF",
  maxFileSize: "10 MB per file",
  maxFiles: "Up to 2 files",
};