import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

// Keep custom text sizes independent of text colours.
const merge = extendTailwindMerge({
  extend: {
    theme: {
      text: [
        'display',
        'headline-lg',
        'headline-md',
        'title-lg',
        'title-md',
        'title-sm',
        'body-lg',
        'body-md',
        'body-sm',
        'label-lg',
        'label-md',
        'label-sm',
      ],
    },
  },
});

export function cn(...values: ClassValue[]) {
  return merge(clsx(values));
}
