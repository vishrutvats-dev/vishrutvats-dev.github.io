import nextJest from 'next/jest.js';

const createJestConfig = nextJest({ dir: './' });

export default createJestConfig({
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  testMatch: ['<rootDir>/__tests__/**/*.test.{ts,tsx}'],
  moduleNameMapper: { '^@/(.*)$': '<rootDir>/$1' },
  collectCoverageFrom: ['app/page.tsx', 'components/**/*.tsx', 'data/**/*.ts', 'lib/**/*.ts'],
  coverageThreshold: { global: { statements: 90, branches: 80, functions: 90, lines: 90 } },
});
