const darkColors = [
  "#1E293B",
  "#374151",
  "#3B0764",
  "#064E3B",
  "#7F1D1D",
  "#1E3A8A",
  "#312E81",
  "#4C1D95",
  "#0F172A",
];

export const getRandomDarkColor = (): string => {
  const randomIndex = Math.floor(Math.random() * darkColors.length);
  return darkColors[randomIndex];
};

export default getRandomDarkColor;
