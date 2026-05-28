import { observer } from "mobx-react-lite";
import { useNavigate } from "react-router-dom";
import { AppHeader } from "../../components/layout/AppHeader";
import { AppFooter } from "../../components/layout/AppFooter";
import { ProgressBar } from "../../components/upload/ProgressBar";
import { uploadStore } from "../../stores/UploadStore";
import { formatFileSize } from "../../utils/formatFileSize";

function getProgressFileIcon(type: string) {
  if (type.includes("pdf")) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M7 3.5h7l4 4V20.5H7V3.5Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path
          d="M14 3.5v4h4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (type.startsWith("image/")) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M5 4.5h14v15H5v-15Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path
          d="m7.5 16 3.5-4 2.6 3 1.7-2 3.2 3"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="15.8" cy="8.2" r="1.2" fill="currentColor" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M7 3.5h7l4 4V20.5H7V3.5Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M14 3.5v4h4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function getStatusLabel(status: string) {
  if (status === "success") return "Done";
  if (status === "failed") return "Failed";
  if (status === "paused") return "Paused";
  if (status === "processing") return "Processing";
  if (status === "uploading") return "Uploading";
  return status;
}

export const UploadProgressPage = observer(() => {
  const navigate = useNavigate();

  return (
    <div className="app-shell">
      <AppHeader />

      <main className="progress-page-area">
        <section className="progress-card-pdf">
          <div className="progress-card-header">
            <div className="progress-title-left">
              <div className="progress-upload-icon">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle
                    cx="12"
                    cy="12"
                    r="9"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <path
                    d="M12 16V7.8"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  <path
                    d="m8.7 11.1 3.3-3.3 3.3 3.3"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <div>
                <h1>
                  Uploading {uploadStore.files.length}{" "}
                  {uploadStore.files.length === 1 ? "file" : "files"}...
                </h1>
                <p>
                  {uploadStore.uploadedCount} of {uploadStore.files.length}{" "}
                  files uploaded. Do not close your browser.
                </p>
              </div>
            </div>

            <div className="progress-percent-box">
              <strong>{uploadStore.totalProgress}%</strong>
              <span>◷ Approx. 34s remaining</span>
            </div>
          </div>

          <div className="progress-overall-bar">
            <ProgressBar value={uploadStore.totalProgress} />
          </div>

          <div className="progress-file-list-pdf">
            {uploadStore.files.map((item) => (
              <div className="progress-file-row-pdf" key={item.id}>
                <div className="progress-file-icon-pdf">
                  {getProgressFileIcon(item.type)}
                </div>

                <div className="progress-file-main">
                  <div className="progress-file-title-line">
                    <strong>{item.name}</strong>
                    <span>{formatFileSize(item.size)}</span>
                  </div>

                  <div className="progress-file-bar-line">
                    <ProgressBar value={item.progress} />
                  </div>

                  {item.status === "processing" && (
                    <p className="progress-file-note">
                      ◎ Identifying text layers...
                    </p>
                  )}

                  {item.status === "failed" && (
                    <p className="progress-file-note failed-text">
                      △ {item.error || "Upload failed"}
                    </p>
                  )}
                </div>

                <div className="progress-file-status">
                  <span>{getStatusLabel(item.status)}</span>
                  <small>{item.progress}%</small>
                </div>

                <button
  className="progress-pause-btn"
  type="button"
  disabled={
    item.status === "success" ||
    item.status === "failed" ||
    item.status === "paused"
  }
  onClick={() => {
    uploadStore.pauseFile(item.id);
    navigate("/upload/paused");
  }}
>
  Ⅱ
</button>

                <button
  className="progress-remove-btn"
  type="button"
  onClick={() => {
    uploadStore.removeUploadFile(item.id);

    if (uploadStore.files.length === 0) {
      navigate("/upload");
    }
  }}
>
  ×
</button>
              </div>
            ))}
          </div>

          <div className="progress-activity-pdf">
            <h3>UPLOAD ACTIVITY</h3>

            {uploadStore.activityLogs.map((log, index) => (
              <p key={`${log}-${index}`}>
                <span>14:22:{String(index + 1).padStart(2, "0")}</span>
                {log}
              </p>
            ))}
          </div>

          <div className="progress-card-footer">
            <span className="progress-note">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle
                  cx="12"
                  cy="12"
                  r="9"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <path
                  d="M12 10.8v5.2"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <circle cx="12" cy="7.8" r="1.15" fill="currentColor" />
              </svg>
              Partial uploads are stored for 24 hours.
            </span>

            <div className="progress-footer-actions">
              <button
                type="button"
                className="secondary-button progress-browse-btn"
                disabled
              >
                Browse files
              </button>

              <button
  type="button"
  className="danger-button progress-cancel-btn"
  onClick={() => {
    uploadStore.cancelUpload();
    navigate("/upload");
  }}
>
  Cancel Upload
</button>
            </div>
          </div>
        </section>
      </main>

      <AppFooter />
    </div>
  );
});