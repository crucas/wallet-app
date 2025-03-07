export const getCurrentDayOfSeason = (targetDate: Date) => {
  const currentYear = targetDate.getFullYear();

  const seasonStarts = [
    new Date(currentYear, 2, 1),
    new Date(currentYear, 5, 1),
    new Date(currentYear, 8, 1),
    new Date(currentYear, 11, 1),
  ];

  const startOfSeason = seasonStarts
    .filter((date) => date <= targetDate)
    .sort((a, b) => b.getTime() - a.getTime())[0];
  const dayOfSeason = Math.ceil(
    (targetDate.getTime() - startOfSeason.getTime()) / (1000 * 60 * 60 * 24)
  );

  return dayOfSeason;
};
