export function numberToKNotation(num: number): string {
  function format(n: number, depth: number): string {
    if (n < 1000) return n.toString() + "K".repeat(depth);
    return format(Math.round(n / 1000), depth + 1);
  }

  return format(num, 0);
}
