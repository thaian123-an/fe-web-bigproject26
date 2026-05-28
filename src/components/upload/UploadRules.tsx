export function UploadRules() {
  return (
    <div className="upload-rules">
      <div className="rule-item">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M8 3.75h6.7L18 7.05V20.25H8V3.75Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M14.7 3.75v3.3H18"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
        </svg>
        <span>
          <strong>ACCEPTED FORMATS:</strong> JPG, PNG, WEBP, PDF
        </span>
      </div>

      <span className="rule-dot">·</span>

      <div className="rule-item">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M12 3.8 17.4 6v4.7c0 3.4-2.1 6.5-5.4 7.6-3.3-1.1-5.4-4.2-5.4-7.6V6L12 3.8Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="m9.8 11.2 1.4 1.4 3-3.1"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span>
          <strong>MAX FILE SIZE:</strong> 10 MB PER FILE
        </span>
      </div>

      <span className="rule-dot">·</span>

      <div className="rule-item">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M5 12h13"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="m14 7 5 5-5 5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span>
          <strong>MAX FILES:</strong> 2 FILES
        </span>
      </div>
    </div>
  );
}