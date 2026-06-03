export function getPolaroidTransform(index: number): { rotate: number, translateX: number, translateY: number } {
  // Use seeded deterministic pseudo-random
  const seed = index * 9301 + 49297;
  const sinVal = Math.sin(seed);
  
  // rotate: between -6deg and +6deg
  const rotate = (sinVal * 6);
  
  // translateX: between -12px and +12px
  const translateX = (Math.sin(seed * 2) * 12);
  
  // translateY: between -8px and +8px
  const translateY = (Math.sin(seed * 3) * 8);
  
  return { rotate, translateX, translateY };
}
