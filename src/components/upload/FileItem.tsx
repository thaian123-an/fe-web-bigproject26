import type { UploadFileItem } from "../../types/upload.types";
import { formatFileSize } from "../../utils/formatFileSize";
import { ProgressBar } from "./ProgressBar";

interface FileItemProps {
  item: UploadFileItem;
  mode?: "review" | "progress" | "success" | "failed" | "paused" | "invalid";
  onRemove?: () => void;
}

function getFileIconText(item: UploadFileItem) {
  if (item.type.includes("pdf")) return "PDF";
  if (item.type.startsWith("image/")) return "IMG";

  const fileName = item.name.toLowerCase();

  if (fileName.endsWith(".xlsx") || fileName.endsWith(".xls")) return "XLS";
  if (fileName.endsWith(".docx") || fileName.endsWith(".doc")) return "DOC";
  if (fileName.endsWith(".txt")) return "TXT";

  return "DOC";
}

function getFileFormat(item: UploadFileItem) {
  if (item.type.includes("pdf")) return "PDF";
  if (item.type === "image/jpeg") return "JPG";
  if (item.type === "image/png") return "PNG";
  if (item.type === "image/webp") return "WEBP";

  const extension = item.name.split(".").pop()?.toUpperCase();
  return extension || "FILE";
}

function InvalidFileIcon() {
  return (
    <div className="file-icon file-icon-invalid file-icon-pdflike">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M8 4.5h6l4 4V19a1.5 1.5 0 0 1-1.5 1.5h-8A1.5 1.5 0 0 1 7 19V6A1.5 1.5 0 0 1 8.5 4.5Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M14 4.5v4h4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M12 10.2v5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        <circle cx="12" cy="17.5" r="1.1" fill="currentColor" />
      </svg>
    </div>
  );
}

export function FileItem({ item, mode = "review", onRemove }: FileItemProps) {
  const showProgress =
    mode === "progress" || mode === "paused" || item.status === "uploading";

  return (
    <div className={`file-row file-row-${mode}`}>
      <div className="file-left">
        {mode === "invalid" ? (
          <InvalidFileIcon />
        ) : item.previewUrl ? (
          <img src={item.previewUrl} alt={item.name} className="file-thumb" />
        ) : (
          <div className={`file-icon file-icon-${mode}`}>
            {getFileIconText(item)}
          </div>
        )}

        <div className="file-info">
          <h3 title={item.name}>{item.name}</h3>

          <p>
            {formatFileSize(item.size)}
            {mode === "review" && ` · ${getFileFormat(item)}`}
            {mode === "failed" && ` · ${item.error || "Upload failed"}`}
          </p>

          {showProgress && (
            <div className="file-progress-area">
              <ProgressBar value={item.progress} dark={mode === "paused"} />
            </div>
          )}
        </div>
      </div>

      <div className="file-right">
        {mode === "review" && <span className="pill neutral">Ready</span>}
        {mode === "success" && <span className="pill success">✓ Success</span>}
        {mode === "failed" && <span className="pill danger">Failed</span>}
        {mode === "invalid" && <span className="pill danger">Unsupported</span>}

        {(mode === "progress" || mode === "paused") && (
          <div className="progress-meta">
            <span className="pill neutral">{item.status}</span>
            <small>{item.progress}%</small>
          </div>
        )}

        {onRemove && (
          <button className="icon-button" onClick={onRemove} type="button">
            ×
          </button>
        )}
      </div>
    </div>
  );
}