// Translation relative to normal document flow. Keep both photo layers aligned.
export const motionSettings = {
  photo: 0.4,
  headline: 0.1,
  introduction: 0.2,
  lenisLerp: 0.104,
  stagger: 0.075,
  gallerySeconds: 63,
  cyclingSeconds: 2.6,
};
export function parallax(y: number, ratio: number) {
  return Math.max(y, 0) * ratio;
}
export function wrap(n: number, size: number) {
  return ((n % size) + size) % size;
}
