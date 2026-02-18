export const testConfig = {
  // Default timeouts
  timeouts: {
    short: 5000,
    normal: 10000,
    long: 30000,
  },

  // Retry configuration
  retry: {
    maxRetries: 3,
    retryDelay: 1000,
  },

  // Wait strategies
  waitStrategies: {
    element: 10000,
    navigation: 30000,
    apiResponse: 15000,
  },

  // Test parallelization
  parallelization: {
    maxWorkers: 4,
    testTimeout: 60000,
  },

  // Screenshot and video settings
  media: {
    enableScreenshots: true,
    enableVideos: true,
    screenshotOnFailure: true,
    videoOnFailure: true,
  },

  // Browser configuration
  browser: {
    headless: true,
    slowMo: 0,
    args: ['--disable-blink-features=AutomationControlled'],
  },
};
