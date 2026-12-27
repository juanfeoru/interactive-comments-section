type TimeUnit = 'minute' | 'hour' | 'day' | 'week' | 'month' | 'year';

export function formatRelativeTime(timestamp: number): string {
  const elapsedMs = Date.now() - timestamp;

  if (elapsedMs < 60_000) {
    return 'just now';
  }

  const minutes = Math.floor(elapsedMs / 60_000);
  if (minutes < 60) {
    return formatAgo(minutes, 'minute');
  }

  const hours = Math.floor(minutes / 60);
  if (hours < 24) {
    return formatAgo(hours, 'hour');
  }

  const days = Math.floor(hours / 24);
  if (days < 7) {
    return formatAgo(days, 'day');
  }

  if (days < 30) {
    return formatAgo(Math.floor(days / 7), 'week');
  }

  if (days < 365) {
    return formatAgo(Math.floor(days / 30), 'month');
  }

  return formatAgo(Math.floor(days / 365), 'year');
}

function formatAgo(count: number, unit: TimeUnit): string {
  const label = count === 1 ? unit : `${unit}s`;
  return `${count} ${label} ago`;
}
