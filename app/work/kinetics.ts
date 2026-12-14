// Motion constants for the local work study.
export const motionSettings = {
  lenisLerp: 0.104,
  stagger: 0.06,
  cyclingSeconds: 2.6,
};

export function wrap(n: number, size: number) {
  return ((n % size) + size) % size;
}

export function stagger(index: number) {
  return `${(index * motionSettings.stagger).toFixed(3)}s`;
}
