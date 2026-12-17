
import { useMemo, useState } from "react";

import {
  WashingMachine,
  Activity,
  Clock,
  CheckCircle2,
  Users,
  Search,
  RefreshCw,
  CalendarDays,
  UserRound,
  Timer,
  AlertCircle
} from "lucide-react";

import { useGuestHouse } from "../../context/GuestHouseContext";
import "../../styles/AdminWashingMachine.css";

function AdminWashingMachine() {
  const { data } = useGuestHouse();

  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");

  // Get washing machine information
  const machine = data?.washingMachine || {
    status: "Available",
    currentUserId: null,
    startedAt: null
  };

  // Get washing history
  const history = useMemo(() => {
    return [...(data?.washingHistory || [])].sort(
      (a, b) =>
        new Date(b.startedAt || 0) -
        new Date(a.startedAt || 0)
    );
  }, [data?.washingHistory]);

  // Find employee name using user ID
  const getUserName = (userId) => {
    if (!userId) return "Unknown User";

    const user = data?.users?.find(
      (user) => String(user.id) === String(userId)
    );

    return user ? user.name : "Unknown User";
  };

  // Format date
  const formatDate = (dateValue) => {
    if (!dateValue) return "—";

    const date = new Date(dateValue);

    if (Number.isNaN(date.getTime())) return "—";

    return date.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
  };

  // Format time
  const formatTime = (dateValue) => {
    if (!dateValue) return "—";

    const date = new Date(dateValue);

    if (Number.isNaN(date.getTime())) return "—";

    return date.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  // Format date and time
  const formatDateTime = (dateValue) => {
    if (!dateValue) return "—";

    return `${formatDate(dateValue)} at ${formatTime(dateValue)}`;
  };

  // Calculate duration
  const getDuration = (startValue, endValue = new Date()) => {
    if (!startValue) return "—";

    const start = new Date(startValue);
    const end = new Date(endValue);

    if (
      Number.isNaN(start.getTime()) ||
      Number.isNaN(end.getTime())
    ) {
      return "—";
    }

    const difference = Math.max(0, end - start);

    const totalMinutes = Math.floor(
      difference / (1000 * 60)
    );

    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;

    if (hours > 0) {
      return `${hours} hr ${minutes} min`;
    }

    return `${minutes} min`;
  };

  // Washing machine statistics
  const totalSessions =
    history.length + (machine.status === "In Use" ? 1 : 0);

  const completedSessions = history.filter(
    (session) =>
      session.releasedAt !== null &&
      session.releasedAt !== undefined
  ).length;

  const activeSessions =
    machine.status === "In Use" ? 1 : 0;

  // Search and filter washing history
  const filteredHistory = history.filter((session) => {
    const userName = getUserName(session.userId);

    const searchMatch =
      userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      String(session.userId || "").includes(searchTerm);

    const statusMatch =
      filterStatus === "All" ||
      (filterStatus === "Completed" && session.releasedAt) ||
      (filterStatus === "Active" && !session.releasedAt);

    return searchMatch && statusMatch;
  });

  const isMachineInUse = machine.status === "In Use";

  return (
    <div className="washing-page">

      {/* Page Heading */}
      <div className="washing-page-heading">
        <div>
          <h1>Washing Machine Management</h1>
          <p>
            Monitor washing machine availability, employee usage
            and machine history.
          </p>
        </div>

        <div className="washing-live-indicator">
          <span className="live-dot"></span>
          Live Status
        </div>
      </div>

      {/* Current Machine Status */}
      <div className="washing-current-card">

        <div className="washing-current-left">
          <div className="washing-machine-icon">
            <WashingMachine size={32} />
          </div>

          <div>
            <span className="washing-label">
              CURRENT MACHINE STATUS
            </span>

            <h2>
              {machine.status || "Available"}
            </h2>

            <p>
              {isMachineInUse
                ? "The washing machine is currently being used."
                : "The washing machine is ready for use."}
            </p>
          </div>
        </div>

        <span
          className={`washing-status-badge ${
            isMachineInUse ? "in-use" : "available"
          }`}
        >
          <span></span>
          {machine.status || "Available"}
        </span>
      </div>

      {/* Current Usage Details */}
      {isMachineInUse && (
        <div className="washing-active-details">

          <div className="washing-active-heading">
            <Activity size={20} />
            <h3>Current Usage Details</h3>
          </div>

          <div className="washing-active-grid">

            <div className="washing-detail-item">
              <UserRound size={20} />

              <div>
                <span>Currently Used By</span>
                <strong>
                  {getUserName(machine.currentUserId)}
                </strong>
              </div>
            </div>

            <div className="washing-detail-item">
              <CalendarDays size={20} />

              <div>
                <span>Started At</span>
                <strong>
                  {formatDateTime(machine.startedAt)}
                </strong>
              </div>
            </div>

            <div className="washing-detail-item">
              <Timer size={20} />

              <div>
                <span>Usage Duration</span>
                <strong>
                  {getDuration(machine.startedAt)}
                </strong>
              </div>
            </div>

          </div>
        </div>
      )}

      {!isMachineInUse && (
        <div className="washing-available-message">
          <CheckCircle2 size={20} />
          <div>
            <strong>Machine is available</strong>
            <p>
              No employee is currently using the washing machine.
            </p>
          </div>
        </div>
      )}

      {/* Statistics */}
      <div className="washing-stats-grid">

        <div className="washing-stat-card">
          <div className="washing-stat-icon blue">
            <Activity size={23} />
          </div>

          <div>
            <p>Total Sessions</p>
            <h2>{totalSessions}</h2>
            <span>All usage sessions</span>
          </div>
        </div>

        <div className="washing-stat-card">
          <div className="washing-stat-icon green">
            <CheckCircle2 size={23} />
          </div>

          <div>
            <p>Completed Sessions</p>
            <h2>{completedSessions}</h2>
            <span>Released sessions</span>
          </div>
        </div>

        <div className="washing-stat-card">
          <div className="washing-stat-icon orange">
            <Clock size={23} />
          </div>

          <div>
            <p>Active Sessions</p>
            <h2>{activeSessions}</h2>
            <span>Currently in progress</span>
          </div>
        </div>

        <div className="washing-stat-card">
          <div className="washing-stat-icon purple">
            <Users size={23} />
          </div>

          <div>
            <p>Employees Used</p>
            <h2>
              {
                new Set(
                  history.map((session) => session.userId)
                ).size +
                (
                  isMachineInUse &&
                  !history.some(
                    (session) =>
                      String(session.userId) ===
                      String(machine.currentUserId)
                  )
                    ? 1
                    : 0
                )
              }
            </h2>
            <span>Unique employees</span>
          </div>
        </div>

      </div>

      {/* Washing History */}
      <div className="washing-history-card">

        <div className="washing-history-heading">
          <div>
            <h2>Washing Machine History</h2>
            <p>
              View employee usage and completed washing sessions.
            </p>
          </div>

          <div className="washing-history-count">
            {filteredHistory.length} Records
          </div>
        </div>

        {/* Search and Filter */}
        <div className="washing-toolbar">

          <div className="washing-search">
            <Search size={19} />

            <input
              type="text"
              placeholder="Search employee name or ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="All">All Sessions</option>
            <option value="Completed">Completed</option>
            <option value="Active">Active</option>
          </select>
        </div>

        {/* History Table */}
        <div className="washing-table-wrapper">
          <table className="washing-table">

            <thead>
              <tr>
                <th>Employee</th>
                <th>Start Date</th>
                <th>Start Time</th>
                <th>Release Time</th>
                <th>Duration</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredHistory.length > 0 ? (
                filteredHistory.map((session) => (
                  <tr key={session.id}>

                    <td>
                      <div className="washing-employee-cell">
                        <div className="washing-employee-avatar">
                          {getUserName(session.userId)
                            .charAt(0)
                            .toUpperCase()}
                        </div>

                        <div>
                          <strong>
                            {getUserName(session.userId)}
                          </strong>

                          <span>
                            Employee ID: {session.userId || "—"}
                          </span>
                        </div>
                      </div>
                    </td>

                    <td>{formatDate(session.startedAt)}</td>

                    <td>{formatTime(session.startedAt)}</td>

                    <td>{formatTime(session.releasedAt)}</td>

                    <td>
                      {getDuration(
                        session.startedAt,
                        session.releasedAt || new Date()
                      )}
                    </td>

                    <td>
                      <span
                        className={`washing-history-status ${
                          session.releasedAt
                            ? "completed"
                            : "active"
                        }`}
                      >
                        {session.releasedAt
                          ? "Completed"
                          : "Active"}
                      </span>
                    </td>

                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6">
                    <div className="washing-empty-state">

                      {searchTerm || filterStatus !== "All" ? (
                        <>
                          <Search size={32} />
                          <h3>No matching records</h3>
                          <p>
                            Try changing your search or filter.
                          </p>
                        </>
                      ) : (
                        <>
                          <AlertCircle size={32} />
                          <h3>No washing history available</h3>
                          <p>
                            Washing machine usage records will
                            appear here after employees release
                            the machine.
                          </p>
                        </>
                      )}

                    </div>
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>

        {/* Footer */}
        <div className="washing-history-footer">
          <span>
            Showing {filteredHistory.length} of {history.length} records
          </span>

          <button
            type="button"
            onClick={() => {
              setSearchTerm("");
              setFilterStatus("All");
            }}
          >
            <RefreshCw size={16} />
            Reset Filters
          </button>
        </div>

      </div>

    </div>
  );
}

export default AdminWashingMachine;
