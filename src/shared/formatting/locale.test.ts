import { expect, test } from 'vitest';
import { formatCurrency, formatDateTime } from './locale';

test('formats integer paise using Indian grouping', () => {
  expect(formatCurrency(125000000)).toBe('₹12,50,000');
  expect(formatCurrency(2500000)).toBe('₹25,000');
  expect(formatCurrency(5)).toBe('₹0.05');
  expect(formatCurrency(0)).toBe('₹0');
  expect(() => formatCurrency(1.2)).toThrow(RangeError);
});

test('formats the same instant in the wedding timezone with an Indian default', () => {
  const instant = new Date('2026-12-31T20:00:00Z');
  expect(formatDateTime(instant)).toContain('1 January 2027');
  expect(formatDateTime(instant, 'UTC')).toContain('31 December 2026');
});
