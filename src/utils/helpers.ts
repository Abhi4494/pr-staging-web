export function groupByChunk<T>(items: T[], chunkSize: number): T[][] {
  const grouped: T[][] = [];

  for (let i = 0; i < items.length; i += chunkSize) {
    grouped.push(items.slice(i, i + chunkSize));
  }

  return grouped;
}