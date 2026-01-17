import { useState, useEffect, useRef } from "react";
import { analyzeImage } from "../mockAnalysis";
import type { LetterPosition } from "../types";

interface UseFrameAnalysisProps {
  videoRef: React.RefObject<HTMLVideoElement | null>;
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  isActive: boolean;
}

export function useFrameAnalysis({
  videoRef,
  canvasRef,
  isActive,
}: UseFrameAnalysisProps) {
  const [letters, setLetters] = useState<LetterPosition[]>([]);
  const analysisIntervalRef = useRef<number | null>(null);

  // Analyze frames periodically when active
  useEffect(() => {
    if (!isActive || !videoRef.current || !canvasRef.current) {
      if (analysisIntervalRef.current) {
        clearInterval(analysisIntervalRef.current);
        analysisIntervalRef.current = null;
      }
      return;
    }

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    // Set canvas dimensions to match video
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;

    const analyzeFrame = async () => {
      if (video.readyState === video.HAVE_ENOUGH_DATA) {
        // Draw current video frame to canvas
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

        // Get image data for analysis
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);

        // Run analysis (mock for now)
        const result = await analyzeImage(imageData);
        setLetters(result.letters);
      }
    };

    // Analyze every 500ms
    analysisIntervalRef.current = window.setInterval(analyzeFrame, 500);
    analyzeFrame(); // Run immediately

    return () => {
      if (analysisIntervalRef.current) {
        clearInterval(analysisIntervalRef.current);
        analysisIntervalRef.current = null;
      }
    };
  }, [isActive, videoRef, canvasRef]);

  // Clear letters when deactivated
  useEffect(() => {
    if (!isActive) {
      // Use setTimeout to avoid synchronous setState in effect
      const timeoutId = setTimeout(() => {
        setLetters([]);
      }, 0);
      return () => clearTimeout(timeoutId);
    }
  }, [isActive]);

  return letters;
}

