import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { formatRelativeTime } from './formatRelativeTime';

const NOW = new Date('2026-01-15T12:00:00Z').getTime();
const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

describe('formatRelativeTime', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(NOW);
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('returns "just now" for less than a minute', () => {
    expect(formatRelativeTime(NOW)).toBe('just now');
    expect(formatRelativeTime(NOW - 59 * SECOND)).toBe('just now');
  });

  it('formats minutes and uses singular/plural correctly', () => {
    expect(formatRelativeTime(NOW - MINUTE)).toBe('1 minute ago');
    expect(formatRelativeTime(NOW - 5 * MINUTE)).toBe('5 minutes ago');
    expect(formatRelativeTime(NOW - 59 * MINUTE)).toBe('59 minutes ago');
  });

  it('formats hours and uses singular/plural correctly', () => {
    expect(formatRelativeTime(NOW - HOUR)).toBe('1 hour ago');
    expect(formatRelativeTime(NOW - 23 * HOUR)).toBe('23 hours ago');
  });

  it('formats days and uses singular/plural correctly', () => {
    expect(formatRelativeTime(NOW - DAY)).toBe('1 day ago');
    expect(formatRelativeTime(NOW - 6 * DAY)).toBe('6 days ago');
  });

  it('formats weeks from 7 days and keeps weeks below 30 days', () => {
    expect(formatRelativeTime(NOW - 7 * DAY)).toBe('1 week ago');
    expect(formatRelativeTime(NOW - 13 * DAY)).toBe('1 week ago');
    expect(formatRelativeTime(NOW - 14 * DAY)).toBe('2 weeks ago');
    expect(formatRelativeTime(NOW - 29 * DAY)).toBe('4 weeks ago');
  });

  it('formats months from 30 days and keeps months below 365 days', () => {
    expect(formatRelativeTime(NOW - 30 * DAY)).toBe('1 month ago');
    expect(formatRelativeTime(NOW - 59 * DAY)).toBe('1 month ago');
    expect(formatRelativeTime(NOW - 60 * DAY)).toBe('2 months ago');
    expect(formatRelativeTime(NOW - 364 * DAY)).toBe('12 months ago');
  });

  it('formats years from 365 days', () => {
    expect(formatRelativeTime(NOW - 365 * DAY)).toBe('1 year ago');
    expect(formatRelativeTime(NOW - 730 * DAY)).toBe('2 years ago');
  });
});
