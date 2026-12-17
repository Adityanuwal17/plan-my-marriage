import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test } from 'vitest';
import HomePage from './page';

test('presents the product and keeps illustrative controls out of keyboard navigation', () => {
  render(<HomePage />);
  const main = within(screen.getByRole('main'));
  expect(main.getByRole('heading', { level: 1, name: 'One wedding. One plan.' })).toBeVisible();
  expect(main.getAllByRole('article')).toHaveLength(6);
  expect(main.getByRole('img', { name: /example wedding workspace/i })).toBeVisible();
  expect(main.queryByRole('button', { name: 'Confirm RSVP' })).not.toBeInTheDocument();
  expect(main.getAllByRole('listitem')).toHaveLength(3);
  for (const link of screen.getAllByRole('link')) {
    const href = link.getAttribute('href');
    expect(href).toMatch(/^#.+/);
    expect(document.getElementById(href!.slice(1))).toBeInTheDocument();
  }
});

test('Escape dismisses navigation and restores keyboard focus', async () => {
  const user = userEvent.setup();
  render(<HomePage />);
  const menu = screen.getByRole('button', { name: 'Menu' });
  await user.click(menu);
  expect(menu).toHaveAttribute('aria-expanded', 'true');
  await user.tab();
  await user.keyboard('{Escape}');
  expect(menu).toHaveAttribute('aria-expanded', 'false');
  expect(menu).toHaveFocus();
});
