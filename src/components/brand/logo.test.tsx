import { render, screen } from '@testing-library/react';
import Link from 'next/link';
import { expect, test } from 'vitest';
import { Logo } from './logo';

test.each([true, false])('the brand link has one accessible name with markOnly=%s', (markOnly) => {
  render(
    <Link href="/">
      <Logo markOnly={markOnly} />
    </Link>,
  );
  expect(screen.getByRole('link')).toHaveAccessibleName('Plan My Marriage');
});
