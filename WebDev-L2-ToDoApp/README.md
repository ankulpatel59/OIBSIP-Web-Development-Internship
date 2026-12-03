# To-Do Web App - OIBSIP Web Development

## Task: Level 2 - Task 3
## Track: Web Development
## Intern: Ankul Patel

### Objective
Build a fully functional To-Do Web App to manage daily tasks with separate Pending and Completed sections.

### Features Checklist - All Covered
- [x] Add Task with Title (Required - Validation)
- [x] Add Task with Description, Date, Time, Priority
- [x] Input Validation - Empty title shows error
- [x] Pending Tasks Section - Separate list
- [x] Completed Tasks Section - Separate list
- [x] Mark as Complete (Done button) - Moves to Completed
- [x] Undo - Move back to Pending
- [x] Edit Task - Update Title, Desc, Date, Time, Priority
- [x] Delete Task - Single delete with confirm
- [x] Clear All - Delete all tasks
- [x] Date & Time display for each task
- [x] Priority: Low / Medium / High with color coding
- [x] Live Counts: Total / Pending / Completed
- [x] LocalStorage - Data saved after refresh
- [x] Fully Responsive

### Tech Stack
- HTML5, CSS3, JavaScript (Vanilla)
- LocalStorage API
- VS Code

### How to Run
1. Open index.html in browser
2. Or Right Click -> Open with Live Server

### Test Cases
- Empty Title -> Error: "Please enter Task Title!"
- Add Task -> Shows in Pending
- Click Done -> Moves to Completed
- Click Edit -> Form fills, Update works
- Refresh Page -> Tasks still there (LocalStorage)

### Screenshots
See screenshots/ folder