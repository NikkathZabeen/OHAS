# OHAS - Testing Guide

## Overview
This document explains how to test the Doctor Search & Booking system both through the UI and via automated tests.

---

## 1. **Manual Testing via UI**

### Setup
1. Start the server:
```bash
npm start
```

2. Open browser at `http://localhost:8080`

---

### Test Case 1: Search All Doctors
**Steps:**
1. Page loads with "All Specializations" selected
2. Click "Search" button
3. **Expected Result:** All 3 doctors should display (Dr. Asha Menon, Dr. Karthik Rao, Dr. Meera Shah)

---

### Test Case 2: Search by Specialization (Cardiology)
**Steps:**
1. Select "Cardiology" from dropdown
2. Click "Search" button
3. **Expected Result:** Only 2 doctors should display (Dr. Asha Menon, Dr. Meera Shah)

---

### Test Case 3: Search by Specialization (Dermatology)
**Steps:**
1. Select "Dermatology" from dropdown
2. Click "Search" button
3. **Expected Result:** Only 1 doctor should display (Dr. Karthik Rao)

---

### Test Case 4: Select Doctor and View Booking Form
**Steps:**
1. Click "Select Doctor" button on any doctor card
2. **Expected Result:**
   - Doctors list hides
   - Booking form appears
   - Doctor name pre-filled in doctor dropdown
   - All available slots appear in slot dropdown
   - Patient ID field is focused

---

### Test Case 5: Successful Booking
**Steps:**
1. Select a doctor
2. Enter Patient ID: `p101`
3. Select an available slot from dropdown
4. Click "Confirm Booking"
5. **Expected Result:**
   - Confirmation page displays
   - Shows Appointment ID, Doctor Name, Patient ID, Slot, Status (CONFIRMED)

---

### Test Case 6: Booking Validation - Missing Patient ID
**Steps:**
1. Select a doctor
2. Leave Patient ID empty
3. Select a slot
4. Click "Confirm Booking"
5. **Expected Result:** Error message: "Please enter Patient ID"

---

### Test Case 7: Booking Validation - Missing Slot
**Steps:**
1. Select a doctor
2. Enter Patient ID: `p101`
3. Don't select any slot
4. Click "Confirm Booking"
5. **Expected Result:** Error message: "Please select a time slot"

---

### Test Case 8: Book Another Appointment
**Steps:**
1. Complete a booking (Test Case 5)
2. Click "Book Another Appointment" button
3. **Expected Result:**
   - Returns to doctor search page
   - All fields are cleared
   - Doctor list reloads

---

### Test Case 9: Cancel Booking
**Steps:**
1. Select a doctor
2. Fill booking form partially
3. Click "Cancel" button
4. **Expected Result:**
   - Returns to doctor search page
   - All form data is cleared

---

## 2. **Automated Testing via Jest**

### Run All Tests
```bash
npm test
```

### Run Tests in Watch Mode
```bash
npm test -- --watch
```

### Run Specific Test File
```bash
npm test -- api.test.js
```

### Test Coverage
```bash
npm test -- --coverage
```

---

## 3. **Test Scenarios in Jest**

### Currently Implemented Tests:
1. ✅ GET /api/getDoctors - returns all doctors
2. ✅ GET /api/getDoctors?specialization=cardiology - filters by specialization
3. ✅ POST /api/bookAppointment - successful booking
4. ✅ POST /api/bookAppointment - fails with missing fields
5. ✅ POST /api/bookAppointment - rejects invalid ISO datetime
6. ✅ POST /api/bookAppointment - rejects non-existent doctor
7. ✅ POST /api/bookAppointment - rejects already-booked slot

### Run Tests
```bash
npm test -- --verbose
```

---

## 4. **API Testing with cURL**

### Get All Doctors
```powershell
curl.exe -X GET http://localhost:8080/api/getDoctors
```

### Get Doctors by Specialization
```powershell
curl.exe -X GET "http://localhost:8080/api/getDoctors?specialization=cardiology"
```

### Book Appointment
```powershell
curl.exe -X POST http://localhost:8080/api/bookAppointment `
  -H "Content-Type: application/json" `
  -d '{"patientId": "p101", "doctorId": "d1", "slot": "2025-11-12T10:00:00.000Z"}'
```

---

## 5. **Testing Checklist**

### UI Testing
- [ ] All doctors display on page load
- [ ] Search filters work by specialization
- [ ] Doctor cards show correct information
- [ ] Select doctor button transitions to booking form
- [ ] Booking form validates required fields
- [ ] Confirmation shows correct details
- [ ] Can book multiple appointments
- [ ] Cancel button resets form
- [ ] Error messages display correctly
- [ ] Responsive design works on mobile

### API Testing
- [ ] GET /api/getDoctors returns all doctors
- [ ] GET /api/getDoctors?specialization=X returns filtered doctors
- [ ] POST /api/bookAppointment creates booking
- [ ] Invalid doctorId is rejected
- [ ] Missing fields are rejected
- [ ] Invalid slot datetime is rejected
- [ ] Already-booked slots are rejected
- [ ] Booked slots are removed from availability

### Performance Testing
- [ ] Page loads in < 2 seconds
- [ ] Search results appear immediately
- [ ] Booking confirmation appears within 1 second
- [ ] No memory leaks on repeated bookings

---

## 6. **Edge Cases to Test**

### Doctor Selection Edge Cases
- [ ] Doctor with only 1 available slot
- [ ] Doctor with multiple specializations
- [ ] Doctor name with special characters

### Booking Edge Cases
- [ ] Book same slot twice (should fail)
- [ ] Book slot in the past
- [ ] Invalid ISO date format
- [ ] Concurrent bookings (race condition)
- [ ] Very long patient ID

### UI Edge Cases
- [ ] Rapid clicking on Select Doctor button
- [ ] Browser back button after booking
- [ ] Page refresh during booking
- [ ] Network timeout handling

---

## 7. **Test Execution Steps**

### Complete Testing Workflow

```bash
# Step 1: Install dependencies
npm install

# Step 2: Run unit tests
npm test

# Step 3: Start server
npm start

# Step 4: Manual UI Testing
# Open http://localhost:8080 and perform manual test cases 1-9

# Step 5: API Testing
# Run cURL commands to test API endpoints

# Step 6: Review coverage
npm test -- --coverage
```

---

## 8. **Expected Test Results**

### Jest Output (All Passing)
```
 PASS  tests/api.test.js
  DSB API: /api/getDoctors & /api/bookAppointment
    ✓ GET /api/getDoctors returns all doctors (22 ms)
    ✓ GET /api/getDoctors filters by specialization (8 ms)
    ✓ POST /api/bookAppointment successfully books an available slot (14 ms)
    ✓ POST /api/bookAppointment fails when missing fields (3 ms)
    ✓ POST /api/bookAppointment rejects invalid ISO datetime (3 ms)
    ✓ POST /api/bookAppointment rejects non-existent doctor (4 ms)
    ✓ POST /api/bookAppointment rejects already-booked slot (7 ms)

Test Suites: 1 passed, 1 total
Tests:       7 passed, 7 total
```

---

## 9. **Debugging Tips**

### View Browser Console
1. Open DevTools: `F12`
2. Check Console tab for JavaScript errors
3. Check Network tab for API call failures

### View API Responses
1. Open DevTools Network tab
2. Click "Select Doctor" and observe API calls
3. Check request/response in Network inspector

### Enable Verbose Logging
Edit `public/app.js` and add `console.log()` calls:
```javascript
console.log('Selected doctor:', selectedDoctor);
console.log('Selected slot:', selectedSlot);
```

### Test API Directly
Use Postman or VS Code REST Client extension to test endpoints directly

---

## 10. **Continuous Integration (CI)**

To set up automated testing on every push:

1. Create `.github/workflows/test.yml`
2. Configure GitHub Actions to run `npm test`
3. Tests run automatically on push to main branch

---

## Summary

| Test Type | Tool | Command |
|-----------|------|---------|
| Unit Tests | Jest | `npm test` |
| Manual UI | Browser | `http://localhost:8080` |
| API Tests | cURL | `curl.exe http://localhost:8080/api/...` |
| Coverage | Jest | `npm test -- --coverage` |
| Watch Mode | Jest | `npm test -- --watch` |

---

## Support

For issues or questions:
1. Check browser console (F12)
2. Check terminal for server errors
3. Review test output with `npm test -- --verbose`
4. Check API responses in Network tab (DevTools)

