# Employee Door Locking Access Management System

## Project Overview

The Employee Door Locking Access Management System is a React-based web application designed to manage employee information and simulate RFID-based door access permissions.

The administrator can register employees, update employee details, manage access permissions and view access history.

## Technologies Used

- React.js
- JavaScript
- Vite
- HTML5
- CSS3
- React Router DOM
- Lucide React
- Browser LocalStorage

## Features

### Admin Dashboard
- View total employees.
- View employees with allowed access.
- View employees with denied access.
- View registered RFID cards.

### Employee Management
- Add new employees.
- Edit employee information.
- View complete employee details.
- Search employees by name or Employee ID.
- Filter employees by department and access status.
- Validate required fields.
- Prevent duplicate Employee IDs and RFID numbers.
- Change employee door access permissions.

### Access History
- Simulate RFID access attempts.
- Grant or deny access based on employee permissions.
- Record invalid Employee ID and RFID attempts.
- View employee access history.
- Search and filter access records.

## Installation and Setup

1. Clone or download the project.
2. Open the project folder in VS Code.
3. Open the terminal.
4. Install dependencies:

   `npm install`

5. Start the development server:

   `npm run dev`

6. Open the local URL displayed in the terminal.

## Data Storage

Employee records and access history are stored in browser LocalStorage.

## Simulated Functionality

This project simulates RFID-based employee door access using frontend logic.

It does not connect to physical RFID readers or electronic door-lock hardware.

## Future Enhancements

- Backend integration.
- Database connectivity.
- Physical RFID reader integration.
- Real-time door-lock hardware control.
- Authentication and role-based access.

## Project Type

Frontend application developed as a company assignment.