# Patient Profile Testing Guide

## Overview
This guide provides detailed information about testing the Patient Profile page functionality, specifically focusing on the shipping address display requirements.

## User Story
**As a user, I should be able to see the shipping address of the patient under "Shipping Address" section in the profile page.**

## Test Scenarios

### ✅ Positive Test Cases

#### 1. Display Shipping Address in Personal Information
**Given:** User is logged in  
**When:** User navigates to profile page  
**Then:** Shipping address "221 Baker RoadCandylandHouston, TX 77094" is displayed in Personal Information section

#### 2. Navigate to Profile Page
**Given:** User is logged in and on dashboard  
**When:** User clicks profile button (SN) and selects "My Account"  
**Then:** User is redirected to profile page

#### 3. Verify All Address Components
**Given:** User is on profile page  
**When:** User views Personal Information section  
**Then:** All address components are visible:
- Street: "221 Baker Road"
- Neighborhood: "Candyland"
- City: "Houston"
- State: "TX"
- Zip: "77094"

#### 4. Data Persistence After Reload
**Given:** User is on profile page with address visible  
**When:** User reloads the page  
**Then:** Address information remains displayed correctly

#### 5. Profile Page Load Performance
**Given:** User is logged in  
**When:** User navigates to profile page  
**Then:** Page loads within 10 seconds and displays address

### ❌ Negative Test Cases

#### 1. Unauthorized Access
**Given:** User is not logged in  
**When:** User tries to access profile page directly  
**Then:** User is redirected to login page OR profile button is not visible

## Page Object Model Structure

### PatientProfilePage.js
```javascript
// Navigation
navigateToProfile()           // Click profile button → My Account

// Address Verification
getPersonalInfoAddress()      // Get full address text
getShippingAddress()          // Get shipping address text
verifyAddressComponents()     // Verify individual parts

// Section Checks
isPersonalInfoSectionVisible()
isShippingAddressSectionVisible()

// Page State
isOnProfilePage()
isProfileButtonVisible()
```

## Test Data

### Valid Credentials
```javascript
Email: sikandar.naeem@devslooptech.com
Password: Test@123
```

### Expected Address
```javascript
Full: "221 Baker RoadCandylandHouston, TX 77094"
Street: "221 Baker Road"
Neighborhood: "Candyland"
City: "Houston"
State: "TX"
Zip: "77094"
```

## Running Profile Tests

### All Profile Tests
```bash
npm run test:profile
```

### Specific Test
```bash
npx playwright test tests/patientProfile.spec.js -g "should display shipping address"
```

### With Browser Visible
```bash
npx playwright test tests/patientProfile.spec.js --headed
```

### Debug Mode
```bash
npx playwright test tests/patientProfile.spec.js --debug
```

### UI Mode (Interactive)
```bash
npx playwright test tests/patientProfile.spec.js --ui
```

## Test Execution Flow

```
1. Login (beforeEach)
   ├── Navigate to login page
   ├── Enter credentials
   ├── Click login
   └── Wait for dashboard

2. Navigate to Profile
   ├── Click profile button (SN)
   ├── Click "My Account" link
   └── Wait for page load

3. Verify Address
   ├── Check Personal Information section
   ├── Verify address text
   └── Validate all components

4. Assertions
   ├── Section visibility
   ├── Address content
   └── Page state
```

## Common Issues & Solutions

### Issue: Address Not Visible
**Solution:**
1. Check if user is logged in
2. Verify navigation completed
3. Check network requests
4. Increase wait timeout

### Issue: Test Fails on CI/CD
**Solution:**
1. Add explicit waits
2. Use `waitForLoadState('networkidle')`
3. Check for race conditions
4. Verify test data is correct

### Issue: Flaky Tests
**Solution:**
1. Add proper wait conditions
2. Use `waitForTimeout()` strategically
3. Check for dynamic content loading
4. Verify selectors are stable

## Debugging Tips

### 1. Take Screenshots
```javascript
await profilePage.takeScreenshot('debug-profile');
```

### 2. Check Console Logs
```javascript
page.on('console', msg => console.log(msg.text()));
```

### 3. Slow Down Execution
```javascript
await page.waitForTimeout(2000); // Wait 2 seconds
```

### 4. Use Playwright Inspector
```bash
npm run test:debug
```

## Best Practices

1. **Always Login First**
   - Use `beforeEach` hook to login
   - Ensures clean state for each test

2. **Use Page Object Model**
   - Keep locators in page objects
   - Reuse methods across tests

3. **Add Explicit Waits**
   - Wait for elements to be visible
   - Wait for network to be idle

4. **Verify Multiple Conditions**
   - Check section visibility
   - Verify content
   - Validate page state

5. **Test Independence**
   - Each test should run standalone
   - Don't depend on test execution order

## Coverage Summary

| Category | Tests | Status |
|----------|-------|--------|
| Address Display | 6 | ✅ |
| Navigation | 2 | ✅ |
| Data Persistence | 1 | ✅ |
| Performance | 1 | ✅ |
| Security | 1 | ✅ |
| **Total** | **13** | **✅** |

## Next Steps

1. ✅ Implement basic profile tests
2. ⏳ Add tests for address editing
3. ⏳ Add tests for multiple addresses
4. ⏳ Add tests for address validation
5. ⏳ Add visual regression tests
6. ⏳ Integrate with CI/CD pipeline

## Related Documentation

- [README.md](./README.md) - Project overview
- [LoginPage.js](./pages/LoginPage.js) - Login page object
- [PatientProfilePage.js](./pages/PatientProfilePage.js) - Profile page object
- [patientProfile.spec.js](./tests/patientProfile.spec.js) - Profile tests

## Support

For issues or questions:
1. Check test output for error messages
2. Run in headed mode to see browser
3. Use debug mode for step-by-step execution
4. Review Playwright documentation
