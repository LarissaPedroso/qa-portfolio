# Bug Reports – Mercado Livre (Login)

---

## BUG-01 – QR Code login does not provide proper feedback when user is not authenticated in the mobile app

**Related Test Case:** CT09

---

## Summary

The QR Code login flow does not provide clear feedback when the user is not authenticated in the mobile application, resulting in inconsistent behavior and poor user experience.

---

## Environment

- Platform: Web (Google Chrome)
- Device: Mobile device with Mercado Livre app installed

---

## Steps to Reproduce

1. Click on "Enter"
2. Enter a registered email or phone number
3. Click "Continue"
4. Select "QR Code" authentication method
5. Scan the QR Code using a mobile device **not logged into the app**
6. (Optional) Copy the QR Code link and open it manually in a browser

---

## Actual Result

- No clear error message or guidance is displayed after scanning the QR Code
- The behavior is inconsistent depending on the app state:
  - If the app is open → shows last accessed screen
  - If the app is closed → no action occurs
  - In some cases → redirects to unrelated screens (home, login, settings)
- No standard or predictable behavior

- When accessing the link manually, the following incorrect message is displayed:  
  "Baixe o app do Mercado Livre e escaneie o código QR novamente"

---

## Expected Result

- System should block the login attempt
- Display a clear and accurate message informing that the user must be logged into the mobile app
- Provide guidance to:
  - Log in to the mobile app
  - Or choose another authentication method
- Ensure consistent behavior when scanning the QR Code

---

## Severity / Priority

- Severity: Medium
- Priority: Medium

---

## Additional Information

- The error message is misleading, as the application is already installed
- This issue may cause user frustration and login abandonment

---

## References

- Login page:  
  https://www.mercadolivre.com

- Redirect link:  
  https://www.mercadolivre.com.br/totp-in-app/validation-v2
