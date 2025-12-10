export function square(n) {
  if (typeof n !== 'number') return "Invalid input";
  return n * n;
}

export function cube(n) {
  if (typeof n !== 'number') return "Invalid input";
  return n * n * n;
}

export function sqrt(n) {
  if (typeof n !== 'number') return "Invalid input";
  if (n < 0) return "Error: Negative value not supported";
  return Math.sqrt(n);
}
