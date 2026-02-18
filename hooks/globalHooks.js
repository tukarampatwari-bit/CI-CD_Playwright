import { test } from '@playwright/test';
import logger from '../utils/logger.js';

/**
 * Global test hooks
 * Runs before and after all tests
 */

test.beforeAll(async () => {
  logger.info('='.repeat(80));
  logger.info('Starting test execution');
  logger.info(`Environment: ${process.env.ENV || 'dev'}`);
  logger.info(`Timestamp: ${new Date().toISOString()}`);
  logger.info('='.repeat(80));
});

test.afterAll(async () => {
  logger.info('='.repeat(80));
  logger.info('Test execution completed');
  logger.info(`Timestamp: ${new Date().toISOString()}`);
  logger.info('='.repeat(80));
});

/**
 * Test hooks
 * Runs before and after each test
 */

test.beforeEach(async ({ page }, testInfo) => {
  logger.info(`Starting test: ${testInfo.title}`);
  logger.info(`Test file: ${testInfo.file}`);

  // Setup page error handling
  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      logger.error(`Console error: ${msg.text()}`);
    }
  });

  page.on('pageerror', (error) => {
    logger.error(`Page error: ${error.message}`);
  });
});

test.afterEach(async ({ page }, testInfo) => {
  logger.info(`Completed test: ${testInfo.title}`);
  logger.info(`Status: ${testInfo.status}`);
  logger.info(`Duration: ${testInfo.duration}ms`);

  if (testInfo.status !== 'passed') {
    logger.error(`Test failed: ${testInfo.title}`);
    // Additional cleanup for failed tests
  }
});
