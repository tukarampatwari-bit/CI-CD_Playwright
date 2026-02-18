# Playwright Automation Framework - Contribution Guide

## Getting Started for Contributors

### Prerequisites
- Node.js 16 or higher
- npm or yarn
- Git

### Setup Development Environment

1. **Clone repository and install dependencies**
   ```bash
   git clone <repo-url>
   cd playwright-automation-framework
   npm install
   npx playwright install
   ```

2. **Create feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Create .env file from example**
   ```bash
   cp .env.example .env
   # Update with your credentials
   ```

## Project Structure Guidelines

### Adding New Tests

1. **Create test file in `tests/`**
   ```javascript
   // tests/feature.spec.js
   import { test, expect } from '../fixtures/authFixture.js';
   
   test.describe('Feature Name @tag', () => {
     test('TC001: Test description', async ({ loginPage, page }) => {
       // Arrange
       // Act
       // Assert
     });
   });
   ```

2. **Use proper naming convention**
   - Test Files: `feature.spec.js`
   - Test Cases: `TC001`, `TC002`, etc.
   - Test Names: Descriptive and indicate test purpose

### Adding New Pages

1. **Create page object in `pages/`**
   ```javascript
   // pages/featurePage.js
   import { BasePage } from './basePage.js';
   
   export class FeaturePage extends BasePage {
     selectors = {
       element1: '#selector1',
       element2: '.selector2',
     };
     
     async doSomething() {
       // Implementation
     }
   }
   ```

2. **Extend BasePage** - Don't duplicate base functionality

### Adding Test Data

1. **Update `data/testData.js`** with new test scenarios
2. **Add constants to `data/constants.js`** if needed

## Code Standards

### Naming Conventions

- **Files**: camelCase (e.g., `loginPage.js`)
- **Classes**: PascalCase (e.g., `LoginPage`)
- **Methods**: camelCase (e.g., `enterUsername()`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `DEFAULT_TIMEOUT`)
- **Test Cases**: TC + Number (e.g., `TC001`)

### Code Organization

1. **Use descriptive variable names**
   ```javascript
   // Good
   const loginButton = page.locator('.login-button');
   
   // Avoid
   const btn = page.locator('.button');
   ```

2. **Add logging for debugging**
   ```javascript
   import logger from '../utils/logger.js';
   logger.info('User action performed');
   ```

3. **Handle errors gracefully**
   ```javascript
   try {
     await someAction();
   } catch (error) {
     logger.error(`Action failed: ${error.message}`);
     throw error;
   }
   ```

4. **Use meaningful assertions**
   ```javascript
   // Good
   expect(loginPage.isDisplayed()).toBeTruthy();
   
   // Avoid
   expect(true).toBe(true);
   ```

## Testing Best Practices

### Test Structure (AAA Pattern)

```javascript
test('Should login successfully', async ({ loginPage, page }) => {
  // ARRANGE - Setup
  const testUser = { username: 'user@test.com', password: 'pass' };
  
  // ACT - Perform action
  await loginPage.login(testUser.username, testUser.password);
  
  // ASSERT - Verify results
  expect(page.url()).not.toContain('login');
});
```

### Test Tags

- `@smoke` - Critical tests that run in CI/CD
- `@regression` - Comprehensive test coverage
- `@api` - API testing
- `@ui` - UI testing
- `@authenticated` - Tests requiring authentication
- `@slow` - Tests that take longer to run

### Test Independence

- Each test should be independent
- Setup before test using hooks
- Cleanup after test
- Don't depend on test execution order

## Running Tests Locally

```bash
# All tests
npm test

# Specific suite
npm test tests/login.spec.js

# With specific tag
npm test -- --grep @smoke

# Headed mode
npm run test:headed

# Debug mode
npm run test:debug

# Specific environment
ENV=prod npm test
```

## Debugging

### Enable Debug Mode
```bash
npm run test:debug
```

### Add Debugging
```javascript
// Pause test execution
await page.pause();

// Log information
logger.info('Debug message');

// Take screenshot
await loginPage.takeScreenshot('debug');
```

### View Logs
```bash
# See all logs
tail -f logs/combined.log

# See errors only
tail -f logs/error.log
```

## Git Workflow

### Before Committing

1. **Run tests locally**
   ```bash
   npm test
   ```

2. **Format code**
   ```bash
   npm run format
   ```

3. **Lint code**
   ```bash
   npm run lint
   ```

### Commit Guidelines

- Use clear, descriptive commit messages
- Reference test case numbers when applicable
- Keep commits focused and atomic

```bash
git commit -m "Add TC001-TC003 login tests

- Test successful login
- Test login with invalid password  
- Test login with empty credentials"
```

### Pull Request

1. Create descriptive PR title
2. Link related issues
3. Ensure all GitHub Actions pass
4. Request review from maintainers

## CI/CD Integration

### GitHub Actions Workflow

The framework includes automated CI/CD through GitHub Actions:

1. **Triggered on**: Push to main/develop branches, Pull requests
2. **Runs**: 
   - Dependency installation
   - Browser installation
   - Test execution (all browsers)
   - Report generation
3. **Artifacts**: HTML reports, test results, logs

### Secrets Configuration

Add these secrets to GitHub repository:

```
PROD_USERNAME - Production test username
PROD_PASSWORD - Production test password
```

## Troubleshooting Development

### Issue: Tests timeout locally but pass in CI
- Increase timeout in playwright.config.js
- Check local network connectivity
- Verify browser installation

### Issue: Selectors fail
- Use `npm run codegen` to record correct selectors
- Verify page has fully loaded
- Check if page structure has changed

### Issue: Authentication fails
- Verify .env file has correct credentials
- Check if credentials have expired
- Verify login URL is correct

## Performance Optimization

### Parallel Execution
- Tests run in parallel by default
- Configure workers in playwright.config.js
- Use sharding for large test suites

### Screenshot/Video Optimization
- Only capture on failure to save resources
- Configure in playwright.config.js

## Documentation

Update README.md or relevant docs when:
- Adding new features
- Changing test structure
- Modifying configuration
- Adding new utilities

## Questions or Issues?

1. Check existing documentation
2. Review similar test implementations
3. Open GitHub issue with details
4. Contact team lead

---

**Thank you for contributing! 🚀**
