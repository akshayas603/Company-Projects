# Company Project Development Assignment

## Projects Included

This repository contains two frontend application projects developed as part of the Project Development Assignment.

1. Employee Door Locking Access Management System
2. Guest House Management Application

---

# PROJECT 01 – EMPLOYEE DOOR LOCKING ACCESS MANAGEMENT SYSTEM

## 1. Project Overview

The Employee Door Locking Access Management System is an admin-only frontend application designed to manage employee information and control door access permissions.

Administrators can view employees, add new employee records, edit existing details, and allow or deny door access.

The project demonstrates access management without requiring physical RFID devices or door controllers.

## 2. Technologies Used

- Frontend: [Enter technology]
- Programming Language: [Enter language]
- Styling: [Enter styling technology]
- Data Storage: [Enter actual storage method]
- Development Tool: Visual Studio Code

## 3. Features

### Admin Dashboard
- Total employee count.
- Employees allowed access.
- Employees denied access.
- Total registered RFID cards.

### Employee Management
- View employee records.
- Search by employee name or employee ID.
- Filter by department and access status.
- Add new employees.
- Edit employee information.
- View employee details.

### Door Access Management
- Allow or deny employee access.
- Update access permissions.
- Display current access status.

### Employee Form
- Employee Name
- Employee ID
- Department
- RFID Number
- Device ID
- Device Name
- Access Status

### Validation
- Required field validation.
- Duplicate employee ID prevention.
- Duplicate RFID number prevention.

## 4. Installation and Setup

Prerequisites: Node.js and npm.

```bash
npm install
npm run dev
```

Open the local URL displayed in the terminal.

## 5. Demo Credentials

- Admin Email: [Enter actual email]
- Password: [Enter actual password]

## 6. Limitations and Simulations

- Frontend-only implementation.
- RFID operations are simulated.
- No physical door controller integration.
- No real hardware communication.
- Data storage: [Mention actual implementation].

---

# PROJECT 02 – GUEST HOUSE MANAGEMENT APPLICATION

## 1. Project Overview

The Guest House Management Application is a web-based application designed to manage guest house operations through separate Admin and User panels.

It provides features for kitchen cleaning schedules, washing machine usage, bed availability, guest house location, issue reporting, and HR escalation.

## 2. Technologies Used

- Frontend: React.js
- Build Tool: Vite
- Programming Language: JavaScript
- Styling: CSS
- Routing: React Router DOM
- State Management: React Context API and React Hooks
- Icons: Lucide React
- Data Storage: LocalStorage and SessionStorage
- Development Tool: Visual Studio Code

## 3. Features

### Admin Panel

#### Admin Dashboard
- Total registered users.
- Available and occupied beds.
- Washing machine status.
- Pending cleaning tasks.
- Total issues.
- Pending and resolved issue counts.

#### User Management
- Add, view, and edit users.
- Activate or deactivate accounts.
- Manage employee information.

#### Kitchen Cleaning Management
- Create weekly cleaning schedules.
- Assign cleaning responsibilities.
- Select and reschedule cleaning dates.
- Track cleaning status.
- Verify submitted cleaning tasks.
- View completion photographs where implemented.

#### Washing Machine Management
- Monitor machine availability.
- View current user and usage start time.
- Track usage history.
- Monitor start and release activities.

#### Bed Management
- Add and view beds.
- Assign beds to users.
- Release occupied beds.
- Track available and occupied beds.

#### Issue Management and HR Escalation
- View reported issues.
- Update issue status.
- Forward issues to HR.
- Record HR responses.
- Resolve and close issues.

### User Panel

#### User Dashboard
- View guest house information.
- View upcoming cleaning schedules.
- Check washing machine availability.
- View bed vacancy.
- View location details.
- View recently reported issues.

#### Weekly Kitchen Cleaning
- View assigned cleaning tasks.
- Check cleaning dates.
- Submit cleaning completion.
- Upload photographs where implemented.
- Track cleaning status.

#### Washing Machine Usage
- Check machine availability.
- Start using the machine.
- View current user and usage start time.
- Release the machine after use.
- Prevent simultaneous usage through shared application state.

#### Bed Availability
- View total beds.
- Check available beds.
- View occupied beds and occupant details.

#### Guest House Location
- View guest house name and address.
- Access map or external map link where configured.

#### Issue Reporting
- Submit complaints.
- Select issue categories.
- Enter title and description.
- Upload optional photographs where implemented.
- Track issue history and status updates.

## 4. Installation and Setup

Prerequisites: Node.js and npm.

```bash
npm install
npm run dev
```

Open the local URL displayed in the terminal.

## 5. Demo Credentials

### Admin Login
- Email: [Enter actual admin email]
- Password: [Enter actual admin password]

### User Login
- Email: [Enter actual user email]
- Password: [Enter actual user password]

## 6. Data Storage and Limitations

- Application data is stored using browser LocalStorage.
- SessionStorage is used for the current login session.
- React Context API manages shared application state.
- Backend and centralized database are not implemented.
- HR email communication is simulated.
- Washing machine hardware integration is not implemented.
- Data is not synchronized across different devices or browsers.

---

# 3. How to Run the Projects

Each project has its own independent source code and dependencies.

1. Open the required project folder in Visual Studio Code.
2. Open the terminal.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL displayed in the terminal.

---

# 4. Project Folder Structure

```text
Candidate_Name_Assignment/
│
├── Project_01_Door_Locking_System/
│   ├── src/
│   ├── package.json
│   └── ...
│
├── Project_02_Guest_House_Management/
│   ├── src/
│   ├── package.json
│   └── ...
│
└── README.md
```

---

# 5. Conclusion

Both projects demonstrate practical application development based on the given business requirements.

The Employee Door Locking Access Management System focuses on employee information and door access permissions.

The Guest House Management Application focuses on guest house operations through Admin and User interfaces.

Both applications are developed with an emphasis on functionality, usability, clean UI design, and maintainable code structure.
