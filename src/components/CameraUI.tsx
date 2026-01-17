interface CameraUIProps {
  isActive: boolean;
  onToggle: () => void;
}

export function CameraUI({ isActive, onToggle }: CameraUIProps) {
  return (
    <div className="camera-ui">
      <div className="camera-controls">
        <button
          className="camera-button"
          onClick={onToggle}
          aria-label={isActive ? "Stop camera" : "Start camera"}
        >
          <div
            className={`camera-button-inner ${isActive ? "recording" : ""}`}
          />
        </button>
      </div>
      <div className="camera-status">
        {isActive ? "Analyzing..." : "Camera Ready"}
      </div>
    </div>
  );
}
