/**
 * Expected responses and messages for validation
 */
export const expectedMessages = {
  loginSuccess: 'Login successful',
  invalidCredentials: 'Invalid credentials',
  usernameRequired: 'Username is required',
  passwordRequired: 'Password is required',
  accountLocked: 'Account locked',
  sessionExpired: 'Session expired',
  networkError: 'Network error',
};

/**
 * Selectors for different pages
 */
export const pageSelectors = {
  login: {
    container: '.login-container',
    usernameInput: 'input[id="email"]',
    passwordInput: 'input[id="password"]',
    loginButton: 'button[type="submit"]',
  },
  dashboard: {
    welcomeMessage: '.welcome-message',
    userProfile: '.user-profile',
    logoutButton: 'button[id="logout"]',
  },
};

/**
 * Test credentials for multiple test scenarios
 */
export const testAccounts = {
  primaryUser: {
    username: 'tukaram.patwari+01@thinkitive.com',
    password: 'Tuka@9849',
  },
  secondaryUser: {
    username: 'dev.user@thinkitive.com',
    password: 'DevPassword123',
  },
  adminUser: {
    username: 'admin@thinkitive.com',
    password: 'AdminPassword123',
  },
};
