import { test as baseTest } from '@playwright/test';
import logger from '../utils/logger.js';
import { WaitUtils, ValidationUtils, ScreenshotUtils } from '../utils/commonUtils.js';

/**
 * Common Utilities Fixture
 * Provides common utilities for all tests
 */
export const utilsTest = baseTest.extend({
  /**
   * Fixture: waitUtils
   * Provides wait utilities
   */
  waitUtils: async ({}, use) => {
    logger.info('Initializing WaitUtils');
    await use(WaitUtils);
  },

  /**
   * Fixture: validationUtils
   * Provides validation utilities
   */
  validationUtils: async ({}, use) => {
    logger.info('Initializing ValidationUtils');
    await use(ValidationUtils);
  },

  /**
   * Fixture: screenshotUtils
   * Provides screenshot utilities
   */
  screenshotUtils: async ({}, use) => {
    logger.info('Initializing ScreenshotUtils');
    await use(ScreenshotUtils);
  },
});

export { expect } from '@playwright/test';
