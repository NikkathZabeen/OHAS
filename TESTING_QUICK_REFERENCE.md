# Quick Testing Reference

## 🧪 Three Ways to Test the OHAS System

### 1️⃣ **Interactive Test Dashboard (Easiest)**
```
http://localhost:8080/test-dashboard.html
```
- ✅ Click buttons to run tests
- ✅ See real-time results
- ✅ No command line needed
- ✅ Visual test statistics

**Features:**
- 📊 Dashboard tab - View test stats
- 🎯 UI Tests tab - Test UI interactions
- 🔌 API Tests tab - Test endpoints directly

---

### 2️⃣ **Automated Jest Tests**
```powershell
npm test
```

**All tests in one command:**
```powershell
npm test -- --verbose
```

**Watch mode (auto-rerun on file changes):**
```powershell
npm test -- --watch
```

**Check code coverage:**
```powershell
npm test -- --coverage
```

---

### 3️⃣ **Manual UI Testing**
1. Start server: `npm start`
2. Open: `http://localhost:8080`
3. Perform manual test cases:
   - Search doctors by specialization
   - Select a doctor
   - Book appointment
   - Verify confirmation

---

## 📋 Test Scenarios at a Glance

| Test | Command/Button | Expected Result |
|------|---|---|
| Load all doctors | Dashboard → Run All Tests | 3 doctors appear |
| Filter by specialty | Select "Cardiology" → Search | 2 cardiology doctors |
| Select doctor | Click "Select Doctor" button | Booking form appears |
| Valid booking | Fill form + Click "Confirm" | Confirmation page shows |
| Missing patient ID | Leave field empty + Click "Confirm" | Error message appears |
| Invalid doctor | Use invalid doctorId in API | 404 error returned |
| Booked slot | Book same slot twice | 409 conflict error |

---

## 🚀 Full Testing Workflow

```powershell
# Step 1: Ensure server is running
npm start

# Step 2 (New Terminal): Run automated tests
npm test

# Step 3: Open Test Dashboard
# Browser: http://localhost:8080/test-dashboard.html

# Step 4: Click "Run All Tests" button in dashboard

# Step 5: Test each tab:
# - Dashboard: View statistics
# - UI Tests: Run interactive tests
# - API Tests: Test endpoints

# Step 6: Manual testing
# - Go to http://localhost:8080
# - Perform booking workflow manually
```

---

## 🎯 Key Test Cases

### Test Case 1: Get All Doctors (API)
```powershell
# In Test Dashboard → API Tests → "GET /api/getDoctors"
# Click "Test Endpoint"
```
✅ Expected: 3 doctors returned

### Test Case 2: Filter by Specialization (API)
```powershell
# In Test Dashboard → API Tests → Select "Cardiology" → Click "Test Endpoint"
```
✅ Expected: 2 doctors (Asha + Meera)

### Test Case 3: Book Appointment (UI)
```
1. Go to http://localhost:8080
2. Click "Select Doctor" 
3. Enter Patient ID: p101
4. Select a slot
5. Click "Confirm Booking"
```
✅ Expected: Confirmation page with Appointment ID

### Test Case 4: Validation Error (UI)
```
1. Click "Select Doctor"
2. Don't enter Patient ID
3. Click "Confirm Booking"
```
✅ Expected: Error message "Please enter Patient ID"

---

## 📊 What's Being Tested

### Functionality Tests ✓
- All doctors load correctly
- Filter by specialization works
- Booking creates appointment
- Confirmation shows correct details

### Validation Tests ✓
- Missing required fields rejected
- Invalid doctor ID returns error
- Invalid datetime format rejected
- Duplicate bookings rejected

### Performance Tests ✓
- Page loads < 2 seconds
- API responds < 500ms
- No memory leaks

### UI/UX Tests ✓
- Buttons are clickable
- Forms validate input
- Error messages display
- Navigation works smoothly

---

## 🔧 Troubleshooting

### Tests Not Running
```powershell
# Solution 1: Install dependencies
npm install

# Solution 2: Clear Jest cache
npm test -- --clearCache

# Solution 3: Check Node version
node --version  # Should be v12+
```

### API Returns 404
```powershell
# Solution: Ensure server is running
npm start
```

### Test Dashboard Not Loading
```
Check browser console (F12) for errors
Verify http://localhost:8080/test-dashboard.html is accessible
```

### Booking Fails with Slot Error
```
Slot might already be booked
Try a different slot from available options
Or refresh page to reload doctor data
```

---

## 📈 Coverage Report

To see which lines are tested:

```powershell
npm test -- --coverage
```

This generates a coverage report showing:
- Statement coverage
- Branch coverage
- Function coverage
- Line coverage

---

## 💡 Pro Tips

1. **Run tests in separate terminals:**
   - Terminal 1: `npm start`
   - Terminal 2: `npm test`

2. **Keep test dashboard open** while developing

3. **Check Network tab in DevTools** (F12) to see API calls

4. **Use test-specific data:**
   - Patient IDs: p101, p102, p103, etc.
   - Doctor IDs: d1, d2, d3

5. **Reset between tests:**
   - Refresh page to reload fresh doctor data
   - Use "Book Another Appointment" button

---

## 📞 Support

Issues? Check:
1. Browser Console (F12 → Console tab)
2. Server logs in terminal
3. Network tab (F12 → Network) for API calls
4. TESTING_GUIDE.md for detailed documentation

---

**Happy Testing! 🎉**

