import logger from '../utils/logger.js';

/**
 * Base Page Object Model class
 * All page objects should extend this class
 */
export class BasePage {
  constructor(page) {
    this.page = page;
  }

  /**
   * Navigate to a specific URL
   */
  async goto(url) {
    logger.info(`Navigating to: ${url}`);
    await this.page.goto(url);
  }

  /**
   * Navigate back
   */
  async goBack() {
    logger.info('Navigating back');
    await this.page.goBack();
  }

  /**
   * Navigate forward
   */
  async goForward() {
    logger.info('Navigating forward');
    await this.page.goForward();
  }

  /**
   * Refresh page
   */
  async reload() {
    logger.info('Reloading page');
    await this.page.reload();
  }

  /**
   * Close page
   */
  async close() {
    logger.info('Closing page');
    await this.page.close();
  }

  /**
   * Get page title
   */
  async getTitle() {
    const title = await this.page.title();
    logger.info(`Page title: ${title}`);
    return title;
  }

  /**
   * Get current URL
   */
  async getCurrentURL() {
    const url = this.page.url();
    logger.info(`Current URL: ${url}`);
    return url;
  }

  /**
   * Wait for URL to match pattern
   */
  async waitForURL(urlPattern, timeout = 30000) {
    logger.info(`Waiting for URL to match: ${urlPattern}`);
    await this.page.waitForURL(urlPattern, { timeout });
  }

  /**
   * Click on element
   */
  async clickElement(selector) {
    logger.info(`Clicking element: ${selector}`);
    await this.page.click(selector);
  }

  /**
   * Fill text in input field
   */
  async fillText(selector, text) {
    logger.info(`Filling text in ${selector}: ${text}`);
    await this.page.fill(selector, text);
  }

  /**
   * Clear text from field
   */
  async clearField(selector) {
    logger.info(`Clearing field: ${selector}`);
    await this.page.fill(selector, '');
  }

  /**
   * Type text character by character
   */
  async typeText(selector, text, delay = 0) {
    logger.info(`Typing text in ${selector}: ${text}`);
    await this.page.locator(selector).type(text, { delay });
  }

  /**
   * Select option by label
   */
  async selectOption(selector, value) {
    logger.info(`Selecting option ${value} from ${selector}`);
    await this.page.selectOption(selector, value);
  }

  /**
   * Check checkbox
   */
  async checkCheckbox(selector) {
    logger.info(`Checking checkbox: ${selector}`);
    await this.page.check(selector);
  }

  /**
   * Uncheck checkbox
   */
  async unCheckCheckbox(selector) {
    logger.info(`Unchecking checkbox: ${selector}`);
    await this.page.uncheck(selector);
  }

  /**
   * Press keyboard key
   */
  async pressKey(key) {
    logger.info(`Pressing key: ${key}`);
    await this.page.press('body', key);
  }

  /**
   * Wait for selector
   */
  async waitForElement(selector, timeout = 10000) {
    logger.info(`Waiting for element: ${selector}`);
    await this.page.waitForSelector(selector, { timeout });
  }

  /**
   * Check if element is visible
   */
  async isElementVisible(selector) {
    try {
      const isVisible = await this.page.locator(selector).isVisible();
      logger.info(`Element ${selector} visibility: ${isVisible}`);
      return isVisible;
    } catch (error) {
      logger.warn(`Element ${selector} not found or error: ${error.message}`);
      return false;
    }
  }

  /**
   * Get element text
   */
  async getElementText(selector) {
    logger.info(`Getting text from element: ${selector}`);
    return await this.page.locator(selector).textContent();
  }

  /**
   * Get element attribute
   */
  async getElementAttribute(selector, attribute) {
    logger.info(`Getting ${attribute} from element: ${selector}`);
    return await this.page.locator(selector).getAttribute(attribute);
  }

  /**
   * Wait and click
   */
  async waitAndClick(selector, timeout = 10000) {
    logger.info(`Waiting and clicking element: ${selector}`);
    await this.page.waitForSelector(selector, { timeout });
    await this.page.click(selector);
  }

  /**
   * Wait and fill
   */
  async waitAndFill(selector, text, timeout = 10000) {
    logger.info(`Waiting and filling element: ${selector}`);
    await this.page.waitForSelector(selector, { timeout });
    await this.page.fill(selector, text);
  }

  /**
   * Hover over element
   */
  async hoverElement(selector) {
    logger.info(`Hovering over element: ${selector}`);
    await this.page.hover(selector);
  }

  /**
   * Double click element
   */
  async doubleClickElement(selector) {
    logger.info(`Double clicking element: ${selector}`);
    await this.page.dblclick(selector);
  }

  /**
   * Right click element
   */
  async rightClickElement(selector) {
    logger.info(`Right clicking element: ${selector}`);
    await this.page.click(selector, { button: 'right' });
  }

  /**
   * Drag and drop
   */
  async dragAndDrop(sourceSelector, targetSelector) {
    logger.info(
      `Dragging ${sourceSelector} and dropping on ${targetSelector}`
    );
    await this.page.dragAndDrop(sourceSelector, targetSelector);
  }

  /**
   * Switch to iframe
   */
  async switchToFrame(selector) {
    logger.info(`Switching to frame: ${selector}`);
    return this.page.frameLocator(selector).locator('body');
  }

  /**
   * Accept alert
   */
  async acceptAlert() {
    logger.info('Accepting alert');
    this.page.once('dialog', (dialog) => {
      dialog.accept();
    });
  }

  /**
   * Dismiss alert
   */
  async dismissAlert() {
    logger.info('Dismissing alert');
    this.page.once('dialog', (dialog) => {
      dialog.dismiss();
    });
  }

  /**
   * Take screenshot
   */
  async takeScreenshot(name) {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const filename = `screenshots/${name}-${timestamp}.png`;
    logger.info(`Taking screenshot: ${filename}`);
    await this.page.screenshot({ path: filename });
    return filename;
  }
}
