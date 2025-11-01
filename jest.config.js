const { pathsToModuleNameMapper } = require('ts-jest');

module.exports = {
  // Use jest-preset-angular for Angular-specific configuration
  preset: 'jest-preset-angular',
  
  // Root directory for tests
  roots: ['<rootDir>/src/'],
  
  // Test match patterns
  testMatch: [
    '**/+(*.)+(spec).+(ts)',
  ],
  
  // Setup files that run before each test
  setupFilesAfterEnv: ['<rootDir>/setup-jest.ts'],
  
  // Module name mapping for path resolution
  moduleNameMapper: {
    '^@app/(.*)$': '<rootDir>/src/app/$1',
    '^@environments/(.*)$': '<rootDir>/src/environments/$1',
    '^@assets/(.*)$': '<rootDir>/src/assets/$1',
  },
  
  // Coverage configuration
  collectCoverage: false,
  coverageDirectory: 'coverage',
  collectCoverageFrom: [
    'src/**/*.ts',
    '!src/main.ts',
    '!src/polyfills.ts',
    '!src/**/*.d.ts',
    '!src/**/index.ts',
    '!src/**/*.module.ts',
    '!src/**/*.interface.ts',
    '!src/**/*.enum.ts',
    '!src/**/*.model.ts',
    '!src/**/*.spec.ts',
    '!src/**/*.stories.ts',
  ],
  
  coverageReporters: [
    'html',
    'text-summary',
    'lcov',
  ],
  
  // Test environment
  testEnvironment: 'jsdom',
  
  // Clear mocks automatically between every test
  clearMocks: true,
  
  // Restore mocks automatically between every test
  restoreMocks: true,
  
  // Coverage thresholds (optional - adjust as needed)
  coverageThreshold: {
    global: {
      branches: 70,
      functions: 70,
      lines: 70,
      statements: 70,
    },
  },
  
  // Module file extensions
  moduleFileExtensions: ['ts', 'html', 'js', 'json'],
  
  // Transform ignore patterns
  transformIgnorePatterns: [
    'node_modules/(?!.*\\.mjs$)',
  ],
  
  // Verbose output (set to true for detailed test output)
  verbose: false,
  
  // Error on deprecated features
  errorOnDeprecated: true,
  
  // Maximum number of concurrent workers
  maxWorkers: '50%',
};