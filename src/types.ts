// Types for the image analysis output
export interface LetterPosition {
  letter: string;
  x: number;
  y: number;
}

export interface AnalysisResult {
  letters: LetterPosition[];
}
