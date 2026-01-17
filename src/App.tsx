import { useState, useRef } from "react";
import { CameraUI } from "./components/CameraUI";
import { CameraOverlay } from "./components/CameraOverlay";
import { useFrameAnalysis } from "./hooks/useFrameAnalysis";
import { useCameraStream } from "./hooks/useCameraStream";
import "./App.css";

function App() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isActive, setIsActive] = useState(false);

  const videoDimensions = useCameraStream({
    videoRef,
    constraints: { facingMode: "environment" },
  });

  const letters = useFrameAnalysis({
    videoRef,
    canvasRef,
    isActive,
  });

  const toggleCamera = () => {
    setIsActive((prev) => !prev);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <img src="/logo.webp" alt="Punched Tape Decoder" className="app-logo" />
      </header>

      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className="camera-video"
      />

      <canvas ref={canvasRef} style={{ display: "none" }} />

      {isActive && videoDimensions.width > 0 && (
        <CameraOverlay
          letters={letters}
          videoWidth={videoDimensions.width}
          videoHeight={videoDimensions.height}
        />
      )}

      <CameraUI isActive={isActive} onToggle={toggleCamera} />
    </div>
  );
}

export default App;
