import { useState, useEffect, useRef } from "react";

interface UseCameraStreamProps {
  videoRef: React.RefObject<HTMLVideoElement | null>;
  constraints?: MediaTrackConstraints;
}

interface VideoDimensions {
  width: number;
  height: number;
}

export function useCameraStream({
  videoRef,
  constraints = { facingMode: "environment" },
}: UseCameraStreamProps) {
  const [videoDimensions, setVideoDimensions] = useState<VideoDimensions>({
    width: 0,
    height: 0,
  });
  const streamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    async function startCamera() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: constraints,
        });

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          streamRef.current = stream;

          videoRef.current.addEventListener("loadedmetadata", () => {
            if (videoRef.current) {
              setVideoDimensions({
                width: videoRef.current.videoWidth,
                height: videoRef.current.videoHeight,
              });
            }
          });
        }
      } catch (error) {
        console.error("Error accessing camera:", error);
        alert("Unable to access camera. Please check permissions.");
      }
    }

    startCamera();

    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, [videoRef, constraints]);

  return videoDimensions;
}

