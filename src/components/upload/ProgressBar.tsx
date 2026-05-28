interface ProgressBarProps {
  value: number;
  dark?: boolean;
}

export function ProgressBar({ value, dark = false }: ProgressBarProps) {
  return (
    <div className={`progress-track ${dark ? "progress-dark" : ""}`}>
      <div
        className="progress-fill"
        style={{ width: `${Math.min(Math.max(value, 0), 100)}%` }}
      />
    </div>
  );
}