export default function hasTimeOverlap(
  startA: Date,
  endA: Date,
  startB: Date,
  endB: Date,
): boolean {
  if (endA <= startA || endB <= startB) {
    throw new Error("Invalid time range");
  }
  return startA < endB && endA > startB;
}
