import { defineConfig } from 'vitest/config';

export default defineConfig({
    test: {
        include: ['db/**/*.test.ts', 'src/**/*.test.ts', 'workshop/**/*.test.ts'],
        environment: 'node',
    },
});
