export function getRandomFromRange(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

export function getRandomBelowX(x: number) {
  return Math.floor(Math.random() * x);
}