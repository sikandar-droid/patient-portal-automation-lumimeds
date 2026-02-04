# Lumimeds Patient Portal - Test Automation

This project contains automated tests for the Lumimeds Patient Portal using Playwright and the Page Object Model pattern.

## Project Structure

```
Lumimeds-Patient-Portal/
├── pages/
│   ├── LoginPage.js              # Page Object Model for Login page
│   └── PatientProfilePage.js     # Page Object Model for Profile page
├── tests/
│   ├── example.spec.js           # Example tests
│   ├── login.spec.js             # Login functionality tests
│   └── patientProfile.spec.js    # Patient profile tests
├── package.json
├── playwright.config.js
└── README.md
```

## Page Object Model (POM)

The project uses the Page Object Model pattern to separate page objects from test logic:

### LoginPage.js
Contains all locators and methods related to the login page:
- `goto()` - Navigate to login page
- `fillEmail(email)` - Fill email field
- `fillPassword(password)` - Fill password field
- `clickLogin()` - Click login button
- `login(email, password)` - Complete login process
- `waitForDashboard()` - Wait for successful login
- `hasErrorMessage()` - Check for error messages
- `isOnLoginPage()` - Verify current page is login
- `isOnDashboard()` - Verify current page is dashboard

### PatientProfilePage.js
Contains all locators and methods related to the patient profile page:
- `navigateToProfile()` - Navigate to profile from dashboard
- `getPersonalInfoAddress()` - Get address from Personal Information
- `getShippingAddress()` - Get address from Shipping Address section
- `isAddressVisibleInPersonalInfo()` - Verify address in Personal Info
- `isAddressVisibleInShippingSection()` - Verify address in Shipping section
- `verifyAddressComponents()` - Verify individual address parts
- `isPersonalInfoSectionVisible()` - Check Personal Info section
- `isShippingAddressSectionVisible()` - Check Shipping Address section
- `isOnProfilePage()` - Verify current page is profile

## Test Coverage

### Login Tests (login.spec.js)

The test suite covers the following scenarios:

1. ✅ **Successful Login** - Valid email and password
2. ❌ **Invalid Email** - Wrong email with valid password
3. ❌ **Invalid Password** - Valid email with wrong password
4. ❌ **Both Invalid** - Wrong email and wrong password
5. ❌ **Empty Email** - Empty email field with valid password
6. ❌ **Empty Password** - Valid email with empty password
7. ❌ **Both Empty** - Both fields empty
8. ❌ **Invalid Email Format** - Malformed email address
9. ✅ **Page Elements** - Verify all login elements are present

### Patient Profile Tests (patientProfile.spec.js)

The test suite covers the following scenarios:

1. ✅ **Shipping Address Display** - Verify address in Personal Information section
2. ✅ **Profile Navigation** - Navigate from dashboard to profile page
3. ✅ **Address Components** - Verify all address parts (street, city, state, zip)
4. ✅ **Street Address** - Verify street address is displayed
5. ✅ **City Display** - Verify city is displayed
6. ✅ **State & Zip** - Verify state and zip code are displayed
7. ✅ **Section Accessibility** - Verify Personal Information section is accessible
8. ✅ **Data Persistence** - Address remains after page reload
9. ✅ **Complete Address** - All components present without missing data
10. ✅ **Navigation Elements** - Profile button and My Account link present
11. ✅ **Shipping Section** - Verify Shipping Address section (if exists)
12. ✅ **Page Load Time** - Profile page loads within acceptable time
13. ❌ **Unauthorized Access** - Cannot access profile without login

## Installation

```bash
npm install
```

## Running Tests

### Run all tests
```bash
npm test
```

### Run only login tests
```bash
npm run test:login
```

### Run only profile tests
```bash
npm run test:profile
```

### Run tests in headed mode (see browser)
```bash
npm run test:headed
```

### Run tests with UI mode (interactive)
```bash
npm run test:ui
```

### Debug tests
```bash
npm run test:debug
```

## Test Credentials

### Valid Credentials
- **Email:** sikandar.naeem@devslooptech.com
- **Password:** Test@123

### Invalid Test Cases
The tests automatically use various invalid credentials to test failure scenarios.

## Configuration

Tests are configured to run against the staging environment:
- **Login URL:** https://staging.lumimeds.com/patient/login
- **Dashboard URL:** https://staging.lumimeds.com/patient

## Customization

To add more test scenarios or update credentials, modify:
- `tests/login.spec.js` - Add new login test cases
- `tests/patientProfile.spec.js` - Add new profile test cases
- `pages/LoginPage.js` - Add new login page methods or locators
- `pages/PatientProfilePage.js` - Add new profile page methods or locators
- Test data constants at the top of test files

## Best Practices

1. **Page Object Model** - All page interactions are abstracted in page objects
2. **Reusable Methods** - Common actions are defined as methods
3. **Clear Test Names** - Each test describes what it's testing
4. **Proper Assertions** - Tests verify expected outcomes
5. **Test Isolation** - Each test is independent and can run alone

## Troubleshooting

If tests fail:
1. Check if the staging site is accessible
2. Verify credentials are still valid
3. Check if page elements have changed (update locators in LoginPage.js)
4. Run tests in headed mode to see what's happening: `npm run test:headed`
5. Use debug mode for step-by-step execution: `npm run test:debug`
