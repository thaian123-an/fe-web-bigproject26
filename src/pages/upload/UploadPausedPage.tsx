import { observer } from "mobx-react-lite";
import { useNavigate } from "react-router-dom";
import { AppHeader } from "../../components/layout/AppHeader";
import { AppFooter } from "../../components/layout/AppFooter";
import { uploadStore } from "../../stores/UploadStore";
import { formatFileSize } from "../../utils/formatFileSize";

const mockPausedFiles = [
  {
    id: "paused-1",
    name: "invoice_q3_marketing_final.pdf",
    size: "4.2 MB",
    progress: 65,
  },
  {
    id: "paused-2",
    name: "quarterly_tax_report_2023.png",
    size: "2.8 MB",
    progress: 32,
  },
  {
    id: "paused-3",
    name: "employee_reimbursements_nov.webp",
    size: "1.1 MB",
    progress: 88,
  },
];

function FileDocIcon() {
  return (
    <div className="paused-file-icon">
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

export const UploadPausedPage = observer(() => {
  const navigate = useNavigate();

  const pausedFiles =
    uploadStore.pausedFiles.length > 0
      ? uploadStore.pausedFiles.map((item) => ({
          id: item.id,
          name: item.name,
          size: formatFileSize(item.size),
          progress: item.progress,
        }))
      : mockPausedFiles;

  const handleRetryConnection = async () => {
    navigate("/upload/progress");

    await uploadStore.resumeConnection();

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

      <main className="paused-page-area">
        <section className="paused-card-pdf">
          <div className="paused-alert-pdf">
            <div className="paused-alert-left">
              <span className="paused-alert-icon" aria-hidden="true">
  <svg viewBox="0 0 24 24">
    <path
      d="M4.5 7.5C6.7 5.6 9.3 4.7 12 4.7c2.7 0 5.3.9 7.5 2.8"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M7.5 10.7c1.3-1 2.8-1.5 4.5-1.5s3.2.5 4.5 1.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M10.3 13.8c.5-.3 1.1-.5 1.7-.5s1.2.2 1.7.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M5 19 19 5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
</span>
              <div>
                <strong>Upload paused — network connection lost</strong>
                <p>We'll resume automatically when you're back online.</p>
              </div>
            </div>

            <span className="paused-badge-pdf">Connectivity Issue</span>
          </div>

          <div className="paused-content-pdf">
            <h1>Active Uploads</h1>
            <p className="paused-subtitle-pdf">
              Your documents are safe. The processing state is preserved and
              will continue from where it left off.
            </p>

            <div className="paused-upload-list">
              {pausedFiles.map((file) => (
                <div className="paused-upload-row" key={file.id}>
                  <FileDocIcon />

                  <div className="paused-upload-main">
                    <div className="paused-upload-topline">
                      <strong>{file.name}</strong>
                    </div>

                    <div className="paused-progress-track">
                      <div
                        className="paused-progress-fill"
                        style={{ width: `${file.progress}%` }}
                      />
                    </div>
                  </div>

                  <div className="paused-upload-meta">
                    <span className="paused-file-size">{file.size}</span>
                    <span className="paused-file-status">
                      ◉ Paused ({file.progress}%)
                    </span>
                  </div>

                  <button type="button" className="paused-row-close">
                    ×
                  </button>
                </div>
              ))}
            </div>

            <div className="paused-help-box">
              <div className="paused-help-title">
                ⓘ How to resume your upload?
              </div>

              <div className="paused-help-grid">
                <div className="paused-help-item">
                  <span>◉</span>
                  <p>Check your Wi-Fi or Ethernet cables</p>
                </div>

                <div className="paused-help-item">
                  <span>◉</span>
                  <p>Refresh your browser or try a different connection</p>
                </div>

                <div className="paused-help-item">
                  <span>◉</span>
                  <p>Verify that your VPN or proxy settings are correct</p>
                </div>
              </div>

              <p className="paused-help-note">
                The system will automatically attempt to resume your upload once
                a stable connection is detected.
              </p>
            </div>

            <div className="paused-retry-strip">
              <span>⚠</span>
              <p>Retrying connection in 12s...</p>
            </div>
          </div>

          <div className="paused-footer-pdf">
            <button
              type="button"
              className="secondary-button paused-cancel-all-btn"
              onClick={() => {
                uploadStore.reset();
                navigate("/upload");
              }}
            >
              Cancel All
            </button>

            <button
              type="button"
              className="primary-button paused-retry-btn"
              onClick={handleRetryConnection}
            >
              ↻ Retry Connection
            </button>
          </div>
        </section>

        <div className="paused-support-text">
          <p>
            Documents uploaded to OCR Scanning are encrypted and processed
            securely. If you continue to experience issues, please contact our
            support team.
          </p>

          <div>
            <a href="#">System Status</a>
            <span>·</span>
            <a href="#">Contact Support</a>
          </div>
        </div>
      </main>

      <AppFooter />
    </div>
  );
});