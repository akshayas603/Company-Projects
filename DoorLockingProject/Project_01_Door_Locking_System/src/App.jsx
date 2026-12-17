
import { useState } from "react";
import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import Employees from "./pages/Employees";
import AccessHistory from "./pages/AccessHistory";

import {
    getEmployees,
    saveEmployees,
    getAccessHistory,
    createAccessRecord
} from "./services/employeeService";

import "./App.css";

function App() {
    const [employees, setEmployees] = useState(() => getEmployees());

    const [accessHistory, setAccessHistory] = useState(() =>
        getAccessHistory()
    );

    // Add employee
    const handleAddEmployee = (newEmployee) => {
        const updatedEmployees = [...employees, newEmployee];

        const saved = saveEmployees(updatedEmployees);

        if (!saved) return false;

        setEmployees(updatedEmployees);
        return true;
    };

    // Update employee
    const handleUpdateEmployee = (updatedEmployee) => {
        const updatedEmployees = employees.map((employee) =>
            employee.id === updatedEmployee.id
                ? updatedEmployee
                : employee
        );

        const saved = saveEmployees(updatedEmployees);

        if (!saved) return false;

        setEmployees(updatedEmployees);
        return true;
    };

    // Allow or deny employee permission
    const handleToggleAccess = (employeeId) => {
        const updatedEmployees = employees.map((employee) => {
            if (employee.id === employeeId) {
                return {
                    ...employee,
                    accessStatus:
                        employee.accessStatus === "ALLOWED"
                            ? "NOT_ALLOWED"
                            : "ALLOWED"
                };
            }

            return employee;
        });

        const saved = saveEmployees(updatedEmployees);

        if (!saved) return false;

        setEmployees(updatedEmployees);
        return true;
    };

    // Simulate RFID access and record every attempt
    const handleSimulateAccess = (enteredEmployeeId, enteredRfid) => {
        const employeeId = enteredEmployeeId.trim().toLowerCase();
        const rfid = enteredRfid.trim().toLowerCase();

        const employee = employees.find(
            (item) =>
                item.employeeId.toLowerCase() === employeeId
        );

        let recordEmployee;
        let result;
        let reason;

        if (!employeeId || !rfid) {
            return {
                success: false,
                allowed: false,
                message: "Please enter both Employee ID and RFID Number."
            };
        }

        // Unknown Employee ID
        if (!employee) {
            recordEmployee = {
                employeeId: enteredEmployeeId.trim(),
                employeeName: "Unknown Employee",
                department: "—",
                deviceId: "—",
                deviceName: "Unknown Device"
            };

            result = "DENIED";
            reason = "Employee ID not found";
        }

        // Incorrect RFID
        else if (
            employee.rfidNumber.trim().toLowerCase() !== rfid
        ) {
            recordEmployee = employee;

            result = "DENIED";
            reason = "RFID number does not match";
        }

        // Employee permission denied
        else if (employee.accessStatus !== "ALLOWED") {
            recordEmployee = employee;

            result = "DENIED";
            reason = "Employee access permission is denied";
        }

        // Access granted
        else {
            recordEmployee = employee;

            result = "ALLOWED";
            reason = "Valid RFID and access permission granted";
        }

        const record = createAccessRecord(
            recordEmployee,
            result,
            reason,
            enteredRfid.trim()
        );

        if (!record) {
            return {
                success: false,
                allowed: false,
                message: "Unable to save access history. Please try again."
            };
        }

        setAccessHistory((previousHistory) => [
            record,
            ...previousHistory
        ]);

        return {
            success: true,
            allowed: result === "ALLOWED",
            message:
                result === "ALLOWED"
                    ? "Access Granted! Welcome."
                    : `Access Denied: ${reason}`
        };
    };

    return (
        <BrowserRouter>
            <div className="app-container">
                <Sidebar />

                <div className="main-section">
                    <Navbar />

                    <main className="page-content">
                        <Routes>
                            <Route
                                path="/"
                                element={<Navigate to="/dashboard" replace />}
                            />

                            <Route
                                path="/dashboard"
                                element={
                                    <Dashboard employees={employees} />
                                }
                            />

                            <Route
                                path="/employees"
                                element={
                                    <Employees
                                        employees={employees}
                                        onAddEmployee={handleAddEmployee}
                                        onUpdateEmployee={handleUpdateEmployee}
                                        onToggleAccess={handleToggleAccess}
                                    />
                                }
                            />

                            <Route
                                path="/access-history"
                                element={
                                    <AccessHistory
                                        history={accessHistory}
                                        onSimulateAccess={handleSimulateAccess}
                                    />
                                }
                            />

                            <Route
                                path="*"
                                element={<Navigate to="/dashboard" replace />}
                            />
                        </Routes>
                    </main>
                </div>
            </div>
        </BrowserRouter>
    );
}

export default App;
