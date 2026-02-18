import { BasePage } from './basePage.js';
import logger from '../utils/logger.js';

/**
 * Login Page Object
 * Encapsulates all interactions with the login page
 */
export class LoginPage extends BasePage {
  // Selectors
  selectors = {
    usernameInput: 'input[id="email"]',
    passwordInput: 'input[id="password"]',
    loginButton: 'button[type="submit"]',
    errorMessage: '.error-message',
    successMessage: '.success-message',
    rememberMeCheckbox: '#rememberMe',
    forgotPasswordLink: 'a[href*="forgot"]',
    pageTitle: 'h1',
    loginContainer: '.login-container',
  };

  /**
   * Navigate to login page
   */
  async navigateToLogin(baseURL) {
    logger.info('Navigating to login page');
    await this.goto(`${baseURL}/login`);
  }

  /**
   * Enter username
   */
  async enterUsername(username) {
    logger.info(`Entering username: ${username}`);
    await this.waitAndFill(this.selectors.usernameInput, username);
  }

  /**
   * Enter password
   */
  async enterPassword(password) {
    logger.info('Entering password');
    await this.waitAndFill(this.selectors.passwordInput, password);
  }

  /**
   * Click login button
   */
  async clickLoginButton() {
    logger.info('Clicking login button');
    await this.waitAndClick(this.selectors.loginButton);
  }

  /**
   * Perform login action
   */
  async login(username, password) {
    logger.info(`Logging in with username: ${username}`);
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLoginButton();
  }

  /**
   * Check if login page is displayed
   */
  async isLoginPageDisplayed() {
    logger.info('Checking if login page is displayed');
    return await this.isElementVisible(this.selectors.loginContainer);
  }

  /**
   * Get error message
   */
  async getErrorMessage() {
    logger.info('Getting error message');
    return await this.getElementText(this.selectors.errorMessage);
  }

  /**
   * Check if error is displayed
   */
  async isErrorDisplayed() {
    logger.info('Checking if error message is displayed');
    return await this.isElementVisible(this.selectors.errorMessage);
  }

  /**
   * Click remember me checkbox
   */
  async clickRememberMe() {
    logger.info('Clicking remember me checkbox');
    await this.checkCheckbox(this.selectors.rememberMeCheckbox);
  }

  /**
   * Click forgot password link
   */
  async clickForgotPassword() {
    logger.info('Clicking forgot password link');
    await this.waitAndClick(this.selectors.forgotPasswordLink);
  }

  /**
   * Verify page title
   */
  async verifyPageTitle(expectedTitle) {
    logger.info(`Verifying page title: ${expectedTitle}`);
    const title = await this.getTitle();
    return title.includes(expectedTitle);
  }

  /**
   * Clear credentials
   */
  async clearCredentials() {
    logger.info('Clearing credentials');
    await this.clearField(this.selectors.usernameInput);
    await this.clearField(this.selectors.passwordInput);
  }
}
