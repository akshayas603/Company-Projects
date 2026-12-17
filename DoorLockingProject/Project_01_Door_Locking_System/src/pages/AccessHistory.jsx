
import { useMemo, useState } from "react";

import {
    History,
    CheckCircle,
    XCircle,
    Search,
    RefreshCw,
    DoorOpen,
    ShieldCheck,
    ShieldX
} from "lucide-react";

import "./AccessHistory.css";

function AccessHistory({ history = [], onSimulateAccess }) {
    const [employeeId, setEmployeeId] = useState("");
    const [rfidNumber, setRfidNumber] = useState("");

    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("ALL");

    const [message, setMessage] = useState("");
    const [messageType, setMessageType] = useState("");

    const [submitting, setSubmitting] = useState(false);

    // Summary calculations
    const totalAttempts = history.length;

    const allowedCount = history.filter(
        (record) => record.accessResult === "ALLOWED"
    ).length;

    const deniedCount = history.filter(
        (record) => record.accessResult === "DENIED"
    ).length;

    // Search and filter
    const filteredHistory = useMemo(() => {
        return history.filter((record) => {
            const search = searchTerm.toLowerCase();

            const matchesSearch =
                (record.employeeName || "").toLowerCase().includes(search) ||
                (record.employeeId || "").toLowerCase().includes(search) ||
                (record.rfidNumber || "").toLowerCase().includes(search);

            const matchesStatus =
                statusFilter === "ALL" ||
                record.accessResult === statusFilter;

            return matchesSearch && matchesStatus;
        });
    }, [history, searchTerm, statusFilter]);

    // Simulate RFID access
    const handleSubmit = (event) => {
        event.preventDefault();

        if (!employeeId.trim() || !rfidNumber.trim()) {
            setMessage("Please enter Employee ID and RFID Number.");
            setMessageType("error");
            return;
        }

        setSubmitting(true);

        const result = onSimulateAccess(employeeId, rfidNumber);

        setSubmitting(false);

        if (result?.success) {
            setMessage(result.message);
            setMessageType(result.allowed ? "success" : "error");

            setEmployeeId("");
            setRfidNumber("");
        } else {
            setMessage(
                result?.message || "Unable to process access attempt."
            );
            setMessageType("error");
        }
    };

    const formatDate = (dateTime) => {
        if (!dateTime) return "—";

        const date = new Date(dateTime);

        if (Number.isNaN(date.getTime())) return "—";

        return date.toLocaleString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit"
        });
    };

    return (
        <div className="access-history-page">

            <div className="page-heading">
                <div>
                    <h1>Access History</h1>
                    <p>
                        Monitor employee door access attempts and simulate
                        RFID card verification.
                    </p>
                </div>
            </div>

            {/* Summary cards */}
            <div className="history-summary">

                <div className="history-summary-card">
                    <div className="history-summary-icon total-icon">
                        <History size={22} />
                    </div>

                    <div>
                        <p>Total Attempts</p>
                        <h2>{totalAttempts}</h2>
                    </div>
                </div>

                <div className="history-summary-card">
                    <div className="history-summary-icon allowed-icon">
                        <ShieldCheck size={22} />
                    </div>

                    <div>
                        <p>Allowed Attempts</p>
                        <h2>{allowedCount}</h2>
                    </div>
                </div>

                <div className="history-summary-card">
                    <div className="history-summary-icon denied-icon">
                        <ShieldX size={22} />
                    </div>

                    <div>
                        <p>Denied Attempts</p>
                        <h2>{deniedCount}</h2>
                    </div>
                </div>

            </div>

            {/* RFID simulation */}
            <section className="access-simulation-card">

                <div className="section-heading">
                    <div className="simulation-icon">
                        <DoorOpen size={22} />
                    </div>

                    <div>
                        <h2>Simulate Door Access</h2>
                        <p>
                            Enter an Employee ID and RFID number to test
                            access permission.
                        </p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="access-form">

                    <div className="form-group">
                        <label htmlFor="employeeId">Employee ID</label>

                        <input
                            id="employeeId"
                            type="text"
                            placeholder="Example: EMP001"
                            value={employeeId}
                            onChange={(event) =>
                                setEmployeeId(event.target.value)
                            }
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="rfidNumber">RFID Number</label>

                        <input
                            id="rfidNumber"
                            type="text"
                            placeholder="Example: RFID1001"
                            value={rfidNumber}
                            onChange={(event) =>
                                setRfidNumber(event.target.value)
                            }
                        />
                    </div>

                    <button
                        type="submit"
                        className="simulate-button"
                        disabled={submitting}
                    >
                        <DoorOpen size={18} />
                        {submitting ? "Checking..." : "Check Access"}
                    </button>

                </form>

                {message && (
                    <div className={`access-message ${messageType}`}>
                        {messageType === "success" ? (
                            <CheckCircle size={18} />
                        ) : (
                            <XCircle size={18} />
                        )}

                        <span>{message}</span>
                    </div>
                )}

                <p className="simulation-note">
                    This is a software simulation. It does not connect to
                    a physical RFID reader or door controller.
                </p>

            </section>

            {/* History table */}
            <section className="history-table-card">

                <div className="history-table-header">
                    <div>
                        <h2>Recent Access Activity</h2>
                        <p>Recorded employee access attempts</p>
                    </div>
                </div>

                <div className="history-toolbar">

                    <div className="history-search">
                        <Search size={18} />

                        <input
                            type="text"
                            placeholder="Search employee, ID or RFID..."
                            value={searchTerm}
                            onChange={(event) =>
                                setSearchTerm(event.target.value)
                            }
                        />
                    </div>

                    <select
                        value={statusFilter}
                        onChange={(event) =>
                            setStatusFilter(event.target.value)
                        }
                    >
                        <option value="ALL">All Results</option>
                        <option value="ALLOWED">Allowed</option>
                        <option value="DENIED">Denied</option>
                    </select>

                </div>

                <div className="history-table-wrapper">
                    <table className="history-table">

                        <thead>
                            <tr>
                                <th>Employee ID</th>
                                <th>Employee Name</th>
                                <th>Department</th>
                                <th>RFID Number</th>
                                <th>Device ID</th>
                                <th>Device Name</th>
                                <th>Access Result</th>
                                <th>Reason</th>
                                <th>Date &amp; Time</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredHistory.length > 0 ? (
                                filteredHistory.map((record) => (
                                    <tr key={record.id}>
                                        <td>{record.employeeId}</td>

                                        <td>{record.employeeName}</td>

                                        <td>{record.department}</td>

                                        <td>{record.rfidNumber}</td>

                                        <td>{record.deviceId}</td>

                                        <td>{record.deviceName}</td>

                                        <td>
                                            <span
                                                className={`history-status ${
                                                    record.accessResult === "ALLOWED"
                                                        ? "status-allowed"
                                                        : "status-denied"
                                                }`}
                                            >
                                                {record.accessResult === "ALLOWED"
                                                    ? <CheckCircle size={14} />
                                                    : <XCircle size={14} />}

                                                {record.accessResult}
                                            </span>
                                        </td>

                                        <td>{record.reason || "—"}</td>

                                        <td>{formatDate(record.dateTime)}</td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="9" className="history-empty">
                                        <History size={30} />

                                        <h3>No access history found</h3>

                                        <p>
                                            Try another search or simulate
                                            an employee access attempt.
                                        </p>
                                    </td>
                                </tr>
                            )}
                        </tbody>

                    </table>
                </div>

                <div className="history-footer">
                    Showing {filteredHistory.length} of {history.length} records
                </div>

            </section>

        </div>
    );
}

export default AccessHistory;
