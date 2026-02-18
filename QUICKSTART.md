# Quick Start Guide

Get up and running with the Playwright Automation Framework in 5 minutes!

## ⚙️ Prerequisites

- Node.js 16+ ([Download](https://nodejs.org/))
- Git
- A code editor (VS Code recommended)

## 🚀 Quick Setup

### 1. Clone & Install
```bash
git clone <repository-url>
cd playwright-automation-framework
npm install
npx playwright install
```

### 2. Configure Environment
```bash
cp .env.example .env
```

Update `.env` with your credentials:
```env
ENV=prod
PROD_USERNAME=tukaram.patwari+01@thinkitive.com
PROD_PASSWORD=Tuka@9849
```

### 3. Run Your First Test
```bash
npm test
```

✅ **Done!** Your first automation test just ran!

## 📝 Running Different Tests

```bash
# All tests
npm test

# Only smoke tests (quick smoke)
npm run test:smoke

# Only regression tests
npm run test:regression

# Specific environment
npm run test:prod    # Production
npm run test:staging # Staging
npm run test:dev     # Development

# View results in browser
npm run test:report
```

## 🎯 Write Your First Test

Create `tests/mytest.spec.js`:

```javascript
import { test, expect } from '../fixtures/authFixture.js';

test.describe('My First Test @smoke', () => {
  test('Login successfully', async ({ loginPage, environmentConfig, page }) => {
    // Navigate to login
    await loginPage.navigateToLogin(environmentConfig.baseURL);
    
    // Login
    await loginPage.login(environmentConfig.username, environmentConfig.password);
    
    // Verify login success
    expect(page.url()).not.toContain('login');
  });
});
```

Run it:
```bash
npm test tests/mytest.spec.js
```

## 🏗️ Project Structure at a Glance

```
📦 playwright-automation-framework
 ├── 📁 tests/              ← Your test files here
 ├── 📁 pages/              ← Page objects (LoginPage, etc.)
 ├── 📁 fixtures/           ← Setup/teardown logic
 ├── 📁 data/               ← Test data and constants
 ├── 📁 utils/              ← Helper utilities
 ├── 📁 config/             ← Configuration files
 ├── 📄 playwright.config.js ← Playwright settings
 ├── 📄 package.json        ← Dependencies
 └── 📄 .env                ← Your credentials
```

## 🔑 Key Concepts

### Login Without Repeating Code

Instead of logging in every test, use the `authenticatedPage` fixture:

```javascript
test('Access dashboard directly', async ({ authenticatedPage }) => {
  // Page is already logged in!
  expect(authenticatedPage.url()).not.toContain('login');
});
```

### Using Page Objects

```javascript
test('Custom login test', async ({ loginPage, environmentConfig }) => {
  // Use page object methods
  await loginPage.navigateToLogin(environmentConfig.baseURL);
  await loginPage.enterUsername('user@test.com');
  await loginPage.enterPassword('password123');
  await loginPage.clickLoginButton();
});
```

### Common Actions

```javascript
// Available through loginPage or any page object:
await loginPage.goto(url);
await loginPage.clickElement(selector);
await loginPage.fillText(selector, 'value');
await loginPage.getElementText(selector);
await loginPage.waitForElement(selector);
await loginPage.takeScreenshot('name');
```

## 🐛 Debugging

### Run in Debug Mode
```bash
npm run test:debug
```
Then use the Playwright Inspector that opens.

### Run in Headed Mode (see browser)
```bash
npm run test:headed
```

### Generate Selectors
```bash
npm run codegen https://qa.nulogic-ehr.com/login
```

## 📊 View Reports

After tests run:
```bash
npm run test:report
```

Reports include:
- ✅ Pass/Fail status
- 📸 Screenshots
- 🎬 Video recordings
- ⏱️ Duration

## 🌍 Multi-Environment Testing

Test against different environments:

```bash
ENV=dev npm test       # Development
ENV=staging npm test   # Staging  
ENV=prod npm test      # Production
```

Each has its own URL and credentials in `.env`

## 💡 Pro Tips

1. **Use tags for filtering**
   ```bash
   npm run test:smoke    # Only @smoke tests
   npm run test:regression # Only @regression tests
   ```

2. **Single test execution**
   ```bash
   npm test -- --grep "TC001"
   ```

3. **Single file execution**
   ```bash
   npm test tests/login.spec.js
   ```

4. **Keep browser open for debugging**
   ```bash
   npm run test:headed -- --debug
   ```

5. **Run serially (one test at a time)**
   ```bash
   npm run test:serial
   ```

## ❓ Troubleshooting

### Tests timeout?
- Increase wait time in `playwright.config.js`
- Check internet connection
- Verify website is up

### Selectors not found?
- Use `npm run codegen` to record correct selectors
- Wait for page to fully load
- Check page structure

### Login fails?
- Verify credentials in `.env`
- Check if credentials expired
- Check login URL is correct

### Tests fail locally but pass in CI?
- Clear browser cache: `rm -rf .auth`
- Reinstall browsers: `npx playwright install`
- Check for hardcoded values

## 📚 Learn More

- **Full Documentation**: See [README.md](README.md)
- **Architecture Details**: See [ARCHITECTURE.md](ARCHITECTURE.md)
- **Contributing Guide**: See [CONTRIBUTING.md](CONTRIBUTING.md)
- **Playwright Docs**: [playwright.dev](https://playwright.dev)

## 🚀 Next Steps

1. ✅ Run tests locally
2. ✅ Write your first test
3. ✅ Push to GitHub
4. ✅ Watch CI/CD pipeline run automatically
5. ✅ View HTML reports in GitHub Actions artifacts

## 📞 Need Help?

- Check logs: `tail -f logs/combined.log`
- Review existing tests in `tests/`
- Check documentation in `docs/` (if present)
- Open GitHub issue with details

---

**Happy Testing! 🎭**

For detailed information, see the full [README.md](README.md)
