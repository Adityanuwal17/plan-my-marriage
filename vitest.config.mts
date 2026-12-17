import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig(({ mode }) => ({
  plugins: [react()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  test:
    mode === 'integration'
      ? {
          include: ['tests/integration/**/*.integration.test.ts'],
          environment: 'node',
          testTimeout: 45000,
          hookTimeout: 30000,
        }
      : {
          include: ['src/**/*.test.{ts,tsx}', 'tests/integration/target.test.ts'],
          environment: 'jsdom',
          setupFiles: ['./tests/setup.ts'],
          coverage: {
            provider: 'v8',
            include: ['src/**/*.{ts,tsx}'],
            exclude: ['**/*.test.*', '**/*.d.ts'],
            reporter: ['text', 'html'],
          },
        },
}));
