class PatientProfilePage {
  constructor(page) {
    this.page = page;
    
    // Header/Navigation Locators - using EXACT working pattern from user's code
    this.profileButton = page.getByRole('button', { name: 'SN' });
    this.myAccountLink = page.getByRole('link', { name: 'My Account' });
    
    // Personal Information Section - using exact pattern from working code
    this.personalInfoSection = page.getByLabel('Personal Information');
    this.personalInfoForm = page.getByLabel('Personal Information').locator('form');
    
    // Shipping Address Field - using exact XPath
    this.shippingAddressField = page.locator('xpath=/html/body/div[2]/div/div[2]/div[2]/div/div[1]/form/div[2]/div[5]/div/span');
    
    // Legacy locators (keeping for compatibility)
    this.shippingAddressSection = page.getByLabel('Shipping Address');
    this.shippingAddressForm = page.getByLabel('Shipping Address').locator('form');
    
    // URLs
    this.profileURL = 'https://staging.lumimeds.com/patient/profile';
    this.accountURL = 'https://staging.lumimeds.com/patient/account';
  }

  /**
   * Navigate to profile page from dashboard by clicking profile button and My Account
   * Using exact pattern from working user code with added waits for reliability
   * Enhanced for parallel execution stability
   */
  async navigateToProfile() {
    // Ensure profile button is ready before clicking (critical for parallel tests)
    await this.profileButton.waitFor({ state: 'attached', timeout: 15000 });
    await this.profileButton.waitFor({ state: 'visible', timeout: 10000 });
    
    // Click profile button
    await this.profileButton.click();
    
    // Wait for the dropdown menu to appear (My Account link should be visible)
    await this.myAccountLink.waitFor({ state: 'visible', timeout: 10000 });
    
    // Click My Account link
    await this.myAccountLink.click();
    
    // Wait for navigation to complete
    await this.page.waitForURL('**/patient/account**', { timeout: 15000 }).catch(() => {});
    await this.page.waitForLoadState('domcontentloaded', { timeout: 10000 }).catch(() => {});
  }

  /**
   * Get the full shipping address text from the shipping address field
   * @returns {Promise<string>} The shipping address text
   */
  async getPersonalInfoAddress() {
    return await this.shippingAddressField.textContent();
  }
  
  /**
   * Get shipping address from the specific field
   * @returns {Promise<string>} The shipping address text
   */
  async getShippingAddressText() {
    return await this.shippingAddressField.textContent();
  }

  /**
   * Get the shipping address from Shipping Address section
   * @returns {Promise<string>} The shipping address text
   */
  async getShippingAddress() {
    return await this.shippingAddressForm.textContent();
  }

  /**
   * Verify if shipping address is visible in Personal Information section
   * @param {string} expectedAddress - The expected address text
   * @returns {Promise<boolean>}
   */
  async isAddressVisibleInPersonalInfo(expectedAddress) {
    try {
      const text = await this.personalInfoForm.textContent();
      return text.includes(expectedAddress);
    } catch (error) {
      return false;
    }
  }

  /**
   * Verify if shipping address is visible in Shipping Address section
   * @param {string} expectedAddress - The expected address text
   * @returns {Promise<boolean>}
   */
  async isAddressVisibleInShippingSection(expectedAddress) {
    try {
      const text = await this.shippingAddressForm.textContent();
      return text.includes(expectedAddress);
    } catch (error) {
      return false;
    }
  }

  /**
   * Check if Personal Information section is visible
   * @returns {Promise<boolean>}
   */
  async isPersonalInfoSectionVisible() {
    return await this.personalInfoSection.isVisible({ timeout: 5000 }).catch(() => false);
  }

  /**
   * Check if Shipping Address section is visible
   * @returns {Promise<boolean>}
   */
  async isShippingAddressSectionVisible() {
    return await this.shippingAddressSection.isVisible({ timeout: 5000 }).catch(() => false);
  }

  /**
   * Check if profile button is visible (user is logged in)
   * @returns {Promise<boolean>}
   */
  async isProfileButtonVisible() {
    return await this.profileButton.isVisible({ timeout: 5000 }).catch(() => false);
  }

  /**
   * Verify user is on profile/account page
   * @returns {Promise<boolean>}
   */
  async isOnProfilePage() {
    const url = this.page.url();
    return url.includes('/patient/profile') || url.includes('/patient/account');
  }

  /**
   * Get all form field labels in Personal Information section
   * @returns {Promise<Array>} Array of form labels
   */
  async getPersonalInfoLabels() {
    return await this.personalInfoForm.locator('label').allTextContents();
  }

  /**
   * Get all form field values in Personal Information section
   * @returns {Promise<Array>} Array of form values
   */
  async getPersonalInfoValues() {
    return await this.personalInfoForm.locator('input, textarea, select').allTextContents();
  }

  /**
   * Wait for profile page to load
   */
  async waitForProfilePageLoad() {
    await this.page.waitForLoadState('domcontentloaded').catch(() => {});
  }

  /**
   * Check if address text exists (generic check, not specific address)
   * @returns {Promise<boolean>}
   */
  async hasAddressText() {
    try {
      const text = await this.shippingAddressField.textContent();
      // Generic check: just verify some text exists and has reasonable length
      return text && text.trim().length > 10;
    } catch (error) {
      return false;
    }
  }
  
  /**
   * Verify address components are present
   * @param {Object} addressComponents - Object with street, city, state, zip
   * @returns {Promise<boolean>}
   */
  async verifyAddressComponents(addressComponents) {
    try {
      const text = await this.shippingAddressField.textContent();
      const { street, city, state, zip } = addressComponents;
      
      const hasStreet = text.includes(street);
      const hasCity = text.includes(city);
      const hasState = text.includes(state);
      const hasZip = text.includes(zip);
      
      return hasStreet && hasCity && hasState && hasZip;
    } catch (error) {
      return false;
    }
  }

  /**
   * Take screenshot of profile page
   * @param {string} screenshotName - Name for the screenshot file
   */
  async takeScreenshot(screenshotName = 'profile-page') {
    await this.page.screenshot({ 
      path: `screenshots/${screenshotName}.png`,
      fullPage: true 
    });
  }
}

module.exports = PatientProfilePage;
