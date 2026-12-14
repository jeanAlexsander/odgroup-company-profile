export const SHAPES = {
  landscape: { x: 1452, y: 890 },
  portrait: { x: 710, y: 890 },
} as const;
export type Shape = keyof typeof SHAPES;
export const aspect = (shape: Shape) => SHAPES[shape].x / SHAPES[shape].y;
