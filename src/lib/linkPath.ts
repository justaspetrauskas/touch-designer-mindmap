export function linkPath(x0: number, y0: number, x1: number, y1: number): string {
  const mid = (x0 + x1) / 2
  return `M${x0},${y0} C${mid},${y0} ${mid},${y1} ${x1},${y1}`
}
