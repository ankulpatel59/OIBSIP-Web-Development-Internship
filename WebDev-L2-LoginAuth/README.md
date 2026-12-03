# Login Authentication System - OIBSIP Web Development

## Task: Level 2 - Task 4
## Track: Web Development
## Intern: Ankul Patel

### Objective
Build a secure Login / Register system with validation, hashed passwords and protected dashboard.

### Features Checklist - All Covered
- [x] Register Form: Name, Email, Password, Confirm Password
- [x] Login Form: Email, Password
- [x] Email Format Validation (Regex)
- [x] Password Strength: Min 8 chars, 1 Uppercase, 1 Number, Meter UI
- [x] Password Match Validation (Confirm Password)
- [x] Passwords stored HASHED, NOT plain text (hashPassword function)
- [x] Duplicate Email Check - Already registered error
- [x] Show / Hide Password (Eye icon)
- [x] Remember Me + Forgot Password (Reset)
- [x] Protected Page: Dashboard only after login (Session check on load)
- [x] Logout - Session cleared, back to Login
- [x] Error messages for all cases
- [x] LocalStorage for Users + Session

### Demo Account
- Email: demo@oasis.com
- Password: Demo123

### Tech Stack
- HTML5, CSS3, JavaScript (Vanilla)
- LocalStorage API
- Simple Hashing (Demo - In production use bcrypt / Firebase Auth)

### How to Run
1. Open index.html in browser
2. Click Fill Demo Login -> Login
3. Or Register new account -> Login -> See Dashboard
4. Click Logout -> Try to refresh - You will stay on Login (Protected!)

### Test Cases
- Wrong Password -> "Wrong password!"
- Wrong Email -> "No account found!"
- Weak Password -> "Must be at least 8 characters!"
- Password Mismatch -> "Passwords do not match!"
- Duplicate Email -> "Already registered!"

### Screenshots
See screenshots/ folder