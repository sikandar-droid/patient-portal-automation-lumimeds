/**
 * Test Data for Patient Portal Tests
 * Centralized location for all test data used across test suites
 */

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

const PATIENT_ADDRESS = {
  full: '221 Baker RoadCandylandHouston, TX 77094',
  street: '221 Baker Road',
  neighborhood: 'Candyland',
  city: 'Houston',
  state: 'TX',
  zip: '77094',
  formatted: {
    line1: '221 Baker Road',
    line2: 'Candyland',
    cityStateZip: 'Houston, TX 77094'
  }
};

const URLS = {
  staging: {
    base: 'https://staging.lumimeds.com',
    login: 'https://staging.lumimeds.com/patient/login',
    dashboard: 'https://staging.lumimeds.com/patient',
    profile: 'https://staging.lumimeds.com/patient/profile',
    account: 'https://staging.lumimeds.com/patient/account'
  },
  production: {
    base: 'https://lumimeds.com',
    login: 'https://lumimeds.com/patient/login',
    dashboard: 'https://lumimeds.com/patient',
    profile: 'https://lumimeds.com/patient/profile',
    account: 'https://lumimeds.com/patient/account'
  }
};

const TIMEOUTS = {
  short: 1000,      // 1 second
  medium: 5000,     // 5 seconds
  long: 10000,      // 10 seconds
  pageLoad: 30000   // 30 seconds
};

module.exports = {
  VALID_CREDENTIALS,
  INVALID_CREDENTIALS,
  PATIENT_ADDRESS,
  URLS,
  TIMEOUTS
};
