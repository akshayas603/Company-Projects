
# Guest House Management System

## 1. Project Overview

The Guest House Management System is a web-based application developed to simplify and manage daily guest house operations.

The application provides separate Admin and User panels. Administrators can manage users, beds, cleaning schedules, washing machine usage, guest house details, and user-reported issues.

Users can access their dashboard, view cleaning schedules, use the washing machine, check bed details, view guest house location, and report issues.

The system is designed to improve operational efficiency, reduce manual work, and provide a centralized platform for guest house management.

## 2. Project Objectives

- To digitize guest house management activities.
- To simplify user and bed management.
- To manage cleaning schedules and verification.
- To monitor washing machine availability and usage.
- To provide an issue reporting and resolution system.
- To maintain guest house information in one place.
- To provide separate access for Admin and Users.

## 3. Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Development server and build tool |
| JavaScript | Application functionality |
| HTML5 | Page structure |
| CSS3 | Styling and responsive design |
| React Router DOM | Page navigation |
| Context API | Global state management |
| LocalStorage | Application data persistence |
| SessionStorage | Login session management |
| Lucide React | Icons |

## 4. Application Modules

### 4.1 Admin Module

The Admin module provides centralized control over guest house operations.

**Admin Dashboard**
- Displays an overview of guest house activities.
- Shows important statistics and management information.

**User Management**
- Add new users.
- Edit user information.
- Activate or deactivate user accounts.

**Bed Management**
- Add beds.
- Assign beds to users.
- View available and occupied beds.
- Release assigned beds.

**Cleaning Management**
- Create cleaning schedules.
- Assign cleaning tasks to users.
- View cleaning task status.
- Review submitted cleaning photos.
- Approve or reject completed tasks.
- Reschedule cleaning tasks.

**Washing Machine Management**
- Monitor washing machine availability.
- View current machine usage.
- Review washing machine usage history.

**Issue Management**
- View reported issues.
- Update issue status.
- Forward issues to HR.
- Record HR responses.
- Resolve and close issues.

**Guest House Settings**
- Update guest house name.
- Manage address and contact details.
- Add guest house description.
- Configure map location information.

### 4.2 User Module

The User module allows registered users to access guest house services.

**User Dashboard**
- View personal dashboard information.
- Access available guest house services.

**Cleaning Schedule**
- View assigned cleaning tasks.
- Check cleaning dates and instructions.
- Upload cleaning completion photos.
- Submit completion notes.
- View task verification status.

**Washing Machine**
- Check washing machine availability.
- Start machine usage.
- Release the machine after use.

**Bed Details**
- View assigned bed information.
- Check bed availability details.

**Guest House Location**
- View guest house address.
- Access contact information.
- View map location.
- Open directions using Google Maps.

**Issue Reporting**
- Submit complaints and issues.
- View submitted issues.
- Track issue status.
- View available resolution information.

## 5. Project Folder Structure

```text
GuestHouseManagement/
│
├── public/
│
├── src/
│   ├── context/
│   │   └── GuestHouseContext.jsx
│   │
│   ├── layouts/
│   │   ├── AdminLayout.jsx
│   │   └── UserLayout.jsx
│   │
│   ├── pages/
│   │   ├── Login.jsx
│   │   │
│   │   ├── admin/
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── AdminUsers.jsx
│   │   │   ├── AdminBeds.jsx
│   │   │   ├── AdminCleaningSchedule.jsx
│   │   │   ├── AdminWashingMachine.jsx
│   │   │   └── AdminIssues.jsx
│   │   │
│   │   └── user/
│   │       ├── UserDashboard.jsx
│   │       ├── UserBeds.jsx
│   │       ├── UserCleaning.jsx
│   │       ├── UserWashingMachine.jsx
│   │       ├── UserLocation.jsx
│   │       ├── UserRaiseIssue.jsx
│   │       └── UserMyIssues.jsx
│   │
│   ├── services/
│   │   └── storage.js
│   │
│   ├── styles/
│   │   ├── global.css
│   │   ├── AdminLayout.css
│   │   ├── UserLayout.css
│   │   └── component stylesheets
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── index.html
├── package.json
└── README.md
```

## 6. Installation and Setup

### Prerequisites

Install the following before running the application:

- Node.js
- npm
- Visual Studio Code

### Step 1: Clone the Repository

```bash
git clone <your-github-repository-url>
```

Alternatively, open the existing project folder.

### Step 2: Open the Project

```bash
cd GuestHouseManagement
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Start the Development Server

```bash
npm run dev
```

### Step 5: Open the Application

Open the following URL in your browser:

```text
http://localhost:5173/
```

## 7. Application Workflow

1. The user opens the application.
2. The user logs in using valid credentials.
3. The system identifies the user's role.
4. Admin users are redirected to the Admin Dashboard.
5. Regular users are redirected to the User Dashboard.
6. Users access the available guest house services.
7. Administrators manage and monitor the operations.
8. Application data is stored using browser LocalStorage.

## 8. Data Management

The application uses React Context API for centralized state management.

LocalStorage is used to persist application data, including:

- User information.
- Cleaning schedules.
- Bed information.
- Issue reports.
- Washing machine status.
- Washing machine usage history.
- Guest house details.

SessionStorage is used to maintain the current login session within the browser tab.

## 9. Testing

The application should be tested using both Admin and User accounts.

| Test Case | Expected Result |
|---|---|
| Admin Login | Admin Dashboard opens |
| User Login | User Dashboard opens |
| Add User | User is created |
| Assign Bed | Bed becomes occupied |
| Release Bed | Bed becomes available |
| Create Cleaning Schedule | Schedule is displayed |
| Submit Cleaning Proof | Task moves to Pending Verification |
| Approve Cleaning | Task becomes Completed |
| Reject Cleaning | Task returns for correction |
| Start Washing Machine | Machine becomes In Use |
| Release Washing Machine | Machine becomes Available |
| Submit Issue | Issue is recorded |
| Update Guest House Details | Updated details are displayed |
| Refresh Browser | Saved data remains available |

## 10. Future Enhancements

- Backend integration using Spring Boot or Node.js.
- Database integration using MySQL.
- Email and notification services.
- Advanced reporting and analytics.
- Role-based access control with server-side authentication.
- Cloud deployment.
- Mobile application support.

## 11. Conclusion

The Guest House Management System provides a centralized platform for managing guest house activities.

It simplifies administrative operations, improves communication between administrators and users, and makes daily guest house services easier to manage.

The application demonstrates the use of React.js, Context API, React Router, and browser storage to develop a functional web-based management system.

---

**Project Name:** Guest House Management System

**Application Type:** Web Application

**Frontend:** React.js

**State Management:** React Context API

**Storage:** LocalStorage and SessionStorage
