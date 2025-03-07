export function calculateDailyPoints(dayOfSeason: number): number {
  if (dayOfSeason === 1) return 2;
  if (dayOfSeason === 2) return 3;
  let prev = 3,
    prevPrev = 2,
    points = 0;
  for (let i = 3; i <= dayOfSeason; i++) {
    points = Math.round(prevPrev + prev * 0.6);
    prevPrev = prev;
    prev = points;
  }

  return points;
}
