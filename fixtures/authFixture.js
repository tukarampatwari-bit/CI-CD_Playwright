import { test as baseTest } from '@playwright/test';
import { LoginPage } from '../pages/loginPage.js';
import { getEnvironmentConfig } from '../config/environmentConfig.js';
import logger from '../utils/logger.js';

/**
 * Custom authFixture
 * This fixture extends the base test with login functionality
 * It can be reused across multiple test files
 */
export const test = baseTest.extend({
  /**
   * Fixture: loginPage
   * Provides an instance of LoginPage
   */
  loginPage: async ({ page }, use) => {
    logger.info('Initializing LoginPage');
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },

  /**
   * Fixture: authenticatedPage
   * Provides a page that is already authenticated/logged in
   * This allows tests to skip login and start from the dashboard
   */
  authenticatedPage: async ({ page, loginPage }, use) => {
    const env = process.env.ENV || 'dev';
    const envConfig = getEnvironmentConfig(env);

    logger.info(`Setting up authenticated session for environment: ${env}`);

    // Navigate to login page
    await loginPage.navigateToLogin(envConfig.baseURL);

    // Wait for page to load
    await page.waitForLoadState('networkidle');

    // Perform login
    await loginPage.login(envConfig.username, envConfig.password);

    // Wait for navigation to complete
    await page.waitForLoadState('networkidle');

    logger.info('Authentication successful');

    // Provide the authenticated page to the test
    await use(page);

    // Cleanup
    logger.info('Closing authenticated session');
    await page.close();
  },

  /**
   * Fixture: environmentConfig
   * Provides environment-based configuration
   */
  environmentConfig: async ({}, use) => {
    const env = process.env.ENV || 'dev';
    const config = getEnvironmentConfig(env);
    logger.info(`Using environment config: ${env}`);
    await use(config);
  },
});

export { expect } from '@playwright/test';
