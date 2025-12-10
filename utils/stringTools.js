export function capitalize(str) {
  if (typeof str !== 'string') return "Invalid input";
  if (str.length === 0) return "";
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export function kebabCase(str) {
  if (typeof str !== 'string') return "Invalid input";
  return str
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-');
}
