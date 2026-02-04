// @ts-check
const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');

// Test data
const VALID_CREDENTIALS = {
  email: 'sikandar.naeem@devslooptech.com',
  password: 'Test@123'
};

const INVALID_CREDENTIALS = {
  wrongEmail: 'invalid.email@test.com',
  wrongPassword: 'WrongPassword123',
  invalidFormatEmail: 'notanemail',
  emptyEmail: '',
  emptyPassword: ''
};

test.describe('Login Functionality Tests', () => {
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('should successfully login with valid credentials', async ({ page }) => {
    // Perform login with valid credentials
    await loginPage.login(VALID_CREDENTIALS.email, VALID_CREDENTIALS.password);
    
    // Wait for navigation to dashboard
    await loginPage.waitForDashboard();
    
    // Verify user is redirected to dashboard
    expect(await loginPage.isOnDashboard()).toBeTruthy();
    expect(page.url()).toBe('https://staging.lumimeds.com/patient');
  });

  test('should fail login with invalid email and valid password', async ({ page }) => {
    // Attempt login with wrong email
    await loginPage.login(INVALID_CREDENTIALS.wrongEmail, VALID_CREDENTIALS.password);
    
    // Wait a moment for error message to appear
    await page.waitForTimeout(2000);
    
    // Verify error message is displayed or still on login page
    const hasError = await loginPage.hasErrorMessage();
    const stillOnLoginPage = await loginPage.isOnLoginPage();
    
    expect(hasError || stillOnLoginPage).toBeTruthy();
  });

  test('should fail login with valid email and invalid password', async ({ page }) => {
    // Attempt login with wrong password
    await loginPage.login(VALID_CREDENTIALS.email, INVALID_CREDENTIALS.wrongPassword);
    
    // Wait a moment for error message to appear
    await page.waitForTimeout(2000);
    
    // Verify error message is displayed or still on login page
    const hasError = await loginPage.hasErrorMessage();
    const stillOnLoginPage = await loginPage.isOnLoginPage();
    
    expect(hasError || stillOnLoginPage).toBeTruthy();
  });

  test('should fail login with both invalid email and password', async ({ page }) => {
    // Attempt login with both wrong credentials
    await loginPage.login(INVALID_CREDENTIALS.wrongEmail, INVALID_CREDENTIALS.wrongPassword);
    
    // Wait a moment for error message to appear
    await page.waitForTimeout(2000);
    
    // Verify error message is displayed or still on login page
    const hasError = await loginPage.hasErrorMessage();
    const stillOnLoginPage = await loginPage.isOnLoginPage();
    
    expect(hasError || stillOnLoginPage).toBeTruthy();
  });

  test('should fail login with empty email field', async ({ page }) => {
    // Attempt login with empty email
    await loginPage.login(INVALID_CREDENTIALS.emptyEmail, VALID_CREDENTIALS.password);
    
    // Wait a moment for error message to appear
    await page.waitForTimeout(1000);
    
    // Verify still on login page
    expect(await loginPage.isOnLoginPage()).toBeTruthy();
  });

  test('should fail login with empty password field', async ({ page }) => {
    // Attempt login with empty password
    await loginPage.login(VALID_CREDENTIALS.email, INVALID_CREDENTIALS.emptyPassword);
    
    // Wait a moment for error message to appear
    await page.waitForTimeout(1000);
    
    // Verify still on login page
    expect(await loginPage.isOnLoginPage()).toBeTruthy();
  });

  test('should fail login with both empty fields', async ({ page }) => {
    // Attempt login with both fields empty
    await loginPage.login(INVALID_CREDENTIALS.emptyEmail, INVALID_CREDENTIALS.emptyPassword);
    
    // Wait a moment for error message to appear
    await page.waitForTimeout(1000);
    
    // Verify still on login page
    expect(await loginPage.isOnLoginPage()).toBeTruthy();
  });

  test('should fail login with invalid email format', async ({ page }) => {
    // Attempt login with invalid email format
    await loginPage.login(INVALID_CREDENTIALS.invalidFormatEmail, VALID_CREDENTIALS.password);
    
    // Wait a moment for validation message
    await page.waitForTimeout(1000);
    
    // Verify validation error or still on login page
    const hasError = await loginPage.hasErrorMessage();
    const stillOnLoginPage = await loginPage.isOnLoginPage();
    
    expect(hasError || stillOnLoginPage).toBeTruthy();
  });

  test('should verify all login page elements are present', async ({ page }) => {
    // Verify all essential elements are present
    await expect(loginPage.emailInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();
    await expect(loginPage.loginButton).toBeEnabled();
  });
});
