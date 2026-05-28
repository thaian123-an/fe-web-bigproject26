export type UploadStep =
  | "idle"
  | "review"
  | "uploading"
  | "success"
  | "failed"
  | "paused";

export type UploadFileStatus =
  | "ready"
  | "queued"
  | "uploading"
  | "processing"
  | "success"
  | "failed"
  | "paused"
  | "invalid";

export interface UploadFileItem {
  id: string;
  file: File;
  name: string;
  size: number;
  type: string;
  previewUrl?: string;
  progress: number;
  status: UploadFileStatus;
  error?: string;

  documentId?: string;
  batchId?: string;
  resultUrl?: string;
}

export interface ValidationResult {
  validFiles: File[];
  invalidFiles: UploadFileItem[];
  errors: string[];
}