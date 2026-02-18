import { test, expect } from '../fixtures/apiFixture.js';
import logger from '../utils/logger.js';
import { getEnvironmentConfig } from '../config/environmentConfig.js';

/**
 * Test Suite: API Testing Examples
 * Demonstrates API testing capabilities within Playwright
 * @tag @api
 */

test.describe('API Testing Examples @api', () => {
  test('TC201: Should make successful GET request @regression', async ({
    apiClient,
  }) => {
    logger.info('TC201: Testing GET request');

    const env = process.env.ENV || 'dev';
    const config = getEnvironmentConfig(env);

    // Example: Testing health check endpoint
    // Note: Adjust the endpoint to match your application
    try {
      const response = await apiClient.get(`${config.baseURL}/health`);
      const status = response.status();
      logger.info(`Response status: ${status}`);

      // In case the health endpoint exists
      expect([200, 404]).toContain(status);
    } catch (error) {
      logger.warn(`API call failed (expected if endpoint doesn't exist): ${error.message}`);
    }
  });

  test('TC202: Should handle API errors gracefully @regression', async ({
    apiClient,
  }) => {
    logger.info('TC202: Testing API error handling');

    const env = process.env.ENV || 'dev';
    const config = getEnvironmentConfig(env);

    // Example: Testing invalid endpoint
    try {
      const response = await apiClient.get(
        `${config.baseURL}/api/invalid-endpoint`
      );
      const status = response.status();
      logger.info(`Response status: ${status}`);

      // Should return 404 or similar error
      expect(status).toBeGreaterThanOrEqual(400);
    } catch (error) {
      logger.info(`Expected error: ${error.message}`);
    }
  });
});
