import { observer } from "mobx-react-lite";
import { useNavigate } from "react-router-dom";
import { AppHeader } from "../../components/layout/AppHeader";
import { AppFooter } from "../../components/layout/AppFooter";
import { uploadStore } from "../../stores/UploadStore";
import { formatFileSize } from "../../utils/formatFileSize";

const mockFailedFiles = [
  {
    id: "mock-1",
    name: "Q4_Financial_Report_2023.pdf",
    size: "4.2 MB",
    error: "Server timeout",
  },
  {
    id: "mock-2",
    name: "Invoice_Scan_A102.png",
    size: "1.8 MB",
    error: "Network connection lost",
  },
  {
    id: "mock-3",
    name: "Supplier_Contracts_Final.pdf",
    size: "8.5 MB",
    error: "Internal server error (500)",
  },
];

function FailedFileIcon() {
  return (
    <div className="failed-file-icon-pdf">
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
    </div>
  );
}

export const UploadFailedPage = observer(() => {
  const navigate = useNavigate();

  const realFailedFiles = uploadStore.failedFiles.map((item) => ({
    id: item.id,
    name: item.name,
    size: formatFileSize(item.size),
    error: item.error || "Upload failed",
  }));

  const failedFiles =
    uploadStore.files.length > 0 ? realFailedFiles : mockFailedFiles;

  const isPartialFailure = uploadStore.hasPartialFailure;

  const handleRetry = async () => {
    navigate("/upload/progress");

    await uploadStore.retryFailedFiles();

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

      <main className="failed-page-area">
        <section className="failed-card-pdf">
          <div className="failed-alert-pdf">
            <span className="failed-alert-icon-pdf">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle
                  cx="12"
                  cy="12"
                  r="9"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.1"
                />
                <path
                  d="M12 7.5v5.8"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.3"
                  strokeLinecap="round"
                />
                <circle cx="12" cy="16.7" r="1.15" fill="currentColor" />
              </svg>
            </span>

            <div>
              <strong>
                {isPartialFailure ? "Some uploads failed" : "Upload failed"}
              </strong>
              <p>
                {isPartialFailure
                  ? "Some documents were uploaded successfully, but at least one file failed. You can process the successful files or retry the failed ones."
                  : "Some documents couldn't be uploaded to the OCR processing queue. Please check your internet connection or try retrying the failed files."}
              </p>
            </div>
          </div>

          <div className="failed-content-pdf">
            <h1>{isPartialFailure ? "Partial Upload Failure" : "Failed Documents"}</h1>

            <p className="failed-subtitle-pdf">
              We encountered issues with {failedFiles.length} of your documents.
              You can retry them individually or all at once.
            </p>

            <div className="failed-file-list-pdf">
              {failedFiles.map((file) => (
                <div className="failed-file-row-pdf" key={file.id}>
                  <FailedFileIcon />

                  <div className="failed-file-info-pdf">
                    <div className="failed-file-title-line">
                      <strong>{file.name}</strong>
                      <span>Failed</span>
                    </div>

                    <p>
                      {file.size}
                      <span className="failed-error-text">△ {file.error}</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {isPartialFailure && (
              <div className="failed-troubleshoot-pdf">
                <h3>PARTIAL FAILURE OPTIONS</h3>
                <ul>
                  <li>You can process only the files that uploaded successfully.</li>
                  <li>You can add replacement files without losing successful uploads.</li>
                  <li>You can retry the failed files again.</li>
                </ul>
              </div>
            )}

            {!isPartialFailure && (
              <div className="failed-troubleshoot-pdf">
                <h3>ⓘ TROUBLESHOOTING TIPS</h3>
                <ul>
                  <li>Ensure your file size is below 10 MB per file.</li>
                  <li>Verify your PDF is not password protected.</li>
                  <li>Check if you have an active internet connection.</li>
                </ul>
              </div>
            )}
          </div>

          <div className="failed-footer-pdf">
            <div className="failed-count-pdf">
              <strong>{failedFiles.length} files failed</strong>
              <span>· Retry suggested</span>
            </div>

            <div className="failed-actions-pdf">
              {isPartialFailure && (
                <>
                  <button
                    type="button"
                    className="secondary-button failed-cancel-btn"
                    onClick={() => {
                      alert("Processing successful files will be connected in Feature 2.");
                    }}
                  >
                    Process successful files
                  </button>

                  <button
                    type="button"
                    className="secondary-button failed-cancel-btn"
                    onClick={() => {
                      uploadStore.removeFailedFiles();
                      navigate("/upload");
                    }}
                  >
                    Add Files
                  </button>
                </>
              )}

              <button
                type="button"
                className="secondary-button failed-cancel-btn"
                onClick={() => {
                  uploadStore.reset();
                  navigate("/upload");
                }}
              >
                Cancel
              </button>

              <button
                type="button"
                className="primary-button failed-retry-btn"
                onClick={handleRetry}
              >
                ↻ Retry failed
              </button>
            </div>
          </div>
        </section>
      </main>

      <AppFooter />
    </div>
  );
});