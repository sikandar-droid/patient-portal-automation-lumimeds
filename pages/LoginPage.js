class LoginPage {
  constructor(page) {
    this.page = page;
    // Locators
    this.emailInput = page.getByRole('textbox', { name: 'Enter your email address' });
    this.passwordInput = page.getByRole('textbox', { name: 'Enter your password' });
    this.loginButton = page.getByRole('button', { name: 'Login' });
    // URLs
    this.loginURL = 'https://staging.lumimeds.com/patient/login';
    this.dashboardURL = 'https://staging.lumimeds.com/patient';
  }

  /**
   * Navigate to login page
   */
  async goto() {
    await this.page.goto(this.loginURL);
  }

  /**
   * Fill email input
   * @param {string} email - Email address
   */
  async fillEmail(email) {
    await this.emailInput.fill(email);
  }

  /**
   * Fill password input
   * @param {string} password - Password
   */
  async fillPassword(password) {
    await this.passwordInput.fill(password);
  }

  /**
   * Click login button
   */
  async clickLogin() {
    await this.loginButton.click();
  }

  /**
   * Complete login process with provided credentials (matching original working code EXACTLY)
   * @param {string} email - Email address
   * @param {string} password - Password
   */
  async login(email, password) {
    // Click email field first (as in working code)
    await this.emailInput.click();
    await this.emailInput.fill(email);
    
    // Click password field first (as in working code)
    await this.passwordInput.click();
    await this.passwordInput.fill(password);
    
    // Click login button
    await this.loginButton.click();
  }

  /**
   * Get error message element
   * @returns {Promise} Error message locator
   */
  async getErrorMessage() {
    // You may need to adjust this selector based on how errors are displayed
    return this.page.locator('.error-message, [role="alert"], .alert-danger, .error, .text-red-500, .text-danger');
  }

  /**
   * Check if error message is visible
   * @returns {Promise<boolean>} True if error message is visible
   */
  async hasErrorMessage() {
    const errorMessage = await this.getErrorMessage();
    return await errorMessage.isVisible({ timeout: 5000 }).catch(() => false);
  }

  /**
   * Wait for successful login and navigation to dashboard
   * Enhanced for parallel execution - ensures login actually succeeded
   */
  async waitForDashboard() {
    try {
      // Wait for navigation away from login page with retry logic
      let attempts = 0;
      const maxAttempts = 3;
      
      while (attempts < maxAttempts) {
        try {
          await this.page.waitForURL('**/patient', { timeout: 15000 });
          // Verify we're not on login page
          const currentUrl = this.page.url();
          if (!currentUrl.includes('/login')) {
            break; // Successfully navigated away from login
          }
        } catch (error) {
          attempts++;
          if (attempts >= maxAttempts) {
            try {
              const currentUrl = this.page.url();
              console.log('[waitForDashboard] Current URL:', currentUrl);
              if (currentUrl.includes('/login')) {
                console.log('[waitForDashboard] Still on login page after', maxAttempts, 'attempts!');
                throw new Error('Login failed - still on login page');
              }
            } catch (urlError) {
              // Page might be closed, let it fail naturally
              throw urlError;
            }
          }
          // Small delay before retry (with error handling)
          await this.page.waitForTimeout(2000).catch(() => {});
        }
      }
      
      // Wait for page to be ready
      await this.page.waitForLoadState('domcontentloaded', { timeout: 10000 }).catch(() => {});
      await this.page.waitForTimeout(1000).catch(() => {});
    } catch (error) {
      // If page is closed or other error, let it propagate naturally
      // Don't mask the error - let the test framework handle it
      throw error;
    }
  }

  /**
   * Verify if user is on login page
   * @returns {Promise<boolean>}
   */
  async isOnLoginPage() {
    return this.page.url().includes('/patient/login');
  }

  /**
   * Verify if user is on dashboard
   * @returns {Promise<boolean>}
   */
  async isOnDashboard() {
    return this.page.url().includes('/patient') && !this.page.url().includes('/patient/login');
  }
}

module.exports = LoginPage;
