import { observer } from "mobx-react-lite";
import { useNavigate } from "react-router-dom";
import { AppHeader } from "../../components/layout/AppHeader";
import { AppFooter } from "../../components/layout/AppFooter";
import { uploadStore } from "../../stores/UploadStore";
import { formatFileSize } from "../../utils/formatFileSize";

function getCompleteFileIcon(type: string) {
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

export const UploadCompletePage = observer(() => {
  const navigate = useNavigate();
  const successFiles =
    uploadStore.successfulFiles.length > 0
      ? uploadStore.successfulFiles
      : uploadStore.files;

  return (
    <div className="app-shell">
      <AppHeader />

      <main className="complete-page-area">
        <section className="complete-card-pdf">
          <div className="complete-hero">
            <div className="complete-success-icon">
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
                  d="m8.4 12.2 2.3 2.4 4.9-5.2"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <h1>Upload complete</h1>

            <p>
              Your files have been successfully uploaded and are now queued for
              OCR processing. Click Process when you are ready to continue.
            </p>
          </div>

          <div className="complete-section-head">
            <h3>PROCESSED DOCUMENTS</h3>
            <span>Total: {successFiles.length}</span>
          </div>

          <div className="complete-file-list">
            {successFiles.map((item) => (
              <div className="complete-file-row" key={item.id}>
                <div className="complete-file-icon">
                  {getCompleteFileIcon(item.type)}
                </div>

                <div className="complete-file-main">
                  <strong>{item.name}</strong>
                  <span>{formatFileSize(item.size)}</span>
                </div>

                <div className="complete-file-status">✓ Success</div>
              </div>
            ))}
          </div>

          <div className="complete-queue-box">
            <div className="complete-queue-icon">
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
            </div>

            <div className="complete-queue-text">
              <strong>OCR Queue Active</strong>
              <p>
                The optical character recognition engine typically takes 10-30
                seconds per page. You can stay on this page or continue working
                elsewhere.
              </p>
            </div>
          </div>

          <div className="complete-card-footer">
            <button
              type="button"
              className="secondary-button complete-upload-more-btn"
              onClick={() => {
                uploadStore.reset();
                navigate("/upload");
              }}
            >
              + Upload more files
            </button>

            <div className="complete-footer-actions">
              <button
                type="button"
                className="complete-dashboard-link"
                onClick={() => navigate("/upload")}
              >
                Go to Dashboard
              </button>

              <button
                type="button"
                className="primary-button complete-results-btn"
                onClick={() => {
                  alert("Processing screen is Feature 2 and will be connected later.");
                }}
              >
                Process →
              </button>
            </div>
          </div>
        </section>
      </main>

      <AppFooter />
    </div>
  );
});