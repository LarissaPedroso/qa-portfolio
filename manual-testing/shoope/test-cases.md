# Test Cases – Shopee (Cart)

## Test Environment

- Platform: Web
- Browser: Google Chrome
- Page: https://shopee.com.br/

---

## Test Suite: Cart

---

### CTS01 – Add item to cart successfully

**Precondition:**  
User is logged in and product is available in stock

**Steps:**

1. Access a product page
2. Verify product availability
3. Keep quantity as 1
4. Click "Add to cart"
5. Open cart
6. Verify product and quantity

**Expected Result:**  
Product should be added successfully with quantity equal to 1

**Actual Result:**  
Product added successfully with correct quantity

**Status:** Passed

---

### CTS02 – Validate non-numeric input in quantity field

**Precondition:**  
User is logged in and product is available

**Steps:**

1. Access product page
2. Locate quantity field
3. Enter letters (e.g., "A")
4. Enter symbols (e.g., "@", "#")

**Expected Result:**  
System should not allow non-numeric input

**Actual Result:**  
System blocks invalid characters

**Status:** Passed

---

### CTS03 – Validate stock limit when adding items

**Precondition:**  
Product with limited stock

**Steps:**

1. Access product page
2. Check available stock
3. Increase quantity up to limit
4. Try to exceed limit
5. Click "Add to cart"

**Expected Result:**  
System should prevent adding quantity above stock and display an error message

**Actual Result:**  
System displays correct error message and blocks action

**Status:** Passed

---

### CTS04 – Validate stock limit when updating cart

**Precondition:**  
Product already added to cart

**Steps:**

1. Open cart
2. Locate product
3. Try to increase quantity beyond stock

**Expected Result:**  
System should prevent exceeding stock and display a message

**Actual Result:**  
System enforces limit and shows message

**Status:** Passed

---

### CTS05 – Validate minimum quantity

**Precondition:**  
User is logged in

**Steps:**

1. Access product page
2. Enter "0" in quantity field
3. Try decreasing quantity using controls
4. Click "Add to cart"

**Expected Result:**  
System should enforce minimum quantity of 1

**Actual Result:**  
System prevents invalid value and maintains minimum quantity

**Status:** Passed

---

### CTS06 – Add quantity above stock with multiple variations (BUG)

**Precondition:**  
Product with multiple variations and limited stock

**Steps:**

1. Access product with variations (e.g., colors)
2. Check available stock
3. Select a variation
4. Enter quantity above stock
5. Click "Add to cart"
6. Repeat for other variations
7. Open cart

**Expected Result:**  
System should limit quantity based on available stock

**Actual Result:**  
System allows adding quantities above stock without validation

**Status:** Failed

---

### CTS07 – Remove item from cart

**Precondition:**  
User has at least one item in the cart

**Steps:**

1. Open cart
2. Click "Remove" on item

**Expected Result:**  
Item should be removed successfully

**Actual Result:**  
Item removed successfully

**Status:** Passed

---

### CTS08 – Remove item by setting quantity to zero

**Precondition:**  
Item exists in cart

**Steps:**

1. Reduce quantity to zero

**Expected Result:**  
System should display confirmation message before removal

**Actual Result:**  
Confirmation message displayed

**Status:** Passed

---

### CTS09 – Validate total price calculation

**Precondition:**  
Multiple items in cart

**Steps:**

1. Add multiple products
2. Open cart
3. Select all items
4. Check total price

**Expected Result:**  
Total price should match the sum of selected items

**Actual Result:**  
Total calculated correctly

**Status:** Passed

---

### CTS10 – Validate total after removing item

**Precondition:**  
Multiple items in cart

**Steps:**

1. Remove one item
2. Verify total price

**Expected Result:**  
Total should update correctly

**Actual Result:**  
Total updated correctly

**Status:** Passed

---

### CTS11 – "Select All" not updated after adding new item (BUG)

**Precondition:**  
Multiple items in cart

**Steps:**

1. Select all items
2. Add a new product to cart
3. Return to cart
4. Check selection state

**Expected Result:**  
System should update selection state correctly

**Actual Result:**  
"Select All" remains active, but new item is not selected

**Status:** Failed
