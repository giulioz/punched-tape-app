import type { LetterPosition } from "../types";

interface CameraOverlayProps {
  letters: LetterPosition[];
  videoWidth: number;
  videoHeight: number;
}

export function CameraOverlay({
  letters,
  videoWidth,
  videoHeight,
}: CameraOverlayProps) {
  return (
    <div className="camera-overlay">
      {letters.map((letterPos, index) => (
        <div
          key={index}
          className="letter-marker"
          style={{
            left: `${(letterPos.x / videoWidth) * 100}%`,
            top: `${(letterPos.y / videoHeight) * 100}%`,
          }}
        >
          {letterPos.letter}
        </div>
      ))}
    </div>
  );
}
