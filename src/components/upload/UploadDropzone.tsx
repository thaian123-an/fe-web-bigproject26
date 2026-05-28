import { useRef } from "react";
import { observer } from "mobx-react-lite";
import { uploadStore } from "../../stores/UploadStore";

const ACCEPTED_FILES =
  ".jpg,.jpeg,.png,.webp,.pdf,image/jpeg,image/png,image/webp,application/pdf";

export const UploadDropzone = observer(() => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const openFilePicker = () => {
    if (uploadStore.isDragging) return;
    fileInputRef.current?.click();
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    uploadStore.setDragging(false);

    const files = Array.from(event.dataTransfer.files);
    uploadStore.addFiles(files);
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    uploadStore.setDragging(true);
  };

  const handleDragLeave = () => {
    uploadStore.setDragging(false);
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);

    if (files.length > 0) {
      uploadStore.addFiles(files);
    }

    event.target.value = "";
  };

  return (
    <div
      className={`dropzone ${uploadStore.isDragging ? "dropzone-active" : ""} ${
        uploadStore.hasInvalidFiles ? "dropzone-error" : ""
      }`}
      onClick={openFilePicker}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      role="button"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openFilePicker();
        }
      }}
    >
      <input
        ref={fileInputRef}
        type="file"
        multiple
        hidden
        accept={ACCEPTED_FILES}
        onChange={handleFileChange}
      />

      {uploadStore.isDragging && (
        <span className="files-detected-badge">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M4.5 4.5 19.5 12 13.2 13.8 10.8 19.5 4.5 4.5Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Files Detected
        </span>
      )}

      <div className="upload-illustration">
        <div className="upload-illustration-circle">
          {uploadStore.isDragging ? (
            <svg
              viewBox="0 0 54 54"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M20 16.5h9l6 6v15H20v-21Z"
                fill="#EFF7FF"
                stroke="#4AA5F7"
                strokeWidth="2.7"
                strokeLinejoin="round"
              />
              <path
                d="M29 16.5v6h6"
                stroke="#4AA5F7"
                strokeWidth="2.7"
                strokeLinejoin="round"
              />
              <path
                d="M27.5 34V25.5"
                stroke="#4AA5F7"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="m23.7 29.3 3.8-3.8 3.8 3.8"
                stroke="#4AA5F7"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          ) : (
            <svg
              width="54"
              height="54"
              viewBox="0 0 54 54"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <rect x="0.5" y="0.5" width="53" height="53" rx="18" fill="white" />
              <rect
                x="0.5"
                y="0.5"
                width="53"
                height="53"
                rx="18"
                stroke="#D9E7F7"
              />
              <path
                d="M22 15.5H29L34 20.5V34.5C34 35.6046 33.1046 36.5 32 36.5H22C20.8954 36.5 20 35.6046 20 34.5V17.5C20 16.3954 20.8954 15.5 22 15.5Z"
                fill="#EFF6FF"
                stroke="#1D84F2"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="M29 15.5V20.5H34"
                stroke="#1D84F2"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="M23.5 24.5H30.5"
                stroke="#1D84F2"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M23.5 28.5H30.5"
                stroke="#1D84F2"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M23.5 32.5H28.5"
                stroke="#1D84F2"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle cx="35.5" cy="34.5" r="6.5" fill="#1D84F2" />
              <circle
                cx="34.5"
                cy="33.5"
                r="2.5"
                stroke="white"
                strokeWidth="1.8"
              />
              <path
                d="M36.5 35.5L38.4 37.4"
                stroke="white"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          )}
        </div>
      </div>

      {!uploadStore.isDragging && (
        <button
          type="button"
          className="primary-button browse-button"
          onClick={(event) => {
            event.stopPropagation();
            openFilePicker();
          }}
        >
          Browse files
        </button>
      )}

      <h2>
        {uploadStore.isDragging
          ? "Drop files to upload"
          : "Drag & drop files here or browse from your computer"}
      </h2>

      <p>
        {uploadStore.isDragging
          ? "Release to begin OCR processing"
          : "Select up to 2 documents for instant OCR extraction"}
      </p>
    </div>
  );
});