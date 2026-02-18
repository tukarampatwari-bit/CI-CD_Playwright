# Playwright Automation Framework

Advanced enterprise-level Playwright automation framework with Page Object Model (POM), custom fixtures, and CI/CD integration.

## 📋 Overview

This is a comprehensive Playwright automation testing framework built following industry best practices, designed for scalability and maintainability in enterprise environments.

### Features

- ✅ **Page Object Model (POM)** - Organized and reusable page objects
- ✅ **Custom Fixtures** - Reusable authentication and API fixtures
- ✅ **Environment Management** - Support for dev, staging, and production environments
- ✅ **Comprehensive Logging** - Winston-based logging for debugging
- ✅ **Parallel Execution** - Tests run in parallel for faster execution
- ✅ **Multiple Browsers** - Support for Chromium, Firefox, and WebKit
- ✅ **HTML Reports** - Detailed HTML test reports with screenshots and videos
- ✅ **CI/CD Integration** - GitHub Actions workflow included
- ✅ **Test Data Management** - Centralized test data handling
- ✅ **API Testing** - Built-in API testing capabilities
- ✅ **Utilities** - Common utilities for wait, validation, screenshots

## 🏗️ Project Structure

```
playwright-automation-framework/
├── tests/                          # Test files
│   ├── login.spec.js              # Login functionality tests
│   ├── authenticated.spec.js      # Tests with authenticated session
│   └── api.spec.js                # API testing examples
├── pages/                          # Page objects
│   ├── basePage.js                # Base page object class
│   └── loginPage.js               # Login page object
├── fixtures/                       # Custom fixtures
│   ├── authFixture.js             # Authentication fixture
│   ├── apiFixture.js              # API testing fixture
│   └── utilsFixture.js            # Utilities fixture
├── config/                         # Configuration files
│   ├── environmentConfig.js       # Environment-based config
│   └── testConfig.js              # Test configuration
├── utils/                          # Utility classes
│   ├── logger.js                  # Winston logger setup
│   ├── commonUtils.js             # Wait, validation, screenshot utilities
│   └── apiUtils.js                # API utilities
├── data/                           # Test data
│   ├── testData.js                # Test scenarios and credentials
│   └── constants.js               # Constants and selectors
├── hooks/                          # Global hooks
│   └── globalHooks.js             # Global before/after hooks
├── playwright.config.js            # Playwright configuration
├── package.json                    # Dependencies and scripts
├── .env                            # Environment variables
├── .env.example                    # Example environment file
├── .gitignore                      # Git ignore patterns
└── .github/workflows/
    └── playwright.yml              # GitHub Actions workflow
```

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ installed
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd playwright-automation-framework
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install Playwright browsers**
   ```bash
   npx playwright install
   ```

4. **Configure environment**
   ```bash
   cp .env.example .env
   ```

   Update `.env` with your credentials:
   ```env
   PROD_USERNAME=tukaram.patwari+01@thinkitive.com
   PROD_PASSWORD=Tuka@9849
   ```

## 🧪 Running Tests

### Run all tests
```bash
npm test
```

### Run tests in specific environment
```bash
npm run test:prod     # Production
npm run test:staging  # Staging
npm run test:dev      # Development
```

### Run specific test suites
```bash
npm run test:smoke      # Run @smoke tagged tests
npm run test:regression # Run @regression tagged tests
```

### Run tests in headed mode (view browser)
```bash
npm run test:headed
```

### Run tests serially (one at a time)
```bash
npm run test:serial
```

### Run tests in debug mode
```bash
npm run test:debug
```

### View HTML report
```bash
npm run test:report
```

## 📝 Test Structure

### Login Test Example

```javascript
test('TC001: Should successfully login with valid credentials @smoke', async ({
  loginPage,
  environmentConfig,
  page,
}) => {
  // Arrange
  await loginPage.navigateToLogin(environmentConfig.baseURL);

  // Act
  await loginPage.login(
    environmentConfig.username,
    environmentConfig.password
  );
  await page.waitForLoadState('networkidle');

  // Assert
  expect(page.url()).not.toContain('login');
});
```

### Using Authenticated Fixture

```javascript
test('Should access dashboard', async ({ authenticatedPage }) => {
  // The page is already logged in
  expect(authenticatedPage.url()).not.toContain('login');
});
```

## 🔧 Configuration

### Environment Configuration

Edit [config/environmentConfig.js](config/environmentConfig.js) to add/modify environments:

```javascript
const environments = {
  dev: {
    baseURL: 'https://dev.nulogic-ehr.com',
    username: process.env.DEV_USERNAME,
    password: process.env.DEV_PASSWORD,
  },
  // ... more environments
};
```

### Playwright Configuration

Edit [playwright.config.js](playwright.config.js) to customize:
- Browser types (Chromium, Firefox, WebKit)
- Parallel workers
- Timeouts
- Screenshots/Video settings
- Reporters

## 📊 Reporting

The framework generates multiple report types:

1. **HTML Report** - Interactive HTML with screenshots and videos
2. **JSON Report** - Machine-readable results
3. **JUnit Report** - CI/CD integration
4. **Console Report** - Terminal output

Reports are generated in `playwright-report/` directory.

## 🔑 Page Objects

### BasePage
Base class with common methods:
- Navigation (`goto`, `goBack`, `reload`)
- Element interaction (`click`, `fill`, `select`)
- Waits and validations
- Screenshots

### LoginPage
Extends BasePage with login-specific methods:
- `navigateToLogin(baseURL)`
- `enterUsername(username)`
- `enterPassword(password)`
- `clickLoginButton()`
- `login(username, password)` - Complete login flow

## 🔌 Custom Fixtures

### authFixture
- `loginPage` - Instance of LoginPage
- `authenticatedPage` - Pre-logged in page
- `environmentConfig` - Environment configuration

### apiFixture
- `apiClient` - API testing client with GET, POST, PUT, DELETE

### utilsFixture
- `waitUtils` - Wait utilities
- `validationUtils` - Validation utilities
- `screenshotUtils` - Screenshot utilities

## 📚 Utilities

### WaitUtils
- `waitForElement(page, selector, timeout)`
- `waitForNavigation(page, action, timeout)`
- `waitForAPIResponse(page, urlPattern, action, timeout)`
- `retryWithBackoff(action, maxRetries, initialDelay)`

### ValidationUtils
- `validateElementVisible(page, selector)`
- `validateElementText(page, selector, expectedText)`
- `validateURL(page, expectedURL)`
- `validatePageTitle(page, expectedTitle)`

### APIUtils
- `get(page, url, headers)`
- `post(page, url, data, headers)`
- `put(page, url, data, headers)`
- `delete(page, url, headers)`

## 🔍 Logging

Logs are generated in `logs/` directory:
- `combined.log` - All logs
- `error.log` - Error logs only

Configure log level in `.env`:
```env
LOG_LEVEL=info  # debug, info, warn, error
```

## 🚀 CI/CD Integration

GitHub Actions workflow is configured in [.github/workflows/playwright.yml](.github/workflows/playwright.yml)

### Workflow Features
- Runs on push to main branch
- Parallel test execution
- Generates HTML reports
- Uploads artifacts
- Environment-based testing

### GitHub Secrets
Configure these secrets in GitHub repository settings:
```
PROD_USERNAME - Production username
PROD_PASSWORD - Production password
```

## 📱 Supported Browsers

- ✅ Chromium
- ✅ Firefox
- ✅ WebKit (Safari)

Change in `playwright.config.js`:

```javascript
projects: [
  { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
  { name: 'webkit', use: { ...devices['Desktop Safari'] } },
]
```

## 🛠️ Development

### Code Formatting
```bash
npm run format
```

### Linting
```bash
npm run lint
```

### Code Generation
```bash
npm run codegen
```

## 📖 Best Practices

1. **Use Page Objects** - Encapsulate selectors and interactions
2. **Test Data Management** - Keep test data centralized
3. **Assertions** - Use clear, meaningful assertions
4. **Logging** - Log important steps for debugging
5. **Tagging** - Use @smoke, @regression tags for test categorization
6. **Environment Variables** - Never hardcode credentials
7. **Reusable Fixtures** - Use fixtures for common setup
8. **Error Handling** - Gracefully handle errors with retries

## 🐛 Troubleshooting

### Tests timing out
- Increase timeout in `playwright.config.js`
- Check network connectivity
- Check if selectors are correct

### Selectors not found
- Use `npm run codegen` to generate selectors
- Check if page has loaded completely
- Use explicit waits

### Authentication fails
- Verify credentials in `.env`
- Check if credentials have changed
- Verify login URL is correct

## 📄 License

MIT License - see LICENSE file

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📞 Support

For issues and questions, please open an issue in the repository.

---

**Happy Testing! 🎭**
