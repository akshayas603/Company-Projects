
import { useMemo, useState } from "react";
import {
  WashingMachine,
  Play,
  Square,
  Clock,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  History,
  User
} from "lucide-react";

import { useGuestHouse } from "../../context/GuestHouseContext";
import "../../styles/UserWashingMachine.css";

function UserWashingMachine() {
  const {
    data,
    currentUser,
    startMachine,
    releaseMachine
  } = useGuestHouse();

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");
  const [loading, setLoading] = useState(false);

  const machine = data?.washingMachine || {
    status: "Available",
    currentUserId: null,
    startedAt: null
  };

  const users = data?.users || [];
  const history = data?.washingHistory || [];

  const isInUse = machine.status === "In Use";

  const currentMachineUser = users.find(
    (user) =>
      String(user.id) === String(machine.currentUserId)
  );

  const isCurrentUserUsingMachine =
    isInUse &&
    String(machine.currentUserId) === String(currentUser?.id);

  const sortedHistory = useMemo(() => {
    return [...history].sort(
      (a, b) =>
        new Date(b.startedAt || 0) -
        new Date(a.startedAt || 0)
    );
  }, [history]);

  const totalSessions =
    history.length + (isInUse ? 1 : 0);

  const completedSessions = history.filter(
    (session) => session.releasedAt
  ).length;

  const showMessage = (text, type = "success") => {
    setMessage(text);
    setMessageType(type);
  };

  const formatDateTime = (value) => {
    if (!value) return "—";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return "—";

    return date.toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  const getDuration = (startedAt, releasedAt) => {
    if (!startedAt) return "—";

    const start = new Date(startedAt).getTime();
    const end = releasedAt
      ? new Date(releasedAt).getTime()
      : Date.now();

    if (Number.isNaN(start) || Number.isNaN(end)) {
      return "—";
    }

    const minutes = Math.max(
      0,
      Math.floor((end - start) / 60000)
    );

    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;

    if (hours > 0) {
      return `${hours} hr ${remainingMinutes} min`;
    }

    return `${remainingMinutes} min`;
  };

  const handleStartMachine = () => {
    if (!currentUser?.id) {
      showMessage("Please log in again to use the machine.", "error");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const result = startMachine(currentUser.id);

      if (result?.success) {
        showMessage(
          result.message || "Washing machine started successfully."
        );
      } else {
        showMessage(
          result?.message || "The machine is currently unavailable.",
          "error"
        );
      }
    } catch (error) {
      showMessage(
        error.message || "Unable to start the washing machine.",
        "error"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleReleaseMachine = () => {
    if (!currentUser?.id) {
      showMessage("Please log in again.", "error");
      return;
    }

    if (!isCurrentUserUsingMachine) {
      showMessage(
        "Only the current user can release this machine.",
        "error"
      );
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const result = releaseMachine(currentUser.id);

      if (result?.success) {
        showMessage(
          result.message || "Washing machine released successfully."
        );
      } else {
        showMessage(
          result?.message || "Unable to release the machine.",
          "error"
        );
      }
    } catch (error) {
      showMessage(
        error.message || "Unable to release the washing machine.",
        "error"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="user-washing-page">
      <div className="washing-page-heading">
        <div>
          <span className="washing-eyebrow">USER SERVICES</span>
          <h1>Washing Machine</h1>
          <p>
            Check availability and manage your washing machine session.
          </p>
        </div>

        <div className="washing-heading-icon">
          <WashingMachine size={30} />
        </div>
      </div>

      {message && (
        <div className={`washing-message ${messageType}`}>
          {messageType === "success" ? (
            <CheckCircle2 size={18} />
          ) : (
            <AlertCircle size={18} />
          )}

          <span>{message}</span>

          <button
            type="button"
            onClick={() => setMessage("")}
            aria-label="Dismiss message"
          >
            ×
          </button>
        </div>
      )}

      <div className="washing-summary-grid">
        <div className="washing-summary-card">
          <div className="washing-summary-icon blue">
            <WashingMachine size={22} />
          </div>
          <div>
            <p>Machine Status</p>
            <h2>{isInUse ? "In Use" : "Available"}</h2>
          </div>
        </div>

        <div className="washing-summary-card">
          <div className="washing-summary-icon purple">
            <History size={22} />
          </div>
          <div>
            <p>Total Sessions</p>
            <h2>{totalSessions}</h2>
          </div>
        </div>

        <div className="washing-summary-card">
          <div className="washing-summary-icon green">
            <CheckCircle2 size={22} />
          </div>
          <div>
            <p>Completed Sessions</p>
            <h2>{completedSessions}</h2>
          </div>
        </div>
      </div>

      <section className="washing-current-card">
        <div className="washing-current-header">
          <div>
            <span className="washing-section-label">
              CURRENT MACHINE STATUS
            </span>
            <h2>Shared Washing Machine</h2>
          </div>

          <span
            className={
              isInUse
                ? "washing-status-badge in-use"
                : "washing-status-badge available"
            }
          >
            <span />
            {isInUse ? "In Use" : "Available"}
          </span>
        </div>

        <div className="washing-machine-content">
          <div
            className={`washing-machine-illustration ${
              isInUse ? "machine-running" : ""
            }`}
          >
            <WashingMachine size={70} strokeWidth={1.5} />
          </div>

          <div className="washing-machine-details">
            {isInUse ? (
              <>
                <h3>
                  {isCurrentUserUsingMachine
                    ? "You are currently using the machine"
                    : "Machine is being used"}
                </h3>

                <p>
                  The washing machine is not available for another session.
                </p>

                <div className="washing-detail-row">
                  <User size={16} />
                  <span>
                    Current user:{" "}
                    <strong>
                      {currentMachineUser?.name || "Unknown user"}
                    </strong>
                  </span>
                </div>

                <div className="washing-detail-row">
                  <Clock size={16} />
                  <span>
                    Started at:{" "}
                    <strong>
                      {formatDateTime(machine.startedAt)}
                    </strong>
                  </span>
                </div>

                <div className="washing-detail-row">
                  <Clock size={16} />
                  <span>
                    Duration:{" "}
                    <strong>
                      {getDuration(machine.startedAt)}
                    </strong>
                  </span>
                </div>
              </>
            ) : (
              <>
                <h3>The machine is ready to use</h3>
                <p>
                  No active washing session is currently running.
                </p>
                <div className="washing-detail-row available-detail">
                  <CheckCircle2 size={16} />
                  <span>You can start a new session.</span>
                </div>
              </>
            )}
          </div>
        </div>

        <div className="washing-action-area">
          {!isInUse ? (
            <button
              type="button"
              className="washing-start-button"
              onClick={handleStartMachine}
              disabled={loading}
            >
              <Play size={17} />
              {loading ? "Starting..." : "Start Using Machine"}
            </button>
          ) : isCurrentUserUsingMachine ? (
            <button
              type="button"
              className="washing-release-button"
              onClick={handleReleaseMachine}
              disabled={loading}
            >
              <Square size={16} />
              {loading ? "Releasing..." : "Release Machine"}
            </button>
          ) : (
            <div className="washing-unavailable-note">
              <AlertCircle size={17} />
              Another user is using the machine. Please wait until it is
              released.
            </div>
          )}
        </div>
      </section>

      <section className="washing-guidelines">
        <div className="washing-guideline-icon">
          <AlertCircle size={21} />
        </div>

        <div>
          <h3>Usage Guidelines</h3>
          <ul>
            <li>Check machine availability before starting.</li>
            <li>Only one user can use the machine at a time.</li>
            <li>Release the machine after completing your washing.</li>
            <li>Do not start another session while a session is active.</li>
            <li>All completed sessions are recorded in usage history.</li>
          </ul>
        </div>
      </section>

      <section className="washing-history-section">
        <div className="washing-history-heading">
          <div>
            <h2>Washing Machine History</h2>
            <p>Previous machine usage records</p>
          </div>

          <History size={22} />
        </div>

        {sortedHistory.length === 0 ? (
          <div className="washing-empty-state">
            <History size={35} />
            <h3>No usage history available</h3>
            <p>
              Completed washing machine sessions will appear here.
            </p>
          </div>
        ) : (
          <div className="washing-table-wrapper">
            <table className="washing-history-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>User</th>
                  <th>Started At</th>
                  <th>Released At</th>
                  <th>Duration</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {sortedHistory.map((session, index) => {
                  const sessionUser = users.find(
                    (user) =>
                      String(user.id) === String(session.userId)
                  );

                  return (
                    <tr key={session.id ?? index}>
                      <td>{index + 1}</td>

                      <td>
                        <div className="washing-user-cell">
                          <div className="washing-user-avatar">
                            {(sessionUser?.name || "U")
                              .charAt(0)
                              .toUpperCase()}
                          </div>
                          {sessionUser?.name || "Unknown user"}
                        </div>
                      </td>

                      <td>{formatDateTime(session.startedAt)}</td>
                      <td>{formatDateTime(session.releasedAt)}</td>
                      <td>
                        {getDuration(
                          session.startedAt,
                          session.releasedAt
                        )}
                      </td>

                      <td>
                        <span className="history-completed-badge">
                          Completed
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <div className="washing-refresh-note">
        <RefreshCw size={15} />
        Machine status is shared with the Admin Panel and other users.
      </div>
    </div>
  );
}

export default UserWashingMachine;
