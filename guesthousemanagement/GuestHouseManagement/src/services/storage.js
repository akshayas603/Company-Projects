
const STORAGE_KEY = "guest_house_management_data";

// Default application data
const initialData = {
  users: [
    {
      id: 1,
      name: "Akshaya",
      employeeId: "EMP001",
      department: "IT",
      email: "akshaya@gmail.com",
      mobile: "9876543210",
      password: "user123",
      role: "USER",
      status: "Active",
    },
    {
      id: 2,
      name: "Arun Kumar",
      employeeId: "EMP002",
      department: "HR",
      email: "arun@gmail.com",
      mobile: "9876543211",
      password: "user123",
      role: "USER",
      status: "Active",
    },
    {
      id: 3,
      name: "Admin",
      employeeId: "ADM001",
      department: "Administration",
      email: "admin@gmail.com",
      mobile: "9876543212",
      password: "admin123",
      role: "ADMIN",
      status: "Active",
    },
  ],

  beds: [
    { id: 1, bedNumber: "B-101", status: "Occupied", occupantId: 1 },
    { id: 2, bedNumber: "B-102", status: "Available", occupantId: null },
    { id: 3, bedNumber: "B-103", status: "Occupied", occupantId: 2 },
    { id: 4, bedNumber: "B-104", status: "Available", occupantId: null },
    { id: 5, bedNumber: "B-105", status: "Available", occupantId: null },
    { id: 6, bedNumber: "B-106", status: "Available", occupantId: null },
  ],

  cleaningSchedules: [
    {
      id: 1,
      assignedUserId: 1,
      date: "2026-12-19",
      status: "Scheduled",
      description: "Weekly kitchen cleaning",
      requestDate: "",
      photo: "",
      completedAt: "",
      completionNotes: "",
      verificationNotes: "",
    },
  ],

  washingMachine: {
    status: "Available",
    currentUserId: null,
    startedAt: null,
  },

  washingHistory: [],

  issues: [
    {
      id: 1,
      userId: 1,
      category: "Electrical",
      title: "Light not working",
      description: "The light in the common room is not working.",
      photo: "",
      reportedAt: "2026-12-16T10:30:00",
      status: "Submitted",
      hrResponse: "",
      forwardedAt: "",
      resolvedAt: "",
    },
  ],

  guestHouse: {
    name: "Nissi Employee Guest House",
    address: "Chennai, Tamil Nadu, India",
    locationDetails:
      "Employee accommodation facility near the company premises.",
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Chennai+Tamil+Nadu",
  },
};

// Create a fresh copy of default data.
function createDefaultData() {
  return JSON.parse(JSON.stringify(initialData));
}

// Merge saved data with defaults.
// This supports older saved data when new fields are introduced.
function normalizeStoredData(savedData) {
  const defaults = createDefaultData();

  if (!savedData || typeof savedData !== "object" || Array.isArray(savedData)) {
    return defaults;
  }

  const normalized = {
    ...defaults,
    ...savedData,

    users: Array.isArray(savedData.users)
      ? savedData.users
      : defaults.users,

    beds: Array.isArray(savedData.beds)
      ? savedData.beds
      : defaults.beds,

    cleaningSchedules: Array.isArray(savedData.cleaningSchedules)
      ? savedData.cleaningSchedules
      : defaults.cleaningSchedules,

    washingHistory: Array.isArray(savedData.washingHistory)
      ? savedData.washingHistory
      : defaults.washingHistory,

    issues: Array.isArray(savedData.issues)
      ? savedData.issues.map((issue) => ({
          ...issue,
          reportedById:
            issue.reportedById ?? issue.userId ?? null,
          hrResponse: issue.hrResponse || "",
          forwardedAt: issue.forwardedAt || "",
          resolvedAt: issue.resolvedAt || "",
        }))
      : defaults.issues,

    washingMachine: {
      ...defaults.washingMachine,
      ...(savedData.washingMachine || {}),
    },

    guestHouse: {
      ...defaults.guestHouse,
      ...(savedData.guestHouse || {}),
    },
  };

  return normalized;
}

// Get application data from LocalStorage.
export function getInitialData() {
  try {
    const savedData = localStorage.getItem(STORAGE_KEY);

    if (savedData) {
      try {
        const parsedData = JSON.parse(savedData);
        const normalizedData = normalizeStoredData(parsedData);

        // Save normalized data so missing fields are restored.
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify(normalizedData)
        );

        return normalizedData;
      } catch (error) {
        console.error(
          "Saved data is corrupted. Loading default data:",
          error
        );
      }
    }

    const defaults = createDefaultData();

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(defaults)
    );

    return defaults;
  } catch (error) {
    console.error("Unable to access LocalStorage:", error);

    return createDefaultData();
  }
}

// Save application data.
export function saveData(data) {
  try {
    const normalizedData = normalizeStoredData(data);

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(normalizedData)
    );

    return true;
  } catch (error) {
    console.error("Unable to save application data:", error);

    throw new Error(
      "Unable to save data. Please check browser storage."
    );
  }
}

// Reset application data to the original demo records.
export function resetData() {
  const defaults = createDefaultData();

  saveData(defaults);

  return defaults;
}

// Get the currently stored application data.
export function getStoredData() {
  return getInitialData();
}
