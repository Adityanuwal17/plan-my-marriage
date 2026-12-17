import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import { Alert } from './alert';
import { Badge } from './badge';
import { Card } from './card';
import { Spinner } from './spinner';

test.each(['success', 'warning', 'info', 'error'] as const)(
  'provides readable %s feedback',
  (tone) => {
    render(
      <Card>
        <Badge tone={tone}>State</Badge>
        <Alert tone={tone}>Details</Alert>
      </Card>,
    );
    const message = screen.getByRole(tone === 'error' ? 'alert' : 'status');
    expect(message).toHaveTextContent('Details');
    expect(screen.getByText('State')).toBeVisible();
    expect(message.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  },
);

test('only standalone loading indicators announce a status', () => {
  render(
    <>
      <Spinner />
      <Spinner label="Loading" />
    </>,
  );
  expect(screen.getByRole('status')).toHaveTextContent('Loading');
});
