# Bug Reports – Shopee (Cart)

---

## BUG-01 – System allows adding quantity above available stock for products with variations

**Related Test Case:** CTS06

---

## Summary

The system does not correctly validate stock when products have multiple variations, allowing users to add quantities exceeding the available stock.

---

## Environment

- Platform: Web (Google Chrome)

---

## Steps to Reproduce

1. Access a product with multiple variations (e.g., colors)
2. Identify a product where stock is not variation-specific
3. Select a variation
4. Enter a quantity greater than available stock
5. Click "Add to cart"
6. Repeat the process for other variations
7. Open the cart

---

## Actual Result

- The system allows adding quantities above available stock
- Behavior occurs when stock is shared across variations
- Example:
  - Product: T-shirt
  - Variations: 5 colors
  - Available stock: 2 units
  - Added: 3 units per variation

---

## Expected Result

- System should prevent adding quantities above available stock
- Stock validation should consider all variations
- System should display an error message when the limit is exceeded

---

## Severity / Priority

- Severity: High
- Priority: High

---

## Additional Information

- This issue may lead to overselling and inventory inconsistencies

---

## References

- Page: https://shopee.com.br/

---

---

## BUG-02 – "Select All" remains active after adding a new item

**Related Test Case:** CTS11

---

## Summary

When the "Select All" option is enabled and a new item is added to the cart, the system keeps the option active even though the new item is not selected, causing inconsistency in the UI state.

---

## Environment

- Platform: Web (Google Chrome)

---

## Steps to Reproduce

1. Open the cart
2. Click "Select All"
3. Observe the number of selected items
4. Add a new item to the cart
5. Return to the cart
6. Check selection state

---

## Actual Result

- "Select All" remains active
- Newly added item is not selected
- Selected items count is incorrect

---

## Expected Result

- "Select All" should be automatically unchecked when a new unselected item is added
- Selected items count should reflect only the actually selected items

---

## Severity / Priority

- Severity: Medium
- Priority: Medium

---

## Additional Information

- This issue causes inconsistency in the UI and may confuse users

---

## References

- Page: https://shopee.com.br/
