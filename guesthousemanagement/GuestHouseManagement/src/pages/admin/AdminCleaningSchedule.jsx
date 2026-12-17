
import { useState } from "react";
import {
  CalendarDays,
  Plus,
  ClipboardList,
  CheckCircle,
  Clock,
  Users,
  Image as ImageIcon,
  X,
  Eye,
  Check,
  RotateCcw,
} from "lucide-react";

import { useGuestHouse } from "../../context/GuestHouseContext";
import "../../styles/AdminCleaningSchedule.css";

function AdminCleaningSchedule() {
  const {
    data,
    addCleaningSchedule,
    verifyCleaning,
    updateCleaningSchedule,
  } = useGuestHouse();

  const [showForm, setShowForm] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [verificationNotes, setVerificationNotes] = useState("");
  const [filter, setFilter] = useState("All");
  const [message, setMessage] = useState("");

  const [formData, setFormData] = useState({
    area: "",
    date: "",
    assignedUserId: "",
    shift: "Morning",
    description: "",
  });

  const tasks = data.cleaningSchedules || [];
  const users = (data.users || []).filter(
    (user) => user.role === "USER" && user.status === "Active"
  );

  const filteredTasks = tasks.filter((task) => {
    return filter === "All" || task.status === filter;
  });

  const getUserName = (userId) => {
    const user = users.find(
      (user) => Number(user.id) === Number(userId)
    );

    return user?.name || "Unknown User";
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleCreateSchedule = (event) => {
    event.preventDefault();

    if (
      !formData.area.trim() ||
      !formData.date ||
      !formData.assignedUserId
    ) {
      setMessage("Please complete all required fields.");
      return;
    }

    const result = addCleaningSchedule({
      ...formData,
      assignedUserId: Number(formData.assignedUserId),
      createdAt: new Date().toISOString(),
      status: "In Progress",
    });

    if (result.success) {
      setMessage(result.message);

      setFormData({
        area: "",
        date: "",
        assignedUserId: "",
        shift: "Morning",
        description: "",
      });

      setShowForm(false);
    }
  };

  const handleVerification = (approved) => {
    if (!selectedTask) return;

    if (!approved && !verificationNotes.trim()) {
      setMessage("Enter the reason for rejecting this task.");
      return;
    }

    const result = verifyCleaning(
      selectedTask.id,
      approved,
      verificationNotes
    );

    setMessage(result.message);
    setSelectedTask(null);
    setVerificationNotes("");
  };

  const handleReschedule = (task) => {
    const newDate = window.prompt(
      "Enter the new cleaning date (YYYY-MM-DD):",
      task.date
    );

    if (!newDate) return;

    if (!/^\d{4}-\d{2}-\d{2}$/.test(newDate)) {
      setMessage("Enter the date in YYYY-MM-DD format.");
      return;
    }

    const parsedDate = new Date(`${newDate}T00:00:00`);

    if (
      Number.isNaN(parsedDate.getTime()) ||
      parsedDate.toISOString().slice(0, 10) !== newDate
    ) {
      setMessage("Enter a valid calendar date.");
      return;
    }

    updateCleaningSchedule(task.id, {
      date: newDate,
      status: "In Progress",
      rescheduledAt: new Date().toISOString(),
    });

    setMessage("Cleaning schedule rescheduled successfully.");
  };

  const stats = {
    total: tasks.length,
    inProgress: tasks.filter(
      (task) => task.status === "In Progress"
    ).length,
    pending: tasks.filter(
      (task) => task.status === "Pending Verification"
    ).length,
    completed: tasks.filter(
      (task) => task.status === "Completed"
    ).length,
  };

  const formatDate = (date) => {
    if (!date) return "—";

    return new Date(`${date}T00:00:00`).toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }
    );
  };

  return (
    <div className="admin-cleaning-page">

      <div className="cleaning-page-heading">
        <div>
          <span className="cleaning-eyebrow">ADMINISTRATION</span>
          <h1>Cleaning Management</h1>
          <p>
            Schedule cleaning tasks and verify user submissions.
          </p>
        </div>

        <button
          className="cleaning-primary-button"
          onClick={() => setShowForm(!showForm)}
        >
          <Plus size={18} />
          Create Schedule
        </button>
      </div>

      {message && (
        <div className="cleaning-message">
          {message}
          <button onClick={() => setMessage("")}>
            <X size={15} />
          </button>
        </div>
      )}

      <div className="cleaning-stats-grid">

        <div className="cleaning-stat-card">
          <ClipboardList size={22} />
          <span>Total Tasks</span>
          <strong>{stats.total}</strong>
        </div>

        <div className="cleaning-stat-card">
          <Clock size={22} />
          <span>In Progress</span>
          <strong>{stats.inProgress}</strong>
        </div>

        <div className="cleaning-stat-card">
          <Eye size={22} />
          <span>Pending Verification</span>
          <strong>{stats.pending}</strong>
        </div>

        <div className="cleaning-stat-card">
          <CheckCircle size={22} />
          <span>Completed</span>
          <strong>{stats.completed}</strong>
        </div>

      </div>

      {showForm && (
        <section className="cleaning-form-card">

          <div className="cleaning-form-heading">
            <h2>Create Cleaning Schedule</h2>

            <button
              onClick={() => setShowForm(false)}
              type="button"
            >
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleCreateSchedule}>

            <div className="cleaning-form-grid">

              <div className="cleaning-field">
                <label>Cleaning Area *</label>
                <select
                  name="area"
                  value={formData.area}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select area</option>
                  <option value="Room">Room</option>
                  <option value="Bathroom">Bathroom</option>
                  <option value="Kitchen">Kitchen</option>
                  <option value="Hall">Hall</option>
                  <option value="Corridor">Corridor</option>
                  <option value="Common Area">Common Area</option>
                </select>
              </div>

              <div className="cleaning-field">
                <label>Cleaning Date *</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  min={new Date().toLocaleDateString("en-CA")}
                  required
                />
              </div>

              <div className="cleaning-field">
                <label>Assign User *</label>
                <select
                  name="assignedUserId"
                  value={formData.assignedUserId}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select user</option>

                  {users.map((user) => (
                    <option key={user.id} value={user.id}>
                      {user.name} ({user.employeeId || user.email})
                    </option>
                  ))}
                </select>
              </div>

              <div className="cleaning-field">
                <label>Shift</label>
                <select
                  name="shift"
                  value={formData.shift}
                  onChange={handleChange}
                >
                  <option value="Morning">Morning</option>
                  <option value="Afternoon">Afternoon</option>
                  <option value="Evening">Evening</option>
                </select>
              </div>

              <div className="cleaning-field full">
                <label>Cleaning Instructions</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Enter cleaning instructions..."
                  rows="3"
                />
              </div>

            </div>

            <button
              type="submit"
              className="cleaning-primary-button"
            >
              <Plus size={17} />
              Save Schedule
            </button>

          </form>
        </section>
      )}

      <section className="cleaning-table-card">

        <div className="cleaning-table-heading">
          <div>
            <h2>Cleaning Tasks</h2>
            <p>Manage and review all scheduled tasks.</p>
          </div>

          <select
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
            className="cleaning-filter"
          >
            <option value="All">All Tasks</option>
            <option value="In Progress">In Progress</option>
            <option value="Pending Verification">
              Pending Verification
            </option>
            <option value="Completed">Completed</option>
          </select>
        </div>

        <div className="cleaning-table-wrapper">

          <table className="cleaning-table">

            <thead>
              <tr>
                <th>Area</th>
                <th>Assigned User</th>
                <th>Date</th>
                <th>Shift</th>
                <th>Status</th>
                <th>Photo</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {filteredTasks.length === 0 ? (
                <tr>
                  <td colSpan="7" className="cleaning-empty">
                    No cleaning schedules found.
                  </td>
                </tr>
              ) : (
                filteredTasks.map((task) => (
                  <tr key={task.id}>

                    <td>
                      <strong>{task.area}</strong>
                    </td>

                    <td>{getUserName(task.assignedUserId)}</td>

                    <td>{formatDate(task.date)}</td>

                    <td>{task.shift || "Morning"}</td>

                    <td>
                      <span
                        className={`cleaning-status ${
                          task.status === "Completed"
                            ? "completed"
                            : task.status === "Pending Verification"
                              ? "pending"
                              : "progress"
                        }`}
                      >
                        {task.status}
                      </span>
                    </td>

                    <td>
                      {task.photo ? (
                        <button
                          className="cleaning-photo-button"
                          onClick={() => setSelectedTask(task)}
                          title="View submitted photo"
                        >
                          <ImageIcon size={16} />
                          View
                        </button>
                      ) : (
                        <span className="cleaning-no-photo">No photo</span>
                      )}
                    </td>

                    <td>
                      <div className="cleaning-actions">

                        {task.status === "Pending Verification" && (
                          <button
                            className="cleaning-review-button"
                            onClick={() => {
                              setSelectedTask(task);
                              setVerificationNotes("");
                              setMessage("");
                            }}
                          >
                            Review
                          </button>
                        )}

                        {task.status !== "Pending Verification" && (
                          <button
                            className="cleaning-reschedule-button"
                            onClick={() => handleReschedule(task)}
                          >
                            <CalendarDays size={15} />
                            Reschedule
                          </button>
                        )}

                      </div>
                    </td>

                  </tr>
                ))
              )}

            </tbody>
          </table>

        </div>
      </section>

      {/* PHOTO REVIEW MODAL */}
      {selectedTask && (
        <div className="cleaning-modal-overlay">

          <div className="cleaning-review-modal">

            <div className="cleaning-modal-heading">
              <div>
                <h2>Cleaning Task Review</h2>
                <p>{selectedTask.area}</p>
              </div>

              <button onClick={() => setSelectedTask(null)}>
                <X size={20} />
              </button>
            </div>

            <div className="cleaning-review-details">
              <p>
                <strong>Assigned to:</strong>{" "}
                {getUserName(selectedTask.assignedUserId)}
              </p>

              <p>
                <strong>Scheduled date:</strong>{" "}
                {formatDate(selectedTask.date)}
              </p>

              <p>
                <strong>Completion notes:</strong>{" "}
                {selectedTask.completionNotes || "No notes submitted"}
              </p>
            </div>

            {selectedTask.photo ? (
              <img
                src={selectedTask.photo}
                alt="Cleaning completion proof"
                className="cleaning-review-image"
              />
            ) : (
              <div className="cleaning-no-image">
                No completion photo submitted.
              </div>
            )}

            {selectedTask.status === "Pending Verification" && (
              <>
                <div className="cleaning-field">
                  <label>Verification Notes</label>
                  <textarea
                    value={verificationNotes}
                    onChange={(event) =>
                      setVerificationNotes(event.target.value)
                    }
                    placeholder="Enter approval or correction notes..."
                    rows="3"
                  />
                </div>

                <div className="cleaning-review-actions">

                  <button
                    className="cleaning-reject-button"
                    onClick={() => handleVerification(false)}
                  >
                    <RotateCcw size={16} />
                    Reject
                  </button>

                  <button
                    className="cleaning-approve-button"
                    onClick={() => handleVerification(true)}
                  >
                    <Check size={16} />
                    Approve
                  </button>

                </div>
              </>
            )}

            {selectedTask.status === "Completed" && (
              <p className="cleaning-verified-note">
                This cleaning task has already been approved.
              </p>
            )}

          </div>
        </div>
      )}

    </div>
  );
}

export default AdminCleaningSchedule;
