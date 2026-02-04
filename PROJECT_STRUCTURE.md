# Project Structure Overview

## 📁 Directory Tree

```
Lumimeds-Patient-Portal/
│
├── 📂 pages/                           # Page Object Models
│   ├── LoginPage.js                    # Login page POM (99 lines)
│   └── PatientProfilePage.js           # Profile page POM (145 lines)
│
├── 📂 tests/                           # Test Suites
│   ├── example.spec.js                 # Example tests
│   ├── login.spec.js                   # Login tests (136 lines, 9 tests)
│   └── patientProfile.spec.js          # Profile tests (208 lines, 13 tests)
│
├── 📂 testData/                        # Test Data
│   └── patientData.js                  # Centralized test data (60 lines)
│
├── 📂 node_modules/                    # Dependencies
│
├── 📄 package.json                     # Project config & scripts
├── 📄 package-lock.json                # Dependency lock file
├── 📄 playwright.config.js             # Playwright configuration
│
├── 📖 README.md                        # Main documentation
├── 📖 TESTING_GUIDE.md                 # Testing guide
├── 📖 PROFILE_TESTS_SUMMARY.md         # Implementation summary
└── 📖 PROJECT_STRUCTURE.md             # This file
```

---

## 🏗️ Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                    Test Automation Framework                 │
└─────────────────────────────────────────────────────────────┘
                              │
                              │
        ┌─────────────────────┼─────────────────────┐
        │                     │                     │
        ▼                     ▼                     ▼
┌──────────────┐      ┌──────────────┐     ┌──────────────┐
│  Test Suite  │      │  Test Suite  │     │  Test Data   │
│              │      │              │     │              │
│ login.spec   │      │ profile.spec │     │ patientData  │
│  (9 tests)   │      │  (13 tests)  │     │              │
└──────┬───────┘      └──────┬───────┘     └──────┬───────┘
       │                     │                     │
       │                     │                     │
       └──────────┬──────────┴─────────────────────┘
                  │
                  ▼
         ┌────────────────┐
         │  Page Objects  │
         │                │
         │  - LoginPage   │
         │  - ProfilePage │
         └────────┬───────┘
                  │
                  ▼
         ┌────────────────┐
         │   Playwright   │
         │    Browser     │
         └────────┬───────┘
                  │
                  ▼
         ┌────────────────┐
         │  Application   │
         │   (Staging)    │
         └────────────────┘
```

---

## 🔄 Test Flow Diagram

```
┌─────────────┐
│   START     │
└──────┬──────┘
       │
       ▼
┌─────────────────────┐
│  Initialize Test    │
│  - Setup browser    │
│  - Create page obj  │
└──────┬──────────────┘
       │
       ▼
┌─────────────────────┐
│  Login (beforeEach) │
│  - Navigate to URL  │
│  - Enter credentials│
│  - Click login      │
│  - Wait for success │
└──────┬──────────────┘
       │
       ▼
┌─────────────────────┐
│  Navigate to Profile│
│  - Click profile btn│
│  - Click My Account │
│  - Wait for load    │
└──────┬──────────────┘
       │
       ▼
┌─────────────────────┐
│  Execute Test       │
│  - Verify sections  │
│  - Check address    │
│  - Validate data    │
└──────┬──────────────┘
       │
       ▼
┌─────────────────────┐
│  Assert Results     │
│  - Compare expected │
│  - Log results      │
└──────┬──────────────┘
       │
       ▼
┌─────────────┐
│   END       │
└─────────────┘
```

---

## 📦 Component Relationships

```
┌───────────────────────────────────────────────────────┐
│                   Test Files Layer                     │
│  ┌─────────────────┐      ┌──────────────────┐       │
│  │ login.spec.js   │      │ profile.spec.js  │       │
│  │                 │      │                  │       │
│  │ - 9 test cases  │      │ - 13 test cases  │       │
│  └────────┬────────┘      └────────┬─────────┘       │
└───────────┼──────────────────────────┼────────────────┘
            │                          │
            │ imports                  │ imports
            │                          │
┌───────────┼──────────────────────────┼────────────────┐
│           ▼                          ▼                 │
│  ┌─────────────────┐      ┌──────────────────┐       │
│  │  LoginPage.js   │      │ ProfilePage.js   │       │
│  │                 │      │                  │       │
│  │ - Locators      │◄─────┤ - Locators       │       │
│  │ - Methods       │ uses │ - Methods        │       │
│  └─────────────────┘      └──────────────────┘       │
│                   Page Objects Layer                  │
└───────────────────────────────────────────────────────┘
            │                          │
            │ uses                     │ uses
            │                          │
┌───────────┼──────────────────────────┼────────────────┐
│           ▼                          ▼                 │
│  ┌──────────────────────────────────────────┐        │
│  │         patientData.js                   │        │
│  │                                          │        │
│  │  - VALID_CREDENTIALS                    │        │
│  │  - PATIENT_ADDRESS                      │        │
│  │  - URLS                                 │        │
│  │  - TIMEOUTS                             │        │
│  └──────────────────────────────────────────┘        │
│                   Test Data Layer                     │
└───────────────────────────────────────────────────────┘
```

---

## 🎯 Page Object Model Structure

### LoginPage.js
```
LoginPage
├── Constructor
│   ├── page (Playwright page object)
│   ├── emailInput (locator)
│   ├── passwordInput (locator)
│   ├── loginButton (locator)
│   └── URLs (login, dashboard)
│
└── Methods
    ├── Navigation
    │   └── goto()
    │
    ├── Actions
    │   ├── fillEmail(email)
    │   ├── fillPassword(password)
    │   ├── clickLogin()
    │   └── login(email, password)
    │
    └── Verifications
        ├── getErrorMessage()
        ├── hasErrorMessage()
        ├── waitForDashboard()
        ├── isOnLoginPage()
        └── isOnDashboard()
```

### PatientProfilePage.js
```
PatientProfilePage
├── Constructor
│   ├── page (Playwright page object)
│   ├── profileButton (locator)
│   ├── myAccountLink (locator)
│   ├── personalInfoSection (locator)
│   ├── personalInfoForm (locator)
│   ├── shippingAddressSection (locator)
│   ├── shippingAddressForm (locator)
│   └── URLs (profile, account)
│
└── Methods
    ├── Navigation
    │   ├── navigateToProfile()
    │   └── waitForProfilePageLoad()
    │
    ├── Data Retrieval
    │   ├── getPersonalInfoAddress()
    │   ├── getShippingAddress()
    │   ├── getPersonalInfoLabels()
    │   └── getPersonalInfoValues()
    │
    ├── Verifications
    │   ├── isAddressVisibleInPersonalInfo()
    │   ├── isAddressVisibleInShippingSection()
    │   ├── verifyAddressComponents()
    │   ├── isPersonalInfoSectionVisible()
    │   ├── isShippingAddressSectionVisible()
    │   ├── isProfileButtonVisible()
    │   └── isOnProfilePage()
    │
    └── Utilities
        └── takeScreenshot(name)
```

---

## 📊 Test Coverage Map

```
Application Features
│
├── Authentication
│   └── Login
│       ├── ✅ Valid credentials
│       ├── ✅ Invalid email
│       ├── ✅ Invalid password
│       ├── ✅ Empty fields
│       └── ✅ Invalid format
│
└── Patient Profile
    ├── Navigation
    │   ├── ✅ Dashboard to profile
    │   └── ✅ Profile button visibility
    │
    ├── Address Display
    │   ├── ✅ Full address
    │   ├── ✅ Street address
    │   ├── ✅ City
    │   ├── ✅ State & Zip
    │   └── ✅ All components
    │
    ├── Data Persistence
    │   └── ✅ After reload
    │
    ├── Performance
    │   └── ✅ Load time
    │
    └── Security
        └── ✅ Unauthorized access
```

---

## 🚀 NPM Scripts

```
package.json scripts
│
├── test                    → Run all tests
├── test:login             → Run login tests only
├── test:profile           → Run profile tests only
├── test:headed            → Run with visible browser
├── test:ui                → Interactive UI mode
└── test:debug             → Debug mode
```

---

## 📝 Documentation Files

```
Documentation
│
├── README.md
│   ├── Project overview
│   ├── Installation guide
│   ├── Running tests
│   └── Test coverage
│
├── TESTING_GUIDE.md
│   ├── Test scenarios
│   ├── Execution commands
│   ├── Debugging tips
│   └── Best practices
│
├── PROFILE_TESTS_SUMMARY.md
│   ├── Implementation details
│   ├── Test breakdown
│   ├── Metrics
│   └── Future enhancements
│
└── PROJECT_STRUCTURE.md (this file)
    ├── Directory tree
    ├── Architecture diagrams
    └── Component relationships
```

---

## 🔧 Configuration Files

```
Configuration
│
├── playwright.config.js
│   ├── Browser settings
│   ├── Test directory
│   ├── Timeout configurations
│   └── Reporter settings
│
├── package.json
│   ├── Dependencies
│   ├── Scripts
│   └── Project metadata
│
└── package-lock.json
    └── Locked dependency versions
```

---

## 📈 Statistics

| Category | Count | Lines of Code |
|----------|-------|---------------|
| Page Objects | 2 | 244 |
| Test Files | 2 | 344 |
| Test Data Files | 1 | 60 |
| Documentation | 4 | 1000+ |
| **Total** | **9** | **1648+** |

---

## 🎯 Quick Reference

### File Purposes

| File | Purpose | Key Content |
|------|---------|-------------|
| `LoginPage.js` | Login page interactions | Locators, login methods |
| `PatientProfilePage.js` | Profile page interactions | Address verification methods |
| `login.spec.js` | Login test cases | 9 authentication tests |
| `patientProfile.spec.js` | Profile test cases | 13 address display tests |
| `patientData.js` | Test data | Credentials, addresses, URLs |
| `README.md` | Main documentation | Setup and usage guide |
| `TESTING_GUIDE.md` | Testing guide | Detailed test information |
| `PROFILE_TESTS_SUMMARY.md` | Implementation summary | Complete overview |

---

## 🔍 Finding Your Way

**Need to:**
- ✏️ **Add a new test?** → Edit `tests/patientProfile.spec.js`
- 🔧 **Update locators?** → Edit `pages/PatientProfilePage.js`
- 📊 **Change test data?** → Edit `testData/patientData.js`
- 📖 **Read documentation?** → Check `README.md` or `TESTING_GUIDE.md`
- 🚀 **Run tests?** → Use `npm run test:profile`

---

## ✨ Summary

This project follows a clean, modular architecture using the Page Object Model pattern. All components are well-organized, documented, and easy to maintain. The structure supports scalability and makes it simple to add new tests or modify existing ones.

**Total Files:** 9 core files + documentation  
**Total Tests:** 22 (9 login + 13 profile)  
**Code Quality:** High (no linter errors)  
**Documentation:** Comprehensive (4 detailed guides)
