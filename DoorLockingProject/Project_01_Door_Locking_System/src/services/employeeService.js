
const STORAGE_KEY = "doorSecureEmployees";
const HISTORY_STORAGE_KEY = "doorSecureAccessHistory";

const initialEmployees = [
    {
        id: "1",
        employeeName: "Akshaya S",
        employeeId: "EMP001",
        department: "IT",
        rfidNumber: "RFID1001",
        deviceId: "DEV001",
        deviceName: "Main Entrance",
        accessStatus: "ALLOWED"
    },
    {
        id: "2",
        employeeName: "Arun Kumar",
        employeeId: "EMP002",
        department: "HR",
        rfidNumber: "RFID1002",
        deviceId: "DEV002",
        deviceName: "Office Entrance",
        accessStatus: "NOT_ALLOWED"
    },
    {
        id: "3",
        employeeName: "Priya Sharma",
        employeeId: "EMP003",
        department: "Finance",
        rfidNumber: "RFID1003",
        deviceId: "DEV001",
        deviceName: "Main Entrance",
        accessStatus: "ALLOWED"
    },
    {
        id: "4",
        employeeName: "Rahul Kumar",
        employeeId: "EMP004",
        department: "IT",
        rfidNumber: "RFID1004",
        deviceId: "DEV003",
        deviceName: "Back Entrance",
        accessStatus: "ALLOWED"
    },
    {
        id: "5",
        employeeName: "Divya Raj",
        employeeId: "EMP005",
        department: "Marketing",
        rfidNumber: "RFID1005",
        deviceId: "DEV002",
        deviceName: "Office Entrance",
        accessStatus: "NOT_ALLOWED"
    },
    {
        id: "6",
        employeeName: "Karthik S",
        employeeId: "EMP006",
        department: "Operations",
        rfidNumber: "RFID1006",
        deviceId: "DEV001",
        deviceName: "Main Entrance",
        accessStatus: "ALLOWED"
    }
];

// Employee functions
export const getEmployees = () => {
    try {
        const storedEmployees = localStorage.getItem(STORAGE_KEY);

        if (storedEmployees !== null) {
            const parsedEmployees = JSON.parse(storedEmployees);
            return Array.isArray(parsedEmployees) ? parsedEmployees : initialEmployees;
        }

        localStorage.setItem(STORAGE_KEY, JSON.stringify(initialEmployees));
        return initialEmployees;
    } catch (error) {
        console.error("Error loading employees:", error);
        return initialEmployees;
    }
};

export const saveEmployees = (employees) => {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(employees));
        return true;
    } catch (error) {
        console.error("Error saving employees:", error);
        return false;
    }
};

// Access history functions
export const getAccessHistory = () => {
    try {
        const storedHistory = localStorage.getItem(HISTORY_STORAGE_KEY);

        if (!storedHistory) {
            return [];
        }

        const parsedHistory = JSON.parse(storedHistory);
        return Array.isArray(parsedHistory) ? parsedHistory : [];
    } catch (error) {
        console.error("Error loading access history:", error);
        return [];
    }
};

export const saveAccessHistory = (history) => {
    try {
        localStorage.setItem(
            HISTORY_STORAGE_KEY,
            JSON.stringify(history)
        );

        return true;
    } catch (error) {
        console.error("Error saving access history:", error);
        return false;
    }
};

export const createAccessRecord = (
    employee,
    result,
    reason,
    attemptedRfid
) => {
    const history = getAccessHistory();

    const record = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        employeeId: employee.employeeId || "Unknown",
        employeeName: employee.employeeName || "Unknown Employee",
        department: employee.department || "—",
        rfidNumber: attemptedRfid || "—",
        deviceId: employee.deviceId || "—",
        deviceName: employee.deviceName || "Unknown Device",
        accessResult: result,
        reason,
        dateTime: new Date().toISOString()
    };

    const updatedHistory = [record, ...history];

    if (!saveAccessHistory(updatedHistory)) {
        return null;
    }

    return record;
};
