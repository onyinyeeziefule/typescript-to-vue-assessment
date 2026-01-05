export function acceptArray<T>(array: T[]): T | undefined {
  return array.length > 0 ? array[0] : undefined;
}

export function filterByProperty<T, K extends keyof T>(
  items: T[],
  property: K,
  value: T[K]
): T[] {
  return items.filter(item => item[property] === value);
}
