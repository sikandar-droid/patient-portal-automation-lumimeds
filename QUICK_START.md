# 🚀 Quick Start Guide

## ⚡ Get Started in 3 Steps

### 1️⃣ Install Dependencies
```bash
npm install
```

### 2️⃣ Run Profile Tests
```bash
npm run test:profile
```

### 3️⃣ View Results
Tests will run and show results in terminal! ✅

---

## 📋 Available Commands

### Run Tests
```bash
# All tests
npm test

# Login tests only
npm run test:login

# Profile tests only
npm run test:profile

# See browser while testing
npm run test:headed

# Interactive mode
npm run test:ui

# Debug mode
npm run test:debug
```

---

## 📚 What's Included

### ✅ Login Tests (9 tests)
- Valid login
- Invalid credentials
- Empty fields
- Email format validation

### ✅ Profile Tests (13 tests)
- Address display verification
- Navigation testing
- Data persistence
- Security checks

---

## 🎯 Test Focus

### Main User Story
**"As a user, I should be able to see the shipping address under 'Shipping Address' section"**

### Expected Address
```
221 Baker Road
Candyland
Houston, TX 77094
```

---

## 📖 Documentation

| Document | Purpose |
|----------|---------|
| `README.md` | Main documentation |
| `TESTING_GUIDE.md` | Detailed testing guide |
| `PROFILE_TESTS_SUMMARY.md` | Implementation details |
| `PROJECT_STRUCTURE.md` | Architecture overview |
| `QUICK_START.md` | This guide |

---

## 🔧 Project Structure

```
Lumimeds-Patient-Portal/
├── pages/                    # Page Objects
│   ├── LoginPage.js
│   └── PatientProfilePage.js
├── tests/                    # Test Suites
│   ├── login.spec.js
│   └── patientProfile.spec.js
└── testData/                 # Test Data
    └── patientData.js
```

---

## 💡 Quick Tips

### Run Specific Test
```bash
npx playwright test -g "shipping address"
```

### Generate HTML Report
```bash
npx playwright test --reporter=html
```

### Run in Specific Browser
```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

### Parallel Execution
```bash
npx playwright test --workers=4
```

---

## 🐛 Troubleshooting

### Tests Failing?
1. ✅ Check internet connection
2. ✅ Verify staging site is up
3. ✅ Run in headed mode: `npm run test:headed`
4. ✅ Check credentials are valid

### Need Help?
1. 📖 Read `TESTING_GUIDE.md`
2. 🔍 Check test output for errors
3. 🐛 Use debug mode: `npm run test:debug`

---

## 📊 Expected Results

### Successful Run
```
✓ 13 tests passed (13 total)
✓ All assertions passed
✓ No failures
```

### Test Duration
- **Login tests:** ~30-45 seconds
- **Profile tests:** ~60-90 seconds
- **Total:** ~2 minutes

---

## 🎓 Key Features

- ✅ **Page Object Model** - Clean architecture
- ✅ **Comprehensive Coverage** - 22 total tests
- ✅ **Well Documented** - 5 documentation files
- ✅ **Easy to Maintain** - Modular structure
- ✅ **Ready for CI/CD** - Automation ready

---

## 🚦 Test Status

| Feature | Tests | Status |
|---------|-------|--------|
| Login | 9 | ✅ Ready |
| Profile | 13 | ✅ Ready |
| **Total** | **22** | **✅ Ready** |

---

## 📞 Next Steps

1. ✅ Run tests: `npm run test:profile`
2. ✅ Review results
3. ✅ Check documentation for details
4. ✅ Add to CI/CD pipeline (optional)

---

## 🎉 You're All Set!

Everything is configured and ready to go. Just run:

```bash
npm run test:profile
```

Happy Testing! 🧪✨
