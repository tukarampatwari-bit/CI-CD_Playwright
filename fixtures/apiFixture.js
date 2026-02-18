import { test as baseTest } from '@playwright/test';
import logger from '../utils/logger.js';

/**
 * API Testing Fixture
 * Provides utilities for API testing within Playwright tests
 */
export const apiTest = baseTest.extend({
  /**
   * Fixture: apiClient
   * Provides API client for making HTTP requests
   */
  apiClient: async ({ request }, use) => {
    logger.info('Initializing API Client');

    const apiClient = {
      /**
       * GET request
       */
      async get(url, options = {}) {
        logger.info(`GET request to: ${url}`);
        return request.get(url, options);
      },

      /**
       * POST request
       */
      async post(url, options = {}) {
        logger.info(`POST request to: ${url}`);
        return request.post(url, options);
      },

      /**
       * PUT request
       */
      async put(url, options = {}) {
        logger.info(`PUT request to: ${url}`);
        return request.put(url, options);
      },

      /**
       * DELETE request
       */
      async delete(url, options = {}) {
        logger.info(`DELETE request to: ${url}`);
        return request.delete(url, options);
      },

      /**
       * PATCH request
       */
      async patch(url, options = {}) {
        logger.info(`PATCH request to: ${url}`);
        return request.patch(url, options);
      },
    };

    await use(apiClient);
  },
});

export const test = apiTest;
export { expect } from '@playwright/test';
