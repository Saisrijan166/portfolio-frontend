export const lerp = (start: number, end: number, factor: number) => {
  return start + (end - start) * factor;
};

export const clamp = (val: number, min: number, max: number) => {
  return Math.max(min, Math.min(max, val));
};

export const generateGaussian = (mean: number, stdev: number) => {
  let u = 1 - Math.random();
  let v = Math.random();
  let z = Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
  return z * stdev + mean;
};
