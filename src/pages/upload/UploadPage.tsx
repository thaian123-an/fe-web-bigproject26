import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { observer } from "mobx-react-lite";
import { AppHeader } from "../../components/layout/AppHeader";
import { AppFooter } from "../../components/layout/AppFooter";
import { UploadDropzone } from "../../components/upload/UploadDropzone";
import { UploadRules } from "../../components/upload/UploadRules";
import { FileItem } from "../../components/upload/FileItem";
import { uploadStore } from "../../stores/UploadStore";

export const UploadPage = observer(() => {
  const navigate = useNavigate();

  useEffect(() => {
    if (uploadStore.step === "review") {
      navigate("/upload/review");
    }
  }, [navigate, uploadStore.step]);

  return (
    <div className="app-shell">
      <AppHeader />

      <main className="main-area">
        <section className="hero-section">
          <span className="system-badge">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M12 3.8 13.6 8.1 18 9.7 13.6 11.3 12 15.6 10.4 11.3 6 9.7 10.4 8.1 12 3.8Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <path
                d="M18.3 14.2 19.1 16.1 21 16.9 19.1 17.7 18.3 19.6 17.5 17.7 15.6 16.9 17.5 16.1 18.3 14.2Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </svg>
            OCR READY SYSTEM
          </span>

          <h1>Upload documents</h1>

          <p>
            Quickly upload documents for OCR processing. Our AI will
            automatically extract text and structure data from your images and
            PDFs.
          </p>
        </section>

        <section className="upload-panel">
          <div className="tip-box">
            <span className="tip-icon">ⓘ</span>

            <div>
              <strong>Pro Tip for best results</strong>
              <p>
                Ensure your documents are well-lit and not tilted.
                High-resolution scans (300 DPI) typically yield the highest
                accuracy during the OCR phase.
              </p>
            </div>
          </div>

          {uploadStore.errors.length > 0 && (
            <div className="alert alert-danger">
              <strong>{uploadStore.errors[0]}</strong>
            </div>
          )}

          <UploadDropzone />

          {uploadStore.files.length > 0 && (
            <div className="invalid-section">
              <div className="section-heading-row">
                <h3>Selected files ({uploadStore.files.length})</h3>
                <span>{uploadStore.files.length} of 2 files selected</span>
              </div>

              <div className="file-list">
                {uploadStore.files.map((item) => (
                  <FileItem
                    key={item.id}
                    item={item}
                    mode="review"
                    onRemove={() => uploadStore.removeFile(item.id)}
                  />
                ))}
              </div>
            </div>
          )}

          {uploadStore.hasInvalidFiles && (
            <div className="invalid-section">
              <div className="section-heading-row">
                <h3>Invalid files</h3>
                <span className="remove-warning">Please remove to continue</span>
              </div>

              <div className="file-list">
                {uploadStore.invalidFiles.map((item) => (
                  <FileItem
                    key={item.id}
                    item={item}
                    mode="invalid"
                    onRemove={() => uploadStore.removeInvalidFile(item.id)}
                  />
                ))}
              </div>
            </div>
          )}

          <div className="dropzone-helper-row">
            <em>
              Using a screen reader? The drop zone is optimized for keyboard
              navigation.
            </em>
            <a href="#">File preparation guide →</a>
          </div>

          <UploadRules />

          {(uploadStore.files.length > 0 || uploadStore.errors.length > 0) && (
            <div className="panel-actions">
              <button
                type="button"
                className="secondary-button"
                onClick={() => uploadStore.reset()}
              >
                Cancel
              </button>

              <button
                type="button"
                className="primary-button"
                disabled={
                  uploadStore.files.length === 0 ||
                  uploadStore.invalidFiles.length > 0 ||
                  uploadStore.errors.length > 0
                }
                onClick={() => uploadStore.goToReview()}
              >
                Next: Verify Details
              </button>
            </div>
          )}
        </section>

        <section className="feature-row">
          <div className="feature-item">
            <span className="feature-icon green">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M12 3.5 18 6v5.2c0 3.7-2.35 7.15-6 8.3-3.65-1.15-6-4.6-6-8.3V6l6-2.5Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <path
                  d="m9.3 11.8 1.8 1.8 3.8-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>

            <strong>Secure &amp; Private</strong>
            <p>Encryption at rest and in transit for all documents.</p>
          </div>

          <div className="feature-item">
            <span className="feature-icon blue">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M8 7.5h9.5v11H8v-11Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <path
                  d="M5.5 16.5V5.5h9.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>

            <strong>Bulk Processing</strong>
            <p>Queue multiple files for simultaneous data extraction.</p>
          </div>

          <div className="feature-item">
            <span className="feature-icon purple">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M5 12h13"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                />
                <path
                  d="m13 7 5 5-5 5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>

            <strong>Fast Integration</strong>
            <p>Export results directly via JSON or CSV formats.</p>
          </div>
        </section>
      </main>

      <AppFooter />
    </div>
  );
});