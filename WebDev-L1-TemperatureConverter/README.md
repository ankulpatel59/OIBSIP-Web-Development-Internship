# Temperature Converter Website - OIBSIP Web Development

## Task: Level 1 - Task 3
## Track: Web Development
## Intern: Ankul Patel

### Objective
Build an interactive web tool that converts temperature values between Celsius, Fahrenheit, and Kelvin, with real-time input validation.

### Features Checklist - All Covered
- [x] Numeric input field with validation (reject non-numeric with error)
- [x] Unit selector - Radio buttons for Input Unit (Celsius / Fahrenheit / Kelvin)
- [x] Unit selector - Dropdown for Output Unit + All Units option
- [x] Convert button triggers calculation
- [x] Result display with correct unit labels
- [x] Edge case handling: Absolute Zero violation (-273.15°C / -459.67°F / 0K)
- [x] Clean, centred UI with clear labels
- [x] Shows all output units simultaneously when "All Units" selected

### Formulas Used
- C to F: (C × 9/5) + 32
- F to C: (F - 32) × 5/9
- C to K: C + 273.15
- K to C: K - 273.15

### Tech Stack
- HTML5, CSS3, JavaScript (Vanilla)
- Google Fonts - Poppins
- VS Code

### How to Run
1. Open index.html in browser
2. Or Right Click -> Open with Live Server

### Test Cases
- 100°C -> 212°F, 373.15K
- 32°F -> 0°C, 273.15K
- -274°C -> Error: Below Absolute Zero
- abc -> Error: Please enter valid number

### Screenshots
See screenshots/ folder