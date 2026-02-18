import logger from './logger.js';

export class WaitUtils {
  /**
   * Wait for element to be visible
   */
  static async waitForElement(page, selector, timeout = 10000) {
    logger.info(`Waiting for element: ${selector}`);
    await page.waitForSelector(selector, { timeout });
    return page.locator(selector);
  }

  /**
   * Wait for element to be enabled
   */
  static async waitForElementEnabled(page, selector, timeout = 10000) {
    logger.info(`Waiting for element to be enabled: ${selector}`);
    await page.locator(selector).isEnabled({ timeout });
  }

  /**
   * Wait for navigation
   */
  static async waitForNavigation(page, action, timeout = 30000) {
    logger.info('Waiting for navigation');
    await Promise.all([page.waitForNavigation({ timeout }), action()]);
  }

  /**
   * Wait for API response
   */
  static async waitForAPIResponse(page, urlPattern, action, timeout = 15000) {
    logger.info(`Waiting for API response matching: ${urlPattern}`);
    const responsePromise = page.waitForResponse(
      (response) => response.url().includes(urlPattern),
      { timeout }
    );
    await action();
    return responsePromise;
  }

  /**
   * Wait for timeout
   */
  static async sleep(ms) {
    logger.debug(`Sleeping for ${ms}ms`);
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  /**
   * Retry action with exponential backoff
   */
  static async retryWithBackoff(action, maxRetries = 3, initialDelay = 1000) {
    let lastError;
    for (let i = 0; i < maxRetries; i++) {
      try {
        logger.info(`Attempt ${i + 1} of ${maxRetries}`);
        return await action();
      } catch (error) {
        lastError = error;
        if (i < maxRetries - 1) {
          const delay = initialDelay * Math.pow(2, i);
          logger.warn(
            `Attempt ${i + 1} failed, retrying after ${delay}ms: ${error.message}`
          );
          await this.sleep(delay);
        }
      }
    }
    throw lastError;
  }
}

export class ScreenshotUtils {
  /**
   * Take screenshot with timestamp
   */
  static async takeScreenshot(page, name) {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const filename = `screenshots/${name}-${timestamp}.png`;
    logger.info(`Taking screenshot: ${filename}`);
    await page.screenshot({ path: filename });
    return filename;
  }

  /**
   * Take full page screenshot
   */
  static async takeFullPageScreenshot(page, name) {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const filename = `screenshots/${name}-full-${timestamp}.png`;
    logger.info(`Taking full page screenshot: ${filename}`);
    await page.screenshot({ path: filename, fullPage: true });
    return filename;
  }
}

export class ValidationUtils {
  /**
   * Validate element is visible
   */
  static async validateElementVisible(page, selector) {
    logger.info(`Validating element is visible: ${selector}`);
    const element = page.locator(selector);
    return await element.isVisible();
  }

  /**
   * Validate element contains text
   */
  static async validateElementText(page, selector, expectedText) {
    logger.info(
      `Validating element contains text: ${selector} - "${expectedText}"`
    );
    const element = page.locator(selector);
    return (await element.textContent()).includes(expectedText);
  }

  /**
   * Validate URL
   */
  static async validateURL(page, expectedURL) {
    logger.info(`Validating URL: ${expectedURL}`);
    return page.url().includes(expectedURL);
  }

  /**
   * Validate page title
   */
  static async validatePageTitle(page, expectedTitle) {
    logger.info(`Validating page title: ${expectedTitle}`);
    return (await page.title()).includes(expectedTitle);
  }
}

export class SeleniumStyleUtils {
  /**
   * JavaScript executor (similar to Selenium)
   */
  static async executeScript(page, script, ...args) {
    logger.info('Executing JavaScript');
    return await page.evaluate(
      ({ script, args }) => {
        // eslint-disable-next-line no-eval
        return eval(`(${script})`)(args);
      },
      { script, args }
    );
  }

  /**
   * Scroll to element
   */
  static async scrollToElement(page, selector) {
    logger.info(`Scrolling to element: ${selector}`);
    await page.locator(selector).scrollIntoViewIfNeeded();
  }

  /**
   * Get element attribute
   */
  static async getAttribute(page, selector, attribute) {
    logger.info(`Getting attribute ${attribute} from ${selector}`);
    return await page.locator(selector).getAttribute(attribute);
  }

  /**
   * Get element text
   */
  static async getText(page, selector) {
    logger.info(`Getting text from ${selector}`);
    return await page.locator(selector).textContent();
  }
}
