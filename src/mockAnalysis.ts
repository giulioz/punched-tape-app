import type { AnalysisResult } from "./types";

// Store fixed letter positions so they don't jump around
let cachedPositions: AnalysisResult["letters"] | null = null;
let cachedDimensions: { width: number; height: number } | null = null;

/**
 * Mock image analysis function
 * This will be replaced with the actual analysis script later
 *
 * @param imageData - Image data from the camera feed
 * @returns Analysis result with letter positions
 */
export async function analyzeImage(
  imageData: ImageData,
): Promise<AnalysisResult> {
  // Simulate async processing delay
  await new Promise((resolve) => setTimeout(resolve, 100));

  const width = imageData.width;
  const height = imageData.height;

  // Generate fixed positions once based on dimensions
  // If dimensions change, regenerate positions
  if (
    !cachedPositions ||
    !cachedDimensions ||
    cachedDimensions.width !== width ||
    cachedDimensions.height !== height
  ) {
    // Generate random but fixed positions for the letters
    // Simulating a punched tape pattern - letters arranged horizontally
    const centerY = height / 2;
    const spacing = width / 8; // Space letters evenly across the width
    const startX = width / 4;

    cachedPositions = [
      { letter: "A", x: startX, y: centerY },
      { letter: "B", x: startX + spacing, y: centerY },
      { letter: "C", x: startX + spacing * 2, y: centerY },
      { letter: "D", x: startX + spacing * 3, y: centerY },
      { letter: "E", x: startX + spacing * 4, y: centerY },
    ];

    cachedDimensions = { width, height };
  }

  return { letters: cachedPositions };
}
