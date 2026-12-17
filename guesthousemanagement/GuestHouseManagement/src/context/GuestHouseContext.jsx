
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

import {
  getInitialData,
  saveData,
} from "../services/storage";

const GuestHouseContext = createContext(null);

const STORAGE_KEY = "guest_house_management_data";

// Ensure application data always has the required structure.
function normalizeData(initialData) {
  const data =
    initialData && typeof initialData === "object"
      ? initialData
      : {};

  return {
    ...data,
    users: Array.isArray(data.users) ? data.users : [],
    cleaningSchedules: Array.isArray(data.cleaningSchedules)
      ? data.cleaningSchedules
      : [],
    beds: Array.isArray(data.beds) ? data.beds : [],
    issues: Array.isArray(data.issues) ? data.issues : [],
    washingHistory: Array.isArray(data.washingHistory)
      ? data.washingHistory
      : [],
    washingMachine: {
      status: "Available",
      currentUserId: null,
      startedAt: null,
      ...(data.washingMachine || {}),
    },
    guestHouse: data.guestHouse || {},
  };
}

export function GuestHouseProvider({ children }) {
  const [data, setData] = useState(() => {
    try {
      return normalizeData(getInitialData());
    } catch (error) {
      console.error("Unable to load application data:", error);
      return normalizeData({});
    }
  });

  const [currentUser, setCurrentUser] = useState(() => {
    try {
      return JSON.parse(
        sessionStorage.getItem("guestHouseUser")
      ) || null;
    } catch {
      return null;
    }
  });

  // Prevent repeated washer-start actions in the same tab.
  const machineStartLock = useRef(false);

  // Save application data whenever it changes.
  useEffect(() => {
    try {
      saveData(data);
    } catch (error) {
      console.error("Unable to save application data:", error);
    }
  }, [data]);

  // Synchronize changes made in another browser tab.
  useEffect(() => {
    const handleStorage = (event) => {
      if (event.key === STORAGE_KEY) {
        if (event.newValue) {
          try {
            const updatedData = JSON.parse(event.newValue);
            setData(normalizeData(updatedData));
          } catch (error) {
            console.error(
              "Storage synchronization failed:",
              error
            );
          }
        } else {
          try {
            setData(normalizeData(getInitialData()));
          } catch (error) {
            console.error(
              "Unable to reload application data:",
              error
            );
          }
        }
      }
    };

    window.addEventListener("storage", handleStorage);

    return () => {
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  // Release the local washer lock when the machine becomes available.
  useEffect(() => {
    if (data.washingMachine.status !== "In Use") {
      machineStartLock.current = false;
    }
  }, [data.washingMachine.status]);

  // Common data update function.
  const updateData = (updater) => {
    setData((previous) => {
      const updated =
        typeof updater === "function"
          ? updater(previous)
          : updater;

      return normalizeData(updated);
    });
  };

  // LOGIN
  const login = (email, password) => {
    const normalizedEmail = String(email || "")
      .trim()
      .toLowerCase();

    const user = data.users.find(
      (item) =>
        String(item.email || "").trim().toLowerCase() ===
          normalizedEmail &&
        item.password === password &&
        item.status === "Active"
    );

    if (!user) {
      return {
        success: false,
        message: "Invalid email, password or inactive account.",
      };
    }

    const loggedInUser = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      employeeId: user.employeeId,
    };

    try {
      sessionStorage.setItem(
        "guestHouseUser",
        JSON.stringify(loggedInUser)
      );

      setCurrentUser(loggedInUser);

      return {
        success: true,
        user: loggedInUser,
      };
    } catch (error) {
      console.error("Unable to save login session:", error);

      return {
        success: false,
        message: "Unable to create login session.",
      };
    }
  };

  // LOGOUT
  const logout = () => {
    setCurrentUser(null);

    try {
      sessionStorage.removeItem("guestHouseUser");
    } catch (error) {
      console.error("Unable to clear login session:", error);
    }
  };

  // USER MANAGEMENT
  const addUser = (user) => {
    const email = String(user.email || "").trim().toLowerCase();

    const existingUser = data.users.some(
      (item) =>
        String(item.email || "").trim().toLowerCase() === email
    );

    if (existingUser) {
      return {
        success: false,
        message: "An account with this email already exists.",
      };
    }

    updateData((prev) => ({
      ...prev,
      users: [
        ...prev.users,
        {
          ...user,
          id: Date.now(),
          role: "USER",
        },
      ],
    }));

    return {
      success: true,
      message: "User added successfully.",
    };
  };

  const editUser = (id, updatedUser) => {
    updateData((prev) => ({
      ...prev,
      users: prev.users.map((user) =>
        user.id === id
          ? { ...user, ...updatedUser }
          : user
      ),
    }));

    return {
      success: true,
      message: "User updated successfully.",
    };
  };

  const toggleUserStatus = (id) => {
    updateData((prev) => ({
      ...prev,
      users: prev.users.map((user) =>
        user.id === id
          ? {
              ...user,
              status:
                user.status === "Active" ? "Inactive" : "Active",
            }
          : user
      ),
    }));
  };

  // CLEANING SCHEDULE
  const addCleaningSchedule = (schedule) => {
    const newSchedule = {
      ...schedule,
      id: Date.now(),
      status: schedule.status || "In Progress",
      photo: schedule.photo || "",
      completedAt: schedule.completedAt || "",
      completionNotes: schedule.completionNotes || "",
      verificationNotes: schedule.verificationNotes || "",
    };

    updateData((prev) => ({
      ...prev,
      cleaningSchedules: [
        ...prev.cleaningSchedules,
        newSchedule,
      ],
    }));

    return {
      success: true,
      message: "Cleaning schedule created successfully.",
    };
  };

  const updateCleaningSchedule = (id, updates) => {
    updateData((prev) => ({
      ...prev,
      cleaningSchedules: prev.cleaningSchedules.map((task) =>
        task.id === id
          ? { ...task, ...updates }
          : task
      ),
    }));

    return {
      success: true,
      message: "Cleaning schedule updated successfully.",
    };
  };

  const completeCleaning = (id, photo, notes) => {
    updateCleaningSchedule(id, {
      status: "Pending Verification",
      photo,
      completionNotes: notes,
      completedAt: new Date().toISOString(),
    });

    return {
      success: true,
      message: "Cleaning submitted for verification.",
    };
  };

  const verifyCleaning = (id, approved, notes = "") => {
    updateCleaningSchedule(id, {
      status: approved ? "Completed" : "In Progress",
      verificationNotes: notes,
    });

    return {
      success: true,
      message: approved
        ? "Cleaning task verified successfully."
        : "Cleaning task returned for correction.",
    };
  };

  // WASHING MACHINE
  const startMachine = (userId) => {
    if (!userId) {
      return {
        success: false,
        message: "Please log in before using the machine.",
      };
    }

    if (
      data.washingMachine.status === "In Use" ||
      machineStartLock.current
    ) {
      return {
        success: false,
        message: "The washing machine is already in use.",
      };
    }

    const userExists = data.users.some(
      (user) =>
        Number(user.id) === Number(userId) &&
        user.status === "Active" &&
        user.role === "USER"
    );

    if (!userExists) {
      return {
        success: false,
        message: "Active user not found.",
      };
    }

    machineStartLock.current = true;

    updateData((prev) => ({
      ...prev,
      washingMachine: {
        status: "In Use",
        currentUserId: userId,
        startedAt: new Date().toISOString(),
      },
    }));

    return {
      success: true,
      message: "Machine usage started.",
    };
  };

  const releaseMachine = (userId) => {
    const machine = data.washingMachine;

    if (
      machine.status !== "In Use" ||
      Number(machine.currentUserId) !== Number(userId)
    ) {
      return {
        success: false,
        message: "Only the current user can release the machine.",
      };
    }

    const historyEntry = {
      id: Date.now(),
      userId,
      startedAt: machine.startedAt,
      releasedAt: new Date().toISOString(),
    };

    updateData((prev) => ({
      ...prev,
      washingMachine: {
        status: "Available",
        currentUserId: null,
        startedAt: null,
      },
      washingHistory: [
        historyEntry,
        ...prev.washingHistory,
      ],
    }));

    return {
      success: true,
      message: "Machine released successfully.",
    };
  };

  // BED MANAGEMENT
  const addBed = (bedNumber) => {
    const normalizedBedNumber = String(bedNumber || "").trim();

    if (!normalizedBedNumber) {
      return {
        success: false,
        message: "Please enter a bed number.",
      };
    }

    const alreadyExists = data.beds.some(
      (bed) =>
        String(bed.bedNumber || "").toLowerCase() ===
        normalizedBedNumber.toLowerCase()
    );

    if (alreadyExists) {
      return {
        success: false,
        message: "Bed number already exists.",
      };
    }

    updateData((prev) => ({
      ...prev,
      beds: [
        ...prev.beds,
        {
          id: Date.now(),
          bedNumber: normalizedBedNumber,
          status: "Available",
          occupantId: null,
        },
      ],
    }));

    return {
      success: true,
      message: "Bed added successfully.",
    };
  };

  const assignBed = (bedId, userId) => {
    const selectedBed = data.beds.find(
      (bed) => Number(bed.id) === Number(bedId)
    );

    const selectedUser = data.users.find(
      (user) =>
        Number(user.id) === Number(userId) &&
        user.status === "Active" &&
        user.role === "USER"
    );

    const alreadyAssigned = data.beds.some(
      (bed) =>
        Number(bed.occupantId) === Number(userId) &&
        Number(bed.id) !== Number(bedId)
    );

    if (!selectedBed || selectedBed.status !== "Available") {
      return {
        success: false,
        message: "This bed is not available.",
      };
    }

    if (!selectedUser) {
      return {
        success: false,
        message: "Please select a valid active user.",
      };
    }

    if (alreadyAssigned) {
      return {
        success: false,
        message: "This user already has a bed.",
      };
    }

    updateData((prev) => ({
      ...prev,
      beds: prev.beds.map((bed) =>
        Number(bed.id) === Number(bedId)
          ? {
              ...bed,
              status: "Occupied",
              occupantId: Number(userId),
            }
          : bed
      ),
    }));

    return {
      success: true,
      message: "Bed assigned successfully.",
    };
  };

  const releaseBed = (bedId) => {
    const bedExists = data.beds.some(
      (bed) => Number(bed.id) === Number(bedId)
    );

    if (!bedExists) {
      return {
        success: false,
        message: "Bed not found.",
      };
    }

    updateData((prev) => ({
      ...prev,
      beds: prev.beds.map((bed) =>
        Number(bed.id) === Number(bedId)
          ? {
              ...bed,
              status: "Available",
              occupantId: null,
            }
          : bed
      ),
    }));

    return {
      success: true,
      message: "Bed released successfully.",
    };
  };

  // ISSUE REPORTING AND MANAGEMENT
  const addIssue = (issue) => {
    updateData((prev) => ({
      ...prev,
      issues: [
        {
          ...issue,
          id: Date.now(),
          reportedBy: currentUser?.name || issue.reportedBy || "",
          reportedById: currentUser?.id || issue.reportedById || null,
          status: "Submitted",
          reportedAt: new Date().toISOString(),
          hrResponse: "",
          forwardedAt: "",
          resolvedAt: "",
        },
        ...prev.issues,
      ],
    }));

    return {
      success: true,
      message: "Issue submitted successfully.",
    };
  };

  const updateIssue = (id, updates) => {
    updateData((prev) => ({
      ...prev,
      issues: prev.issues.map((issue) =>
        Number(issue.id) === Number(id)
          ? { ...issue, ...updates }
          : issue
      ),
    }));

    return {
      success: true,
      message: "Issue updated successfully.",
    };
  };

  const forwardIssueToHR = (id) => {
    updateIssue(id, {
      status: "Forwarded to HR",
      forwardedAt: new Date().toISOString(),
    });

    return {
      success: true,
      message: "Issue marked as forwarded to HR.",
    };
  };

  const addHRResponse = (id, response) => {
    if (!String(response || "").trim()) {
      return {
        success: false,
        message: "Please enter the HR response.",
      };
    }

    updateIssue(id, {
      hrResponse: String(response).trim(),
      hrResponseAt: new Date().toISOString(),
      status: "HR Responded",
    });

    return {
      success: true,
      message: "HR response recorded successfully.",
    };
  };

  const resolveIssue = (id, resolutionNotes = "") => {
    updateIssue(id, {
      status: "Resolved",
      resolutionNotes,
      resolvedAt: new Date().toISOString(),
    });

    return {
      success: true,
      message: "Issue resolved successfully.",
    };
  };

  const closeIssue = (id) => {
    updateIssue(id, {
      status: "Closed",
      closedAt: new Date().toISOString(),
    });

    return {
      success: true,
      message: "Issue closed successfully.",
    };
  };

  // GUEST HOUSE DETAILS
  const updateGuestHouse = (details) => {
    updateData((prev) => ({
      ...prev,
      guestHouse: {
        ...prev.guestHouse,
        ...details,
      },
    }));

    return {
      success: true,
      message: "Guest house details updated successfully.",
    };
  };

  // CONTEXT VALUE
  const value = {
    data,
    currentUser,
    updateData,

    login,
    logout,

    addUser,
    editUser,
    toggleUserStatus,

    addCleaningSchedule,
    updateCleaningSchedule,
    completeCleaning,
    verifyCleaning,

    startMachine,
    releaseMachine,

    addBed,
    assignBed,
    releaseBed,

    addIssue,
    updateIssue,
    forwardIssueToHR,
    addHRResponse,
    resolveIssue,
    closeIssue,

    updateGuestHouse,
  };

  return (
    <GuestHouseContext.Provider value={value}>
      {children}
    </GuestHouseContext.Provider>
  );
}

export function useGuestHouse() {
  const context = useContext(GuestHouseContext);

  if (!context) {
    throw new Error(
      "useGuestHouse must be used inside GuestHouseProvider"
    );
  }

  return context;
}
