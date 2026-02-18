import { test, expect } from '../fixtures/authFixture.js';
import { loginTestData } from '../data/testData.js';
import logger from '../utils/logger.js';

/**
 * Test Suite: Login functionality
 * Tests for the login page and authentication
 * @tag @smoke @regression
 */

test.describe('Login Functionality @smoke @regression', () => {
  test.beforeEach(async ({ loginPage, environmentConfig }) => {
    logger.info('Setting up test - navigating to login page');
    await loginPage.navigateToLogin(environmentConfig.baseURL);
    await loginPage.page.waitForLoadState('networkidle');
  });

  test('TC001: Should successfully login with valid credentials @smoke', async ({
    loginPage,
    environmentConfig,
    page,
  }) => {
    logger.info('TC001: Testing successful login with valid credentials');

    // Act: Login with valid credentials
    await loginPage.login(
      environmentConfig.username,
      environmentConfig.password
    );

    // Wait for page navigation
    await page.waitForLoadState('networkidle');

    // Assert: Verify successful login
    const url = page.url();
    logger.info(`Current URL after login: ${url}`);
    expect(url).not.toContain('login');
  });

  test('TC002: Should display error with invalid password @regression', async ({
    loginPage,
    page,
  }) => {
    logger.info('TC002: Testing login with invalid password');

    // Act: Login with invalid password
    await loginPage.login(
      loginTestData.invalidPassword.username,
      loginTestData.invalidPassword.password
    );

    // Wait for error
    await page.waitForTimeout(2000);

    // Assert: Verify error is displayed
    const isErrorDisplayed = await loginPage.isErrorDisplayed();
    expect(isErrorDisplayed).toBeTruthy();
  });

  test('TC003: Should display error with empty username @regression', async ({
    loginPage,
    page,
  }) => {
    logger.info('TC003: Testing login with empty username');

    // Act: Try to login without username
    await loginPage.fillText(loginTestData.emptyUsername.username, '');
    await loginPage.enterPassword(loginTestData.emptyUsername.password);
    await loginPage.clickLoginButton();

    // Wait for error
    await page.waitForTimeout(2000);

    // Assert: Verify error message
    const isErrorDisplayed = await loginPage.isErrorDisplayed();
    expect(isErrorDisplayed).toBeTruthy();
  });

  test('TC004: Should display error with empty password @regression', async ({
    loginPage,
    page,
  }) => {
    logger.info('TC004: Testing login with empty password');

    // Act: Try to login without password
    await loginPage.enterUsername(loginTestData.emptyPassword.username);
    await loginPage.fillText(loginTestData.emptyPassword.password, '');
    await loginPage.clickLoginButton();

    // Wait for error
    await page.waitForTimeout(2000);

    // Assert: Verify error message
    const isErrorDisplayed = await loginPage.isErrorDisplayed();
    expect(isErrorDisplayed).toBeTruthy();
  });

  test('TC005: Should persist username when Remember Me is checked @regression', async ({
    loginPage,
    page,
  }) => {
    logger.info('TC005: Testing Remember Me functionality');

    // Act: Login with Remember Me checked
    await loginPage.enterUsername(loginTestData.validUser.username);
    await loginPage.clickRememberMe();
    await loginPage.enterPassword(loginTestData.validUser.password);

    // Assert: Verify Remember Me checkbox is checked
    const isChecked = await page
      .locator(loginPage.selectors.rememberMeCheckbox)
      .isChecked();
    expect(isChecked).toBeTruthy();
  });

  test('TC006: Should verify login page title @regression', async ({
    loginPage,
  }) => {
    logger.info('TC006: Verifying login page title');

    // Assert: Verify page title
    const title = await loginPage.getTitle();
    expect(title).toBeTruthy();
    expect(title.toLowerCase()).toContain('login');
  });
    
  test('TC007: Should verify login container is visibleses @smoke', async ({
    loginPage,
  }) => {
    logger.info('TC007: Verifying login container visibility');

    // Assert: Verify login container is visible
    const isVisible = await loginPage.isLoginPageDisplayed();
    expect(isVisible).toBeTruthy();
  });

  test('TC008: Should clear credentials correctly @regression', async ({
    loginPage,
    environmentConfig,
  }) => {
    logger.info('TC008: Testing credential clearing');

    // Act: Enter credentials
    await loginPage.enterUsername(environmentConfig.username);
    await loginPage.enterPassword(environmentConfig.password);

    // Act: Clear credentials
    await loginPage.clearCredentials();

    // Assert: Verify credentials are cleared
    const usernameValue = await loginPage.page
      .locator(loginPage.selectors.usernameInput)
      .inputValue();
    const passwordValue = await loginPage.page
      .locator(loginPage.selectors.passwordInput)
      .inputValue();

    expect(usernameValue).toBe('');
    expect(passwordValue).toBe('');
  });
});

/**
 * Test Suite: Login negative scenarios
 * @tag @regression
 */
test.describe('Login Negative Scenarios @regression', () => {
  test.beforeEach(async ({ loginPage, environmentConfig }) => {
    logger.info('Setting up test - navigating to login page');
    await loginPage.navigateToLogin(environmentConfig.baseURL);
  });

  test('TC009: Should handle SQL injection attempt safely @regression', async ({
    loginPage,
    page,
  }) => {
    logger.info('TC009: Testing SQL injection protection');

    // Act: Try SQL injection
    await loginPage.login(
      loginTestData.sqlInjection.username,
      loginTestData.sqlInjection.password
    );

    // Wait for response
    await page.waitForTimeout(2000);

    // Assert: Verify error is displayed (not logged in)
    const url = page.url();
    expect(url).toContain('login');
  });

  test('TC010: Should handle XSS injection attempt safely @regression', async ({
    loginPage,
    page,
  }) => {
    logger.info('TC010: Testing XSS injection protection');

    // Act: Try XSS injection
    await loginPage.login(
      loginTestData.specialCharacters.username,
      loginTestData.specialCharacters.password
    );

    // Wait for response
    await page.waitForTimeout(2000);

    // Assert: Verify not logged in
    const url = page.url();
    expect(url).toContain('login');
  });
});
