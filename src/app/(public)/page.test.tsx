import { render, screen, within } from '@testing-library/react';
import { expect, test } from 'vitest';
import HomePage from '@/app/(public)/page';

test('identifies Plan My Marriage in the main heading', () => {
  render(<HomePage />);
  const main = within(screen.getByRole('main'));
  expect(main.getByRole('heading', { level: 1, name: 'Plan My Marriage' })).toBeVisible();
});
