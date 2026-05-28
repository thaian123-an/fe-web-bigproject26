import { makeAutoObservable, runInAction } from "mobx";
import type { UploadFileItem, UploadStep } from "../types/upload.types";
import { validateSelectedFiles } from "../utils/fileValidation";
import { uploadDocument } from "../services/uploadApi";

class UploadStore {
  files: UploadFileItem[] = [];
  invalidFiles: UploadFileItem[] = [];
  errors: string[] = [];
  step: UploadStep = "idle";
  isDragging = false;
  activityLogs: string[] = [];
  uploadRunId = 0;

  constructor() {
    makeAutoObservable(this);

    window.addEventListener("offline", () => {
      this.pauseUploads();
    });
  }

  setDragging(value: boolean) {
    this.isDragging = value;
  }

  addFiles(selectedFiles: File[]) {
    this.errors = [];
    this.invalidFiles = [];

    const validation = validateSelectedFiles(selectedFiles, this.files.length);

    if (validation.errors.length > 0) {
      this.errors = validation.errors;
      this.invalidFiles = validation.invalidFiles;
    }

    const newFiles: UploadFileItem[] = validation.validFiles.map((file) => ({
      id: crypto.randomUUID(),
      file,
      name: file.name,
      size: file.size,
      type: file.type || "unknown",
      previewUrl: file.type.startsWith("image/")
        ? URL.createObjectURL(file)
        : undefined,
      progress: 0,
      status: "ready",
    }));

    this.files = [...this.files, ...newFiles];

    // Không tự chuyển qua review nữa.
    // Giữ ở Upload page để user có thể Browse 1 file rồi Drag thêm file thứ 2,
    // hoặc Drag 1 file rồi Browse thêm file thứ 2.
    this.step = "idle";
  }

  goToReview() {
    if (this.files.length === 0) return;
    if (this.invalidFiles.length > 0) return;
    if (this.errors.length > 0) return;

    this.step = "review";
  }

  removeFile(id: string) {
    const targetFile = this.files.find((item) => item.id === id);

    if (targetFile?.previewUrl) {
      URL.revokeObjectURL(targetFile.previewUrl);
    }

    this.files = this.files.filter((item) => item.id !== id);

    if (this.files.length === 0) {
      this.step = "idle";
    }
  }

  removeInvalidFile(id: string) {
    this.invalidFiles = this.invalidFiles.filter((item) => item.id !== id);

    if (this.invalidFiles.length === 0) {
      this.errors = [];
    }

    // Không tự qua review sau khi xóa invalid.
    // User sẽ bấm Next: Verify Details để đi tiếp.
    this.step = "idle";
  }

  removeFailedFiles() {
    this.files.forEach((item) => {
      if (item.status === "failed" && item.previewUrl) {
        URL.revokeObjectURL(item.previewUrl);
      }
    });

    this.files = this.files.filter((item) => item.status !== "failed");

    if (this.files.length === 0) {
      this.step = "idle";
    }
  }

  removePausedFiles() {
    this.files.forEach((item) => {
      if (item.status === "paused" && item.previewUrl) {
        URL.revokeObjectURL(item.previewUrl);
      }
    });

    this.files = this.files.filter((item) => item.status !== "paused");

    if (this.files.length === 0) {
      this.step = "idle";
    }
  }

  removeUploadFile(id: string) {
    const targetFile = this.files.find((item) => item.id === id);

    if (targetFile?.previewUrl) {
      URL.revokeObjectURL(targetFile.previewUrl);
    }

    this.files = this.files.filter((item) => item.id !== id);

    if (targetFile) {
      this.activityLogs.push(`Removed "${targetFile.name}" from upload batch`);
    }

    if (this.files.length === 0) {
      this.step = "idle";
    }
  }

  pauseFile(id: string) {
    const targetFile = this.files.find((item) => item.id === id);

    if (!targetFile) return;

    if (targetFile.status === "uploading" || targetFile.status === "processing") {
      targetFile.status = "paused";
      targetFile.error = "Upload paused by user.";
      this.step = "paused";
      this.activityLogs.push(`Upload paused for "${targetFile.name}"`);
    }
  }

  cancelUpload() {
    this.uploadRunId += 1;
    this.reset();
  }

  processSuccessfulFilesOnly() {
    this.files.forEach((item) => {
      if (item.status !== "success" && item.previewUrl) {
        URL.revokeObjectURL(item.previewUrl);
      }
    });

    this.files = this.files.filter((item) => item.status === "success");
    this.invalidFiles = [];
    this.errors = [];

    if (this.files.length > 0) {
      this.step = "success";
    } else {
      this.step = "idle";
    }
  }

  private updateFinalStep() {
    if (this.files.length === 0) {
      this.step = "idle";
      return;
    }

    const successCount = this.successfulFiles.length;
    const failedCount = this.failedFiles.length;
    const pausedCount = this.pausedFiles.length;

    if (successCount === this.files.length) {
      this.step = "success";
      return;
    }

    if (failedCount === this.files.length) {
      this.step = "failed";
      return;
    }

    if (pausedCount === this.files.length) {
      this.step = "paused";
      return;
    }

    if (successCount > 0 && failedCount > 0) {
      this.step = "failed";
      return;
    }

    if (successCount > 0 && pausedCount > 0) {
      this.step = "paused";
      return;
    }

    if (pausedCount > 0) {
      this.step = "paused";
      return;
    }

    if (failedCount > 0) {
      this.step = "failed";
      return;
    }

    this.step = "uploading";
  }

  async uploadFiles() {
    this.uploadRunId += 1;
    const currentRunId = this.uploadRunId;

    this.step = "uploading";
    this.activityLogs = [
      "Securing connection to OCR processing gateway...",
      "Multipart upload initiated...",
    ];

    for (const fileSnapshot of [...this.files]) {
      if (currentRunId !== this.uploadRunId) {
        return;
      }

      const item = this.files.find((file) => file.id === fileSnapshot.id);

      if (!item) {
        continue;
      }

      if (
        item.status === "success" ||
        item.status === "invalid" ||
        item.status === "paused"
      ) {
        continue;
      }

      if (!navigator.onLine) {
        this.pauseUploads();
        return;
      }

      item.status = "uploading";
      item.error = undefined;

      try {
        await uploadDocument(item.file, (progress) => {
          runInAction(() => {
            if (currentRunId !== this.uploadRunId) return;

            const liveItem = this.files.find((file) => file.id === item.id);

            if (!liveItem) return;
            if (liveItem.status === "paused") return;
            if (liveItem.status === "failed") return;

            liveItem.progress = progress;

            if (progress >= 45 && progress < 100) {
              liveItem.status = "processing";
            }
          });
        });

        runInAction(() => {
          if (currentRunId !== this.uploadRunId) return;

          const liveItem = this.files.find((file) => file.id === item.id);

          if (!liveItem) return;
          if (liveItem.status === "paused") return;
          if (liveItem.status === "failed") return;

          liveItem.status = "success";
          liveItem.progress = 100;
          this.activityLogs.push(`Validated metadata for "${liveItem.name}"`);
        });
      } catch (error) {
        const message =
          error instanceof Error ? error.message : "Upload failed";

        runInAction(() => {
          if (currentRunId !== this.uploadRunId) return;

          const liveItem = this.files.find((file) => file.id === item.id);

          if (!liveItem) return;

          if (message === "NETWORK_PAUSED") {
            liveItem.status = "paused";
            liveItem.error = "Connection lost. Please try again.";
            this.activityLogs.push(`Upload paused for "${liveItem.name}"`);
            return;
          }

          liveItem.status = "failed";
          liveItem.error = message || "Upload failed";
          this.activityLogs.push(`Upload failed for "${liveItem.name}"`);
        });
      }
    }

    runInAction(() => {
      if (currentRunId !== this.uploadRunId) return;
      this.updateFinalStep();
    });
  }

  async retryFailedFiles() {
    this.files.forEach((item) => {
      if (item.status === "failed") {
        item.status = "ready";
        item.progress = 0;
        item.error = undefined;
      }
    });

    await this.uploadFiles();
  }

  pauseUploads() {
    if (this.step !== "uploading") return;

    this.step = "paused";

    this.files.forEach((item) => {
      if (item.status === "uploading" || item.status === "processing") {
        item.status = "paused";
        item.error = "Connection lost. Please try again.";
      }
    });
  }

  async resumeConnection() {
    if (this.step !== "paused") return;

    this.files.forEach((item) => {
      if (item.status === "paused") {
        item.status = "ready";
        item.error = undefined;
      }
    });

    await this.uploadFiles();
  }

  reset() {
    this.files.forEach((item) => {
      if (item.previewUrl) {
        URL.revokeObjectURL(item.previewUrl);
      }
    });

    this.files = [];
    this.invalidFiles = [];
    this.errors = [];
    this.activityLogs = [];
    this.step = "idle";
    this.isDragging = false;
  }

  get totalProgress() {
    if (this.files.length === 0) return 0;

    const total = this.files.reduce((sum, item) => sum + item.progress, 0);
    return Math.round(total / this.files.length);
  }

  get totalSize() {
    return this.files.reduce((sum, item) => sum + item.size, 0);
  }

  get canUpload() {
    return this.files.length > 0 && this.invalidFiles.length === 0;
  }

  get hasInvalidFiles() {
    return this.invalidFiles.length > 0;
  }

  get successfulFiles() {
    return this.files.filter((item) => item.status === "success");
  }

  get failedFiles() {
    return this.files.filter((item) => item.status === "failed");
  }

  get pausedFiles() {
    return this.files.filter((item) => item.status === "paused");
  }

  get hasPartialFailure() {
    return this.successfulFiles.length > 0 && this.failedFiles.length > 0;
  }

  get hasPartialPaused() {
    return this.successfulFiles.length > 0 && this.pausedFiles.length > 0;
  }

  get uploadedCount() {
    return this.files.filter((item) => item.status === "success").length;
  }
}

export const uploadStore = new UploadStore();