import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test } from 'vitest';
import { Input } from './input';
import { Label } from './label';

test('label targets its input and validation feedback is associated with it', async () => {
  const user = userEvent.setup();
  render(
    <>
      <Label htmlFor="email">Email</Label>
      <Input id="email" type="email" aria-invalid="true" aria-describedby="hint" />
      <p id="hint">Enter a valid address.</p>
    </>,
  );
  const input = screen.getByRole('textbox', { name: 'Email' });
  await user.click(screen.getByText('Email'));
  expect(input).toHaveFocus();
  await user.keyboard('invalid');
  expect(input).toHaveValue('invalid');
  expect(input).toBeInvalid();
  expect(input).toHaveAccessibleDescription('Enter a valid address.');
});
