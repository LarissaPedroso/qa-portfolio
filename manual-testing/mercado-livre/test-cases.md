# Test Cases – Mercado Livre (Login)

## Test Environment

- Platform: Web
- Browser: Google Chrome
- Login page: https://www.mercadolivre.com

---

## Test Suite: Login

---

### CT01 – Login with valid email and password

**Precondition:**  
User is registered

**Steps:**

1. Click on "Enter"
2. Enter registered email or phone
3. Click "Continue"
4. Enter valid password
5. Click "Confirm"

**Expected Result:**  
User should be successfully authenticated and redirected to the home page

**Actual Result:**  
User authenticated successfully and redirected correctly

**Status:** Passed

---

### CT02 – Login with valid email using QR Code

**Precondition:**  
User is registered and has the mobile app installed

**Steps:**

1. Click on "Enter"
2. Enter registered email or phone
3. Click "Continue"
4. Select "QR Code"
5. Scan QR Code using mobile device
6. Confirm login via mobile app

**Expected Result:**  
User should be successfully authenticated and redirected

**Actual Result:**  
User authenticated successfully

**Status:** Passed

---

### CT03 – Login with facial recognition

**Precondition:**  
User is registered

**Steps:**

1. Click on "Enter"
2. Enter registered email or phone
3. Click "Continue"
4. Select facial recognition
5. Allow camera access
6. Complete facial recognition
7. Confirm

**Expected Result:**  
User should be authenticated successfully

**Actual Result:**  
Authentication successful

**Status:** Passed

---

### CT04 – Login via SMS code

**Precondition:**  
User has access to registered phone number

**Steps:**

1. Click "Enter"
2. Enter email or phone
3. Click "Continue"
4. Select SMS option
5. Enter received code
6. Confirm

**Expected Result:**  
User should be authenticated

**Actual Result:**  
Authentication successful

**Status:** Passed

---

### CT05 – Login via WhatsApp code

**Precondition:**  
User has access to WhatsApp

**Steps:**

1. Click "Enter"
2. Enter email or phone
3. Click "Continue"
4. Select WhatsApp option
5. Retrieve code
6. Enter code
7. Confirm

**Expected Result:**  
User should be authenticated

**Actual Result:**  
Authentication successful

**Status:** Passed

---

### CT06 – Login via email code

**Precondition:**  
User has access to registered email

**Steps:**

1. Click "Enter"
2. Enter email
3. Click "Continue"
4. Select email verification
5. Enter received code
6. Confirm

**Expected Result:**  
User should be authenticated

**Actual Result:**  
Authentication successful

**Status:** Passed

---

### CT07 – Login with invalid password

**Precondition:**  
User is registered

**Steps:**

1. Click "Enter"
2. Enter email
3. Click "Continue"
4. Enter invalid password
5. Click "Confirm"

**Expected Result:**  
System should display error message and block login

**Actual Result:**  
Error message displayed and login blocked

**Status:** Passed

---

### CT08 – QR Code login with different account

**Precondition:**  
Mobile device logged in with different account

**Steps:**

1. Click "Enter"
2. Enter email
3. Click "Continue"
4. Select QR Code
5. Scan with another account
6. Confirm

**Expected Result:**  
System should block authentication

**Actual Result:**  
Error message displayed and login blocked

**Status:** Passed

---

### CT09 – QR Code login without authenticated user (BUG)

**Precondition:**  
User not logged into mobile app

**Steps:**

1. Click "Enter"
2. Enter email
3. Click "Continue"
4. Select QR Code
5. Scan QR Code

**Expected Result:**  
System should display message requiring authentication

**Actual Result:**  
No clear feedback; inconsistent behavior

**Status:** Failed
