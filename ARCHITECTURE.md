# Playwright Automation Framework - Project Architecture

## High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Test Execution Layer                     │
│              (@playwright/test framework)                   │
└─────────────────────────────────────────────────────────────┘
                              │
┌─────────────────────────────▼─────────────────────────────────┐
│                  Custom Fixtures Layer                        │
│  (authFixture, apiFixture, utilsFixture)                     │
└─────────────────────────────────────────────────────────────┘
                              │
┌─────────────────────────────▼─────────────────────────────────┐
│                   Page Objects Layer                          │
│  (LoginPage, BasePage, other page objects)                   │
└─────────────────────────────────────────────────────────────┘
                              │
┌─────────────────────────────▼─────────────────────────────────┐
│                    Utilities Layer                            │
│  (Wait, Validation, Screenshot, API utilities)               │
└─────────────────────────────────────────────────────────────┘
                              │
┌─────────────────────────────▼─────────────────────────────────┐
│                Configuration & Logging                        │
│  (Environment config, Logger, Test config)                   │
└─────────────────────────────────────────────────────────────┘
                              │
┌─────────────────────────────▼─────────────────────────────────┐
│                  Application Under Test                       │
│           (https://qa.nulogic-ehr.com/login)                 │
└─────────────────────────────────────────────────────────────┘
```

## Component Architecture

### 1. Test Layer
- Test files in `tests/` directory
- Use custom fixtures for setup/teardown
- Follow AAA (Arrange-Act-Assert) pattern
- Include proper logging

### 2. Fixtures Layer
**authFixture.js**
- `loginPage` - LoginPage instance
- `authenticatedPage` - Pre-authenticated page
- `environmentConfig` - Environment configuration

**apiFixture.js**
- `apiClient` - HTTP client for API testing

**utilsFixture.js**
- `waitUtils` - Wait operations
- `validationUtils` - Validation checks
- `screenshotUtils` - Screenshot operations

### 3. Page Objects Layer

**BasePage.js**
```
├── Navigation (goto, goBack, reload)
├── Element Interaction (click, fill, select)
├── Waits (waitForElement, waitForURL)
├── Validations (isVisible, getText)
└── Screenshots
```

**LoginPage.js** (extends BasePage)
```
├── navigateToLogin(baseURL)
├── enterUsername(username)
├── enterPassword(password)
├── clickLoginButton()
├── login(username, password)
└── Validation methods
```

### 4. Utilities Layer

**logger.js**
- Winston-based logging
- File and console transport
- Log levels: debug, info, warn, error

**commonUtils.js**
- WaitUtils - Smart wait strategies
- ValidationUtils - Element/page validations
- ScreenshotUtils - Screenshot capture
- SeleniumStyleUtils - Selenium-like operations

**apiUtils.js**
- API testing utilities
- HTTP request methods
- Network interception

### 5. Configuration & Data Layer

**environmentConfig.js**
- Environment-specific URLs
- Credentials management
- Timeout configurations

**testConfig.js**
- Test timeouts
- Retry configurations
- Screenshot/video settings

**testData.js**
- Login test scenarios
- Environment credentials
- Test accounts

## Data Flow

```
Test File
    │
    ├─→ Custom Fixture (authFixture)
    │       │
    │       └─→ LoginPage (extends BasePage)
    │               │
    │               ├─→ CommonUtils (wait, validate)
    │               │
    │               └─→ Logger
    │
    └─→ Configuration (environmentConfig)
            │
            └─→ Test Data (testData.js)
```

## Test Execution Flow

```
1. Initialize Fixture
   └─→ Load environment config
   └─→ Create LoginPage instance
   
2. Setup (beforeEach)
   └─→ Navigate to login page
   └─→ Wait for page load
   
3. Test Execution
   └─→ Perform actions (login)
   └─→ Validate results
   
4. Cleanup (afterEach)
   └─→ Take screenshot if failed
   └─→ Log results
   
5. Reporter
   └─→ HTML Report generation
   └─→ Artifact upload
```

## Environment Handling

```
Environment Selection
    │
    ├─→ DEV
    │   ├─→ Base URL: https://dev.nulogic-ehr.com
    │   ├─→ Credentials: env vars
    │   └─→ Timeout: 10000ms
    │
    ├─→ STAGING
    │   ├─→ Base URL: https://staging.nulogic-ehr.com
    │   ├─→ Credentials: env vars
    │   └─→ Timeout: 15000ms
    │
    └─→ PROD
        ├─→ Base URL: https://qa.nulogic-ehr.com
        ├─→ Credentials: env vars
        └─→ Timeout: 20000ms
```

## Logging Strategy

```
Logger (Winston)
    │
    ├─→ Console Transport (Development)
    │   └─→ Colored output with timestamp
    │
    └─→ File Transport (All Levels)
        ├─→ combined.log (all logs)
        └─→ error.log (errors only)
```

## Parallel Execution Strategy

```
Playwright Configuration
    │
    ├─→ Workers: 4 (default)
    │
    ├─→ Projects
    │   ├─→ Chromium
    │   ├─→ Firefox
    │   └─→ WebKit
    │
    └─→ Sharding (for CI/CD)
        └─→ 4 shards per browser
```

## CI/CD Pipeline

```
GitHub Push
    │
    ├─→ Checkout code
    ├─→ Setup Node.js
    ├─→ Install dependencies
    ├─→ Install browsers
    │
    ├─→ Serial Tests (blocking)
    │   └─→ Dev environment baseline
    │
    ├─→ Parallel Tests (if serial passes)
    │   ├─→ Chromium (sharded)
    │   ├─→ Firefox (sharded)
    │   └─→ WebKit (sharded)
    │
    ├─→ Report Generation
    │   ├─→ Merge blob reports
    │   ├─→ Generate HTML
    │   └─→ Upload artifacts
    │
    └─→ Notifications
        └─→ GitHub Status
```

## Best Practices Implemented

1. **Separation of Concerns**
   - Page objects ≠ Tests
   - Fixtures ≠ Page objects
   - Utilities are reusable

2. **DRY (Don't Repeat Yourself)**
   - BasePage for common operations
   - Utilities for reusable functions
   - Fixtures for test setup

3. **Configuration Management**
   - Environment-based config
   - Credentials in environment variables
   - Centralized constants

4. **Logging & Debugging**
   - Winston logger throughout
   - Meaningful log messages
   - Error tracking

5. **Test Data Management**
   - Centralized test data
   - Multiple scenarios
   - Edge case coverage

6. **CI/CD Ready**
   - GitHub Actions workflow
   - Parallel execution
   - Report generation
   - Artifact management

## Scalability Considerations

### Adding New Features

1. Create new page object in `pages/`
2. Add selectors and methods
3. Extend BasePage
4. Use in fixtures/tests

### Adding New Test Scenarios

1. Create test file in `tests/`
2. Import fixtures
3. Follow AAA pattern
4. Include proper assertions

### Supporting New Environments

1. Add to `environmentConfig.js`
2. Add credentials to `.env`
3. Update CI/CD workflow
4. Configure in GitHub secrets

### Performance Optimization

1. Use parallel workers
2. Implement test sharding
3. Optimize wait times
4. Cache browser data

---

For more details, see [README.md](README.md) and [CONTRIBUTING.md](CONTRIBUTING.md)
