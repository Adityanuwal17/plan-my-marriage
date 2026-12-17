import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test, vi } from 'vitest';
import { Button } from './button';

test('supports mouse and keyboard activation without implicitly submitting a form', async () => {
  const user = userEvent.setup();
  const click = vi.fn();
  render(
    <form>
      <Button variant="outline" onClick={click}>
        Continue
      </Button>
    </form>,
  );
  const button = screen.getByRole('button', { name: 'Continue' });
  expect(button).toHaveAttribute('type', 'button');
  await user.click(button);
  await user.keyboard('{Enter} ');
  expect(click).toHaveBeenCalledTimes(3);
});

test('prevents repeated submissions and keeps the button name while busy', async () => {
  const user = userEvent.setup();
  const click = vi.fn();
  const { rerender } = render(
    <Button loading type="submit" onClick={click}>
      Save
    </Button>,
  );
  const button = screen.getByRole('button', { name: 'Save' });
  expect(button).toHaveAttribute('type', 'submit');
  expect(button).toHaveAttribute('aria-busy', 'true');
  expect(button).toBeDisabled();
  await user.click(button);
  rerender(
    <Button disabled onClick={click}>
      Save
    </Button>,
  );
  await user.click(button);
  expect(click).not.toHaveBeenCalled();
  rerender(<Button onClick={click}>Save</Button>);
  await user.click(button);
  expect(click).toHaveBeenCalledOnce();
});

test('keeps token typography when overriding colours and spacing', () => {
  render(
    <Button size="lg" variant="ghost" className="text-primary px-2">
      Edit
    </Button>,
  );
  const button = screen.getByRole('button');
  expect(button).toHaveClass('text-label-lg', 'text-primary', 'px-2', 'min-h-control-lg');
  expect(button).not.toHaveClass('px-6');
});
