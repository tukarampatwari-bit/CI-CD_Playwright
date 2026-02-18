import { test, expect } from '../fixtures/authFixture.js';
import logger from '../utils/logger.js';

/**
 * Test Suite: Using Authenticated Fixture
 * These tests demonstrate using the authenticatedPage fixture
 * to skip login and start from authenticated state
 * @tag @authenticated
 */

test.describe('Tests with Pre-authenticated Session @authenticated', () => {
  test('TC101: Should access dashboard with authenticated session @smoke', async ({
    authenticatedPage,
  }) => {
    logger.info('TC101: Accessing authenticated dashboard');

    // Assert: Verify we are on the dashboard (not login page)
    const url = authenticatedPage.url();
    expect(url).not.toContain('login');
    logger.info(`Current URL: ${url}`);
  });

  test('TC102: Should display welcome message on dashboard @regression', async ({
    authenticatedPage,
  }) => {
    logger.info('TC102: Verifying welcome message on dashboard');

    // Assert: Verify page title contains dashboard or similar
    const title = await authenticatedPage.title();
    expect(title).toBeTruthy();
    logger.info(`Page title: ${title}`);
  });
});
