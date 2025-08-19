// Test environment setup
process.env.NODE_ENV = 'test';

// Global test utilities
global.testUtils = {
  // Mock database connection
  mockDb: {
    execute: jest.fn(),
    query: jest.fn(),
  },
  
  // Mock session
  mockSession: {
    user: {
      id: 1,
      username: 'admin',
      role: 'admin',
    },
  },
  
  // Mock flash messages
  mockFlash: {
    success: jest.fn(),
    error: jest.fn(),
  },
  
  // Helper to create mock request
  createMockRequest: (overrides = {}) => ({
    body: {},
    params: {},
    query: {},
    session: { ...global.testUtils.mockSession },
    flash: global.testUtils.mockFlash,
    ...overrides,
  }),
  
  // Helper to create mock response
  createMockResponse: () => {
    const res = {};
    res.status = jest.fn().mockReturnValue(res);
    res.json = jest.fn().mockReturnValue(res);
    res.render = jest.fn().mockReturnValue(res);
    res.redirect = jest.fn().mockReturnValue(res);
    res.send = jest.fn().mockReturnValue(res);
    res.locals = {};
    return res;
  },
  
  // Helper to create mock next function
  createMockNext: () => jest.fn(),
};

// Mock console methods in tests
global.console = {
  ...console,
  log: jest.fn(),
  debug: jest.fn(),
  info: jest.fn(),
  warn: jest.fn(),
  error: jest.fn(),
};

// Setup test database
beforeAll(async () => {
  // Add any global setup here
});

// Cleanup after tests
afterAll(async () => {
  // Add any global cleanup here
});

// Reset mocks between tests
beforeEach(() => {
  jest.clearAllMocks();
});
