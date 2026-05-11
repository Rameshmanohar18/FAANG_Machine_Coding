# Requirements Document

## Introduction

This feature adds 25 new machine coding interview problems (P49–P73) to the existing Vite + React
practice application. The new problems target companies including ServiceNow, Intuit, Google,
Palo Alto Networks, HP, Altimetrik, Servion Global, and PowerSchool, as well as similar
product/enterprise companies. Each problem is a self-contained, fully interactive React component
that follows the existing design system (dark glassmorphism theme, CSS variables, shared utility
classes) and is registered in `src/App.jsx` under an appropriate section.

The 25 problems span six domains: Enterprise / IT Service Management, EdTech / Learning,
Security / Networking, Developer Productivity, HR / Workforce, and E-Commerce / Retail.
Difficulty ranges from mid-level to senior frontend, matching real interview expectations.

---

## Glossary

- **Problem_Component**: A self-contained JSX file in `src/problems/` that exports a default React component.
- **App_Registry**: The `SECTIONS` array in `src/App.jsx` that maps each problem to a sidebar entry.
- **Design_System**: The shared CSS variables and utility classes defined in `src/global.css` (e.g., `var(--ok)`, `.card`, `.btn-primary`).
- **Mock_Data**: Hardcoded, realistic-looking data arrays defined at the top of each Problem_Component, requiring no external API calls.
- **Interactive_Feature**: A user-driven action (click, input, drag, filter, sort, submit) that updates visible UI state.
- **Section**: A named group in the sidebar that clusters related problems (e.g., "Enterprise / ITSM").
- **Tag**: A short company/technology attribution string shown under each problem in the sidebar (e.g., `"ServiceNow · Intuit"`).
- **Card_Container**: The outermost `<div className="card">` wrapper every Problem_Component must use.
- **Card_Title**: The `<h2 className="card-title">` heading that opens every Problem_Component.
- **Veg_Indicator**: A small colored dot pattern (green = veg, red = non-veg) used in food-related UIs.

---

## Requirements

---

### Requirement 1: Problem Component Standards

**User Story:** As a developer practising for interviews, I want every new problem to look and feel
consistent with the existing 48 problems, so that I can focus on the logic rather than styling.

#### Acceptance Criteria

1. THE Problem_Component SHALL wrap all content in a `<div className="card">` root element.
2. THE Problem_Component SHALL open with an `<h2 className="card-title">` containing an emoji and a descriptive title.
3. THE Problem_Component SHALL include a one-sentence description paragraph naming the companies that ask it.
4. THE Problem_Component SHALL use only CSS variables and utility classes from the Design_System (no external CSS files, no inline `style` objects that introduce new colour literals).
5. THE Problem_Component SHALL define all required data as Mock_Data constants at the top of the file, requiring zero network requests.
6. THE Problem_Component SHALL be fully functional with no placeholder `// TODO` stubs left in the exported component.
7. WHEN the Problem_Component is rendered in isolation, THE Problem_Component SHALL not throw any runtime errors.
8. THE App_Registry SHALL contain one entry per new problem with `id`, `label`, `tag`, and `component` fields.

---

### Requirement 2: Section Organisation

**User Story:** As a user browsing the sidebar, I want the 25 new problems grouped into clearly
labelled sections, so that I can quickly find problems relevant to a target company.

#### Acceptance Criteria

1. THE App_Registry SHALL add the following new Section labels (if not already present):
   - `"Enterprise / ITSM"` — for ServiceNow, Intuit, Altimetrik problems
   - `"EdTech / Learning"` — for PowerSchool, Google Classroom-style problems
   - `"Security / Networking"` — for Palo Alto Networks, HP, Cisco-style problems
   - `"HR / Workforce"` — for Workday, Servion, HR-tech problems
   - `"Developer Productivity"` — for Google, Atlassian, dev-tool problems not already in "Dev Tools"
2. WHEN a new problem fits an existing Section (e.g., "Finance / Payments", "E-Commerce / Retail"), THE App_Registry SHALL add it to that existing Section rather than creating a duplicate.
3. THE App_Registry SHALL assign each new problem a unique `id` in the format `"p49"` through `"p73"`.

---

### Requirement 3: P49 — Change Management Board (ServiceNow / Altimetrik)

**User Story:** As an ITSM engineer, I want to manage IT change requests through a Kanban-style
board, so that I can track changes from submission to closure.

#### Acceptance Criteria

1. THE Change_Board SHALL display change request cards in four columns: `Requested`, `Approved`, `In Progress`, `Closed`.
2. WHEN a user clicks a card's "Move →" button, THE Change_Board SHALL advance the card to the next column.
3. THE Change_Board SHALL show each card's title, priority badge (`Critical`, `High`, `Medium`, `Low`), assigned team, and scheduled date.
4. WHEN a user clicks "+ New Change", THE Change_Board SHALL open an inline form to create a new change request with title, priority, and team fields.
5. THE Change_Board SHALL colour-code priority badges using Design_System semantic colours (`--err` for Critical, `--warn` for High, `--info` for Medium, `--ok` for Low).
6. THE Change_Board SHALL display a column count badge next to each column header.

---

### Requirement 4: P50 — SLA Dashboard (ServiceNow / Servion)

**User Story:** As a service manager, I want to monitor SLA compliance across open tickets, so
that I can identify at-risk items before they breach.

#### Acceptance Criteria

1. THE SLA_Dashboard SHALL display a summary row of four KPI tiles: Total Tickets, Met SLA, At Risk, Breached.
2. THE SLA_Dashboard SHALL render a table of tickets with columns: ID, Title, Priority, Assignee, Due In, Status, SLA %.
3. WHEN a ticket's remaining time is less than 2 hours, THE SLA_Dashboard SHALL highlight that row with `--warn-bg` background.
4. WHEN a ticket's SLA % drops below 0 (breached), THE SLA_Dashboard SHALL highlight that row with `--err-bg` background.
5. THE SLA_Dashboard SHALL include a filter bar allowing the user to filter by Priority and Status.
6. WHEN the user clicks "Simulate Tick", THE SLA_Dashboard SHALL decrement all ticket timers by 30 minutes and recalculate SLA percentages.

---

### Requirement 5: P51 — IT Asset Inventory (HP / ServiceNow)

**User Story:** As an IT administrator, I want to view and manage hardware and software assets,
so that I can track ownership, status, and licence expiry.

#### Acceptance Criteria

1. THE Asset_Inventory SHALL display assets in a searchable, sortable table with columns: Asset ID, Name, Type, Assigned To, Status, Expiry/Warranty.
2. WHEN a user types in the search box, THE Asset_Inventory SHALL filter rows by asset name or assigned user in real time.
3. WHEN a user clicks a column header, THE Asset_Inventory SHALL sort the table by that column (toggle ascending/descending).
4. THE Asset_Inventory SHALL show a status badge per row using Design_System colours (`--ok` for Active, `--warn` for Expiring Soon, `--err` for Expired).
5. WHEN a user clicks "+ Add Asset", THE Asset_Inventory SHALL show an inline form to add a new asset row.
6. WHEN a user clicks the delete icon on a row, THE Asset_Inventory SHALL remove that asset after a confirmation prompt rendered inline (no browser `confirm()`).

---

### Requirement 6: P52 — Incident Timeline (ServiceNow / Palo Alto Networks)

**User Story:** As an on-call engineer, I want to view a chronological timeline of incident events,
so that I can understand the sequence of actions taken during an outage.

#### Acceptance Criteria

1. THE Incident_Timeline SHALL display a vertical timeline of events with timestamp, actor, action type, and description.
2. THE Incident_Timeline SHALL colour-code event types: Detection (`--err`), Acknowledgement (`--warn`), Update (`--info`), Resolution (`--ok`).
3. WHEN a user clicks "+ Add Update", THE Incident_Timeline SHALL append a new event with the current timestamp and a user-supplied description.
4. THE Incident_Timeline SHALL show an incident header card with severity, affected service, start time, and current status.
5. WHEN the incident status is set to "Resolved", THE Incident_Timeline SHALL display a resolution banner with total duration.
6. THE Incident_Timeline SHALL allow filtering events by type using toggle buttons.

---

### Requirement 7: P53 — Student Grade Book (PowerSchool / Google)

**User Story:** As a teacher, I want to enter and view student grades across multiple assignments,
so that I can track class performance at a glance.

#### Acceptance Criteria

1. THE Grade_Book SHALL display a grid with students as rows and assignments as columns, with grade cells that are directly editable.
2. WHEN a user edits a grade cell, THE Grade_Book SHALL immediately recalculate that student's average and update the row summary column.
3. THE Grade_Book SHALL colour-code grade cells: ≥ 90 green (`--ok`), 70–89 yellow (`--warn`), < 70 red (`--err`).
4. WHEN a user clicks "+ Add Assignment", THE Grade_Book SHALL add a new column with a default name that the user can rename inline.
5. THE Grade_Book SHALL display a class average row at the bottom of the grid.
6. THE Grade_Book SHALL show a letter-grade badge (A/B/C/D/F) next to each student's average.

---

### Requirement 8: P54 — Course Enrollment System (PowerSchool / Altimetrik)

**User Story:** As a student, I want to browse available courses and enroll or drop them, so that
I can manage my academic schedule.

#### Acceptance Criteria

1. THE Enrollment_System SHALL display a course catalogue with cards showing course name, instructor, credits, schedule, seats available, and enrolled count.
2. WHEN a user clicks "Enroll", THE Enrollment_System SHALL add the course to the user's enrolled list and decrement available seats.
3. WHEN available seats reach zero, THE Enrollment_System SHALL disable the "Enroll" button and show a "Full" badge.
4. WHEN a user clicks "Drop" on an enrolled course, THE Enrollment_System SHALL remove it from the enrolled list and increment available seats.
5. THE Enrollment_System SHALL display a sidebar panel showing the user's current enrolled courses and total credit count.
6. WHEN total credits exceed 18, THE Enrollment_System SHALL show a warning banner indicating credit overload.

---

### Requirement 9: P55 — Quiz / Assessment Engine (Google / PowerSchool)

**User Story:** As a student, I want to take a timed multiple-choice quiz, so that I can test my
knowledge and see my score with explanations.

#### Acceptance Criteria

1. THE Quiz_Engine SHALL present one question at a time with four answer options rendered as selectable cards.
2. THE Quiz_Engine SHALL display a countdown timer; WHEN the timer reaches zero, THE Quiz_Engine SHALL auto-submit the quiz.
3. WHEN a user selects an answer, THE Quiz_Engine SHALL record the selection but not reveal correctness until submission.
4. WHEN a user clicks "Submit Quiz", THE Quiz_Engine SHALL display a results screen showing score, percentage, and per-question review with correct answers highlighted.
5. THE Quiz_Engine SHALL show a progress bar indicating current question number out of total.
6. WHEN a user clicks "Retake", THE Quiz_Engine SHALL reset all answers and restart the timer.

---

### Requirement 10: P56 — Firewall Rule Manager (Palo Alto Networks)

**User Story:** As a network security engineer, I want to create, reorder, and toggle firewall
rules, so that I can manage traffic policies visually.

#### Acceptance Criteria

1. THE Firewall_Manager SHALL display a list of firewall rules with columns: Priority, Name, Source, Destination, Port/Protocol, Action (Allow/Deny), Enabled.
2. WHEN a user clicks the up/down arrows on a rule row, THE Firewall_Manager SHALL reorder that rule's priority accordingly.
3. WHEN a user toggles the Enabled switch on a rule, THE Firewall_Manager SHALL visually dim the row and update the toggle state.
4. WHEN a user clicks "+ Add Rule", THE Firewall_Manager SHALL open an inline form to create a new rule with all required fields.
5. THE Firewall_Manager SHALL colour-code the Action column: Allow rows use `--ok` accent, Deny rows use `--err` accent.
6. THE Firewall_Manager SHALL display a rule count summary and a count of currently enabled vs disabled rules.

---

### Requirement 11: P57 — Network Packet Analyser (Palo Alto Networks / HP)

**User Story:** As a security analyst, I want to inspect a simulated stream of network packets,
so that I can identify suspicious traffic patterns.

#### Acceptance Criteria

1. THE Packet_Analyser SHALL display a live-updating table of simulated packets with columns: #, Time, Source IP, Destination IP, Protocol, Length, Info.
2. WHEN the user clicks "Start Capture", THE Packet_Analyser SHALL begin appending a new simulated packet row every 800 ms.
3. WHEN the user clicks "Stop Capture", THE Packet_Analyser SHALL pause the packet stream.
4. THE Packet_Analyser SHALL colour-code rows by protocol: HTTP (`--info`), HTTPS (`--ok`), DNS (`--warn`), suspicious/unknown (`--err`).
5. WHEN a user clicks a packet row, THE Packet_Analyser SHALL expand a detail panel showing simulated packet headers and payload summary.
6. THE Packet_Analyser SHALL provide a protocol filter dropdown to show only packets of a selected protocol.

---

### Requirement 12: P58 — VPN Session Manager (Palo Alto Networks / HP)

**User Story:** As an IT administrator, I want to view and manage active VPN sessions, so that
I can monitor connected users and terminate suspicious sessions.

#### Acceptance Criteria

1. THE VPN_Manager SHALL display a table of active sessions with columns: User, IP Address, Location, Connected Since, Duration, Bytes In/Out, Status.
2. THE VPN_Manager SHALL auto-refresh session durations every second using a live timer.
3. WHEN a user clicks "Terminate" on a session row, THE VPN_Manager SHALL remove that row and show a toast notification confirming termination.
4. THE VPN_Manager SHALL display a summary bar showing total active sessions, total data transferred, and peak concurrent users.
5. WHEN a session duration exceeds 8 hours, THE VPN_Manager SHALL flag that row with a `--warn` badge.
6. THE VPN_Manager SHALL allow sorting the table by any column header.

---

### Requirement 13: P59 — Password Vault (Palo Alto Networks / Google)

**User Story:** As a user, I want to store, view, and generate passwords securely in a local
vault, so that I can manage credentials without memorising them.

#### Acceptance Criteria

1. THE Password_Vault SHALL display saved credentials as cards with site name, username, masked password, and category tag.
2. WHEN a user clicks the eye icon, THE Password_Vault SHALL toggle password visibility for that entry.
3. WHEN a user clicks "Copy", THE Password_Vault SHALL copy the password to the clipboard and show a brief "Copied!" confirmation.
4. WHEN a user clicks "Generate Password", THE Password_Vault SHALL produce a random password using configurable options: length (8–32), uppercase, numbers, symbols.
5. WHEN a user clicks "+ Add Entry", THE Password_Vault SHALL open an inline form to save a new credential.
6. THE Password_Vault SHALL provide a search bar that filters entries by site name or username in real time.

---

### Requirement 14: P60 — Employee Directory (Servion / Altimetrik / HP)

**User Story:** As an HR manager, I want to browse and search the employee directory, so that
I can quickly find contact information and org-chart relationships.

#### Acceptance Criteria

1. THE Employee_Directory SHALL display employee cards in a responsive grid with avatar (emoji/initials), name, title, department, email, and phone.
2. WHEN a user types in the search box, THE Employee_Directory SHALL filter cards by name, title, or department in real time.
3. THE Employee_Directory SHALL provide department filter chips; WHEN a chip is selected, THE Employee_Directory SHALL show only employees in that department.
4. WHEN a user clicks an employee card, THE Employee_Directory SHALL expand a detail panel showing manager, direct reports, location, and hire date.
5. THE Employee_Directory SHALL support toggling between grid view and list view.
6. THE Employee_Directory SHALL display a total headcount badge and per-department count in the filter chips.

---

### Requirement 15: P61 — Leave Request Manager (Servion / Workday / Altimetrik)

**User Story:** As an employee, I want to submit and track leave requests, so that I can manage
my time off and see approval status.

#### Acceptance Criteria

1. THE Leave_Manager SHALL display a calendar-style monthly view highlighting approved, pending, and rejected leave days with distinct colours.
2. WHEN a user clicks "+ Request Leave", THE Leave_Manager SHALL open a form with fields: leave type, start date, end date, reason.
3. WHEN a leave request is submitted, THE Leave_Manager SHALL add it to a pending requests list and mark the selected days on the calendar.
4. THE Leave_Manager SHALL display a leave balance panel showing available days per leave type (Annual, Sick, Casual).
5. WHEN a manager clicks "Approve" or "Reject" on a pending request, THE Leave_Manager SHALL update the request status and adjust the leave balance accordingly.
6. WHEN the requested days exceed the available balance for that leave type, THE Leave_Manager SHALL show an inline validation error.

---

### Requirement 16: P62 — Payslip Generator (Intuit / Servion / HP)

**User Story:** As an HR administrator, I want to generate and preview employee payslips, so that
I can verify salary calculations before distribution.

#### Acceptance Criteria

1. THE Payslip_Generator SHALL display an employee selector and a month/year picker.
2. WHEN an employee and period are selected, THE Payslip_Generator SHALL render a formatted payslip showing earnings (Basic, HRA, Allowances) and deductions (PF, Tax, Insurance).
3. THE Payslip_Generator SHALL auto-calculate net pay as total earnings minus total deductions.
4. WHEN a user edits any earnings or deduction field, THE Payslip_Generator SHALL recalculate net pay in real time.
5. WHEN a user clicks "Print Payslip", THE Payslip_Generator SHALL open a print-friendly HTML view in a new tab.
6. THE Payslip_Generator SHALL display a year-to-date summary row below the monthly breakdown.

---

### Requirement 17: P63 — Recruitment Pipeline (Servion / Altimetrik / Google)

**User Story:** As a recruiter, I want to manage job applicants through a hiring pipeline, so
that I can track each candidate's stage and take actions.

#### Acceptance Criteria

1. THE Recruitment_Pipeline SHALL display applicant cards in a Kanban board with columns: Applied, Screening, Interview, Offer, Hired, Rejected.
2. WHEN a user clicks "Move →" on a card, THE Recruitment_Pipeline SHALL advance the applicant to the next stage.
3. WHEN a user clicks "Reject", THE Recruitment_Pipeline SHALL move the applicant to the Rejected column and show a rejection reason dropdown.
4. THE Recruitment_Pipeline SHALL show each card's candidate name, role applied for, experience, and application date.
5. WHEN a user clicks "+ Add Candidate", THE Recruitment_Pipeline SHALL open an inline form to add a new applicant to the Applied column.
6. THE Recruitment_Pipeline SHALL display a pipeline summary bar showing candidate counts per stage.

---

### Requirement 18: P64 — Attendance Tracker (PowerSchool / Servion)

**User Story:** As a teacher or HR manager, I want to mark and review daily attendance, so that
I can identify patterns of absence.

#### Acceptance Criteria

1. THE Attendance_Tracker SHALL display a roster of names with Present / Absent / Late toggle buttons for the current date.
2. WHEN a user clicks a status button, THE Attendance_Tracker SHALL update that person's status and recalculate the daily summary.
3. THE Attendance_Tracker SHALL display a summary row showing total Present, Absent, and Late counts with percentage.
4. THE Attendance_Tracker SHALL provide a date picker to navigate to previous dates and view historical records stored in component state.
5. WHEN a user clicks "Export CSV", THE Attendance_Tracker SHALL generate and trigger download of a CSV string of the current date's attendance data.
6. THE Attendance_Tracker SHALL colour-code status badges: Present (`--ok`), Late (`--warn`), Absent (`--err`).

---

### Requirement 19: P65 — Product Comparison Tool (HP / Google Shopping)

**User Story:** As a shopper, I want to compare multiple products side by side, so that I can
make an informed purchase decision.

#### Acceptance Criteria

1. THE Comparison_Tool SHALL display a product catalogue grid; WHEN a user clicks "Add to Compare", THE Comparison_Tool SHALL add that product to a comparison tray (max 4 products).
2. WHEN the comparison tray has 2 or more products, THE Comparison_Tool SHALL render a side-by-side comparison table with rows for each spec attribute.
3. THE Comparison_Tool SHALL highlight the best value cell in each spec row using `--ok` background.
4. WHEN a user clicks "Remove" in the comparison tray, THE Comparison_Tool SHALL remove that product from the comparison.
5. THE Comparison_Tool SHALL show a "Best Pick" badge on the product with the highest overall score.
6. WHEN the tray reaches 4 products, THE Comparison_Tool SHALL disable further "Add to Compare" buttons and show a tooltip "Max 4 products".

---

### Requirement 20: P66 — Flash Sale Countdown (Intuit / E-Commerce)

**User Story:** As a shopper, I want to see a live countdown to a flash sale with limited-stock
items, so that I can decide quickly whether to purchase.

#### Acceptance Criteria

1. THE Flash_Sale SHALL display a prominent countdown timer (HH:MM:SS) counting down to a configurable end time.
2. WHEN the countdown reaches zero, THE Flash_Sale SHALL replace the timer with a "Sale Ended" banner and disable all "Buy Now" buttons.
3. THE Flash_Sale SHALL display product cards with original price, sale price, discount percentage, and a stock progress bar.
4. WHEN a user clicks "Buy Now", THE Flash_Sale SHALL decrement the stock count and update the progress bar.
5. WHEN stock reaches zero for a product, THE Flash_Sale SHALL show "Sold Out" and disable that product's "Buy Now" button.
6. THE Flash_Sale SHALL animate the countdown digits with a flip/fade transition using CSS animations already defined in the Design_System.

---

### Requirement 21: P67 — Wishlist & Saved Items (Intuit / E-Commerce / HP)

**User Story:** As a shopper, I want to save products to a wishlist and move them to cart, so
that I can manage items I intend to buy later.

#### Acceptance Criteria

1. THE Wishlist SHALL display a product catalogue; WHEN a user clicks the heart icon, THE Wishlist SHALL toggle that product's saved state.
2. THE Wishlist SHALL display a "Saved Items" panel listing all wishlisted products with name, price, and availability.
3. WHEN a user clicks "Move to Cart" on a saved item, THE Wishlist SHALL remove it from the wishlist and add it to a cart summary panel.
4. THE Wishlist SHALL show a cart item count badge on the cart icon.
5. WHEN a user clicks "Remove" on a saved item, THE Wishlist SHALL remove it from the wishlist.
6. THE Wishlist SHALL persist wishlist state across tab switches within the same session using React state (no localStorage required).

---

### Requirement 22: P68 — Dark / Light Theme Switcher with Persistence (Google / Intuit)

**User Story:** As a user, I want to toggle between dark and light themes and have my preference
remembered, so that I can use the app comfortably in any lighting condition.

#### Acceptance Criteria

1. THE Theme_Switcher SHALL render a toggle button that switches the component's internal theme between dark and light modes.
2. WHEN light mode is active, THE Theme_Switcher SHALL override background, text, and border colours within the component's container using inline style overrides scoped to the component root.
3. THE Theme_Switcher SHALL persist the selected theme to `localStorage` under the key `"theme-pref"` and restore it on mount.
4. THE Theme_Switcher SHALL demonstrate at least three UI sub-components (card, button group, data table) re-rendering correctly in both themes.
5. WHEN the user's OS prefers dark mode (`prefers-color-scheme: dark`), THE Theme_Switcher SHALL default to dark mode on first load if no `localStorage` value exists.
6. THE Theme_Switcher SHALL animate the theme transition using a CSS `transition` on background-color and color properties.

---

### Requirement 23: P69 — Drag-and-Drop File Organiser (Google Drive / HP)

**User Story:** As a user, I want to organise files into folders by dragging and dropping them,
so that I can manage my file structure visually.

#### Acceptance Criteria

1. THE File_Organiser SHALL display a list of loose files and a set of named folders side by side.
2. WHEN a user drags a file and drops it onto a folder, THE File_Organiser SHALL move that file into the folder and update both panels.
3. WHEN a user drags a file out of a folder back to the loose files area, THE File_Organiser SHALL move it back.
4. THE File_Organiser SHALL highlight the drop target folder with `--abg` background and `--a` border while a drag is in progress over it.
5. WHEN a user clicks "+ New Folder", THE File_Organiser SHALL add a new empty folder with an editable name.
6. THE File_Organiser SHALL show file count badges on each folder.

---

### Requirement 24: P70 — Multi-Step Onboarding Wizard (Intuit / ServiceNow / Altimetrik)

**User Story:** As a new user, I want to complete a guided onboarding wizard, so that I can set
up my account step by step without feeling overwhelmed.

#### Acceptance Criteria

1. THE Onboarding_Wizard SHALL display a step indicator showing all steps with completed, active, and upcoming states using the `.step-dot` Design_System classes.
2. THE Onboarding_Wizard SHALL implement at least 4 steps: Profile Setup, Preferences, Integrations, Review & Confirm.
3. WHEN a user clicks "Next", THE Onboarding_Wizard SHALL validate required fields in the current step; IF validation fails, THEN THE Onboarding_Wizard SHALL display inline error messages without advancing.
4. WHEN a user clicks "Back", THE Onboarding_Wizard SHALL return to the previous step preserving all entered data.
5. WHEN a user reaches the Review step, THE Onboarding_Wizard SHALL display a summary of all entered data.
6. WHEN a user clicks "Finish", THE Onboarding_Wizard SHALL display a success confirmation screen with a "Start Over" option.

---

### Requirement 25: P71 — Configurable Dashboard with Widget Pinning (ServiceNow / Google)

**User Story:** As a power user, I want to pin, unpin, and rearrange dashboard widgets, so that
I can customise my workspace to show the metrics I care about.

#### Acceptance Criteria

1. THE Widget_Dashboard SHALL display a widget gallery panel listing available widgets (e.g., CPU Usage, Active Tickets, Revenue Chart, Team Availability).
2. WHEN a user clicks "Pin" on a widget in the gallery, THE Widget_Dashboard SHALL add it to the active dashboard grid.
3. WHEN a user clicks "Unpin" on an active widget, THE Widget_Dashboard SHALL remove it from the dashboard and return it to the gallery.
4. THE Widget_Dashboard SHALL support reordering pinned widgets via up/down arrow buttons.
5. WHEN no widgets are pinned, THE Widget_Dashboard SHALL display an empty-state message prompting the user to pin widgets.
6. THE Widget_Dashboard SHALL render each widget with a live-updating mock metric (using `setInterval`) that changes every 3 seconds.

---

### Requirement 26: P72 — Log Viewer with Search & Highlight (Palo Alto Networks / Google / HP)

**User Story:** As a DevOps engineer, I want to search through application logs and highlight
matching terms, so that I can quickly diagnose issues.

#### Acceptance Criteria

1. THE Log_Viewer SHALL display a scrollable list of simulated log lines with timestamp, log level (INFO, WARN, ERROR, DEBUG), and message.
2. WHEN a user types in the search box, THE Log_Viewer SHALL filter visible log lines to those containing the search term (case-insensitive).
3. THE Log_Viewer SHALL highlight the matching search term within each visible log line using a `--warn-bg` background span.
4. THE Log_Viewer SHALL colour-code log level labels: ERROR (`--err`), WARN (`--warn`), INFO (`--info`), DEBUG (`--t3`).
5. WHEN a user clicks "Clear Logs", THE Log_Viewer SHALL remove all current log lines.
6. WHEN a user clicks "Stream Logs", THE Log_Viewer SHALL append a new simulated log line every 1 second; WHEN clicked again (now labelled "Pause"), THE Log_Viewer SHALL stop appending.
7. THE Log_Viewer SHALL provide log-level filter checkboxes to show/hide lines by level.

---

### Requirement 27: P73 — Notification Preferences Manager (ServiceNow / Intuit / Google)

**User Story:** As a user, I want to configure which notifications I receive and how, so that
I can reduce noise and stay informed about what matters.

#### Acceptance Criteria

1. THE Notification_Prefs SHALL display a list of notification categories (e.g., Security Alerts, System Updates, Billing, Team Activity) each with channel toggles: In-App, Email, SMS.
2. WHEN a user toggles a channel for a category, THE Notification_Prefs SHALL update that setting immediately and reflect it in a live preview panel.
3. THE Notification_Prefs SHALL provide a "Mute All" master toggle that disables all channels across all categories.
4. WHEN "Mute All" is active, THE Notification_Prefs SHALL visually dim all individual toggles and show a muted banner.
5. THE Notification_Prefs SHALL display a "Quiet Hours" section where the user can set a start and end time during which only Critical alerts are delivered.
6. WHEN a user clicks "Save Preferences", THE Notification_Prefs SHALL show a success toast and log the current settings object to the browser console.
7. THE Notification_Prefs SHALL show a summary count of how many channels are currently enabled across all categories.

---

## Cross-Cutting Constraints

### Requirement 28: Accessibility Baseline

**User Story:** As a user relying on keyboard navigation, I want all interactive elements to be
reachable and operable via keyboard, so that the app is accessible.

#### Acceptance Criteria

1. THE Problem_Component SHALL ensure all buttons, inputs, and interactive controls have visible focus styles (inherited from the Design_System's `:focus` rules).
2. THE Problem_Component SHALL use semantic HTML elements (`<button>`, `<input>`, `<select>`, `<table>`) rather than `<div>` click handlers for primary interactions.
3. WHEN a modal or overlay is opened, THE Problem_Component SHALL trap focus within the overlay until it is closed.

---

### Requirement 29: Performance Baseline

**User Story:** As a developer, I want each problem component to render efficiently, so that
switching between problems in the sidebar feels instant.

#### Acceptance Criteria

1. THE Problem_Component SHALL not start any `setInterval` or `setTimeout` that continues running after the component unmounts (cleanup via `useEffect` return).
2. THE Problem_Component SHALL use `useMemo` or `useCallback` for any derived data or handler that would otherwise be recomputed on every render when the computation is non-trivial.
3. THE Problem_Component SHALL not import any npm package that is not already listed in `package.json`.
