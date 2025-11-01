// Jest setup file for Angular testing
import 'jest-preset-angular/setup-jest';

// Polyfills required for Jest
import 'zone.js';
import 'zone.js/testing';

// Global test utilities and mocks can be added here

// Mock for matchMedia (required for some Angular Material components)
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: jest.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(), // deprecated
    removeListener: jest.fn(), // deprecated
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
});

// Mock for ResizeObserver (if needed)
global.ResizeObserver = jest.fn().mockImplementation(() => ({
  observe: jest.fn(),
  unobserve: jest.fn(),
  disconnect: jest.fn(),
}));

// Mock for IntersectionObserver (if needed)
global.IntersectionObserver = jest.fn().mockImplementation(() => ({
  observe: jest.fn(),
  unobserve: jest.fn(),
  disconnect: jest.fn(),
}));

// Suppress console warnings for cleaner test output (optional)
// global.console.warn = jest.fn();

// Global test configuration
beforeEach(() => {
  // Reset all mocks before each test
  jest.clearAllMocks();
});

// Add custom matchers if needed
// Example: expect.extend({...});