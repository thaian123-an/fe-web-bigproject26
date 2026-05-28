import { observer } from "mobx-react-lite";
import { useNavigate } from "react-router-dom";
import { AppHeader } from "../../components/layout/AppHeader";
import { AppFooter } from "../../components/layout/AppFooter";
import { FileItem } from "../../components/upload/FileItem";
import { uploadStore } from "../../stores/UploadStore";
import { formatFileSize } from "../../utils/formatFileSize";

export const ReviewDocumentsPage = observer(() => {
  const navigate = useNavigate();

  const handleUpload = async () => {
    navigate("/upload/progress");

    await uploadStore.uploadFiles();

    if (uploadStore.step === "success") {
      navigate("/upload/complete");
    }

    if (uploadStore.step === "failed") {
      navigate("/upload/failed");
    }

    if (uploadStore.step === "paused") {
      navigate("/upload/paused");
    }
  };

  return (
    <div className="app-shell">
      <AppHeader />

      <main className="review-page-area">
        <section className="review-title-area">
          <h1>Review Documents</h1>

          <p className="review-subtitle">
            <span>
              Review and verify your files before starting the OCR scanning
              process.
            </span>

            <span className="review-dot">·</span>

            <span className="review-pro-tip">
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
              Pro tip: You can rename files by clicking the title.
            </span>
          </p>
        </section>

        <section className="review-card-pdf">
          <div className="review-card-header">
            <h3>SELECTED FILES ({uploadStore.files.length})</h3>
            <span>Batch ID: #OCR-8921-X</span>
          </div>

          <div className="review-file-list">
            {uploadStore.files.map((item) => (
              <FileItem
                key={item.id}
                item={item}
                mode="review"
                onRemove={() => uploadStore.removeFile(item.id)}
              />
            ))}
          </div>

          {uploadStore.files.length === 2 && (
            <div className="review-limit-box">
              <div className="review-limit-icon">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    d="M8 4.5h6l4 4V19a1.5 1.5 0 0 1-1.5 1.5h-8A1.5 1.5 0 0 1 7 19V6A1.5 1.5 0 0 1 8.5 4.5Z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M14 4.5v4h4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <strong>Maximum file limit reached</strong>
              <p>
                You have selected the maximum of 2 documents allowed for a
                single processing batch.
              </p>
            </div>
          )}

          <div className="review-validation-box">
            <span className="review-validation-icon">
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
                  d="m8.6 12.2 2.2 2.2 4.9-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>

            <div>
              <strong>Pre-processing Validation Passed</strong>
              <p>
                All documents meet the required format standards (JPG, PNG,
                WEBP, PDF) and are within the size limits. Ready for
                high-accuracy OCR text extraction.
              </p>
            </div>
          </div>

          <div className="review-card-footer">
            <div className="review-total-size">
              <span>Total Batch Size</span>
              <strong>{formatFileSize(uploadStore.totalSize)}</strong>
            </div>

            <div className="review-actions">
              <button
                type="button"
                className="secondary-button review-cancel-btn"
                onClick={() => {
                  uploadStore.reset();
                  navigate("/upload");
                }}
              >
                Cancel
              </button>

              <button
                type="button"
                className="primary-button review-upload-btn"
                disabled={!uploadStore.canUpload}
                onClick={handleUpload}
              >
                Upload {uploadStore.files.length}{" "}
                {uploadStore.files.length === 1 ? "Document" : "Documents"}
              </button>
            </div>
          </div>
        </section>

        <div className="review-bottom-links">
          <span>Encrypted Transfer</span>
          <span className="review-blue-dot">●</span>
          <span>Text Searchable Export</span>

          <span className="review-help">
            Need help? <a href="#">Visit our help center</a> or contact support.
          </span>
        </div>
      </main>

      <AppFooter />
    </div>
  );
});