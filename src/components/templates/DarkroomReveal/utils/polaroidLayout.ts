// Deterministic tilt per card — no randomness so SSR matches client
const ROTATIONS  = [-3.5, 2.2, -1.8, 3.1, -2.6, 1.5, -4.0, 2.8, -1.2, 3.6];
const TRANSLATES = [0, 3, -4, 2, -3, 5, -2, 4, -5, 1];

export interface PolaroidTransform {
  rotate: number;
  translateX: number;
  translateY: number;
}

export function getPolaroidTransform(index: number): PolaroidTransform {
  return {
    rotate:     ROTATIONS[index  % ROTATIONS.length],
    translateX: TRANSLATES[index % TRANSLATES.length],
    translateY: 0, // vertical positioning handled by CSS
  };
}
