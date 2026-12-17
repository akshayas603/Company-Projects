
import { useMemo, useState } from "react";
import {
  CalendarDays,
  Camera,
  CheckCircle2,
  Clock,
  Upload,
  X,
  AlertCircle,
  Send,
  RefreshCw
} from "lucide-react";

import { useGuestHouse } from "../../context/GuestHouseContext";
import "../../styles/UserCleaning.css";

function UserCleaning() {
  const {
    data,
    currentUser,
    completeCleaning,
    updateCleaningSchedule
  } = useGuestHouse();

  const [selectedTask, setSelectedTask] = useState(null);
  const [showCompletionModal, setShowCompletionModal] = useState(false);
  const [showRescheduleModal, setShowRescheduleModal] = useState(false);

  const [photo, setPhoto] = useState("");
  const [photoName, setPhotoName] = useState("");
  const [completionNotes, setCompletionNotes] = useState("");

  const [requestedDate, setRequestedDate] = useState("");
  const [rescheduleReason, setRescheduleReason] = useState("");

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");

  const schedules = data?.cleaningSchedules || [];

  const myTasks = useMemo(() => {
    return schedules
      .filter(
        (task) =>
          String(task.assignedUserId) === String(currentUser?.id)
      )
      .sort((a, b) => new Date(a.date) - new Date(b.date));
  }, [schedules, currentUser?.id]);

  const formatDate = (value) => {
    if (!value) return "Not scheduled";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return value;

    return date.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric"
    });
  };

  const getStatusClass = (status) => {
    const value = (status || "").toLowerCase();

    if (value === "completed") return "cleaning-status-completed";
    if (value === "pending verification") return "cleaning-status-review";
    if (value === "reschedule requested") return "cleaning-status-reschedule";
    if (value === "in progress") return "cleaning-status-progress";

    return "cleaning-status-pending";
  };

  const showMessage = (text, type = "success") => {
    setMessage(text);
    setMessageType(type);
  };

  const openCompletionModal = (task) => {
    setSelectedTask(task);
    setPhoto("");
    setPhotoName("");
    setCompletionNotes("");
    setShowCompletionModal(true);
    setMessage("");
  };

  const openRescheduleModal = (task) => {
    setSelectedTask(task);
    setRequestedDate("");
    setRescheduleReason("");
    setShowRescheduleModal(true);
    setMessage("");
  };

  const handlePhotoChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      showMessage("Please select an image file.", "error");
      event.target.value = "";
      return;
    }

    if (file.size > 3 * 1024 * 1024) {
      showMessage("Please select an image smaller than 3 MB.", "error");
      event.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setPhoto(reader.result);
      setPhotoName(file.name);
      setMessage("");
    };

    reader.onerror = () => {
      showMessage("Unable to read the selected image.", "error");
    };

    reader.readAsDataURL(file);
  };

  const handleCompletionSubmit = (event) => {
    event.preventDefault();

    if (!selectedTask) return;

    if (!photo) {
      showMessage("Please upload a photo as completion proof.", "error");
      return;
    }

    try {
      completeCleaning(
        selectedTask.id,
        photo,
        completionNotes.trim()
      );

      setShowCompletionModal(false);
      setSelectedTask(null);
      setPhoto("");
      setPhotoName("");
      setCompletionNotes("");

      showMessage(
        "Cleaning completion submitted. Waiting for admin verification."
      );
    } catch (error) {
      showMessage(
        error.message || "Unable to submit cleaning completion.",
        "error"
      );
    }
  };

  const handleRescheduleSubmit = (event) => {
    event.preventDefault();

    if (!selectedTask) return;

    if (!requestedDate) {
      showMessage("Please select your preferred date.", "error");
      return;
    }

    if (!rescheduleReason.trim()) {
      showMessage("Please enter a reason for rescheduling.", "error");
      return;
    }

    if (requestedDate === selectedTask.date) {
      showMessage(
        "Please select a date different from the assigned date.",
        "error"
      );
      return;
    }

    try {
      updateCleaningSchedule(selectedTask.id, {
        status: "Reschedule Requested",
        requestDate: requestedDate,
        rescheduleReason: rescheduleReason.trim()
      });

      setShowRescheduleModal(false);
      setSelectedTask(null);
      setRequestedDate("");
      setRescheduleReason("");

      showMessage(
        "Your rescheduling request has been submitted for admin review."
      );
    } catch (error) {
      showMessage(
        error.message || "Unable to submit rescheduling request.",
        "error"
      );
    }
  };

  const closeModals = () => {
    setShowCompletionModal(false);
    setShowRescheduleModal(false);
    setSelectedTask(null);
    setMessage("");
  };

  const pendingCount = myTasks.filter(
    (task) =>
      !["Completed", "Pending Verification"].includes(task.status)
  ).length;

  const completedCount = myTasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const reviewCount = myTasks.filter(
    (task) => task.status === "Pending Verification"
  ).length;

  return (
    <div className="user-cleaning-page">
      <div className="cleaning-page-heading">
        <div>
          <span className="cleaning-eyebrow">USER SERVICES</span>
          <h1>Kitchen Cleaning</h1>
          <p>
            View your weekly cleaning tasks and submit completion proof.
          </p>
        </div>

        <div className="cleaning-heading-icon">
          <CalendarDays size={28} />
        </div>
      </div>

      {message && (
        <div className={`cleaning-message ${messageType}`}>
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
            <X size={17} />
          </button>
        </div>
      )}

      <div className="cleaning-summary-grid">
        <div className="cleaning-summary-card">
          <div className="summary-icon purple">
            <CalendarDays size={21} />
          </div>
          <div>
            <p>Total Assigned</p>
            <h2>{myTasks.length}</h2>
          </div>
        </div>

        <div className="cleaning-summary-card">
          <div className="summary-icon orange">
            <Clock size={21} />
          </div>
          <div>
            <p>Pending Tasks</p>
            <h2>{pendingCount}</h2>
          </div>
        </div>

        <div className="cleaning-summary-card">
          <div className="summary-icon blue">
            <RefreshCw size={21} />
          </div>
          <div>
            <p>Awaiting Verification</p>
            <h2>{reviewCount}</h2>
          </div>
        </div>

        <div className="cleaning-summary-card">
          <div className="summary-icon green">
            <CheckCircle2 size={21} />
          </div>
          <div>
            <p>Completed</p>
            <h2>{completedCount}</h2>
          </div>
        </div>
      </div>

      <section className="cleaning-tasks-section">
        <div className="cleaning-section-heading">
          <div>
            <h2>My Assigned Tasks</h2>
            <p>
              Complete your assigned task and upload a photo for verification.
            </p>
          </div>
        </div>

        {myTasks.length === 0 ? (
          <div className="cleaning-empty-state">
            <CalendarDays size={38} />
            <h3>No cleaning tasks assigned</h3>
            <p>
              Your admin has not assigned a kitchen cleaning task yet.
            </p>
          </div>
        ) : (
          <div className="cleaning-task-list">
            {myTasks.map((task) => {
              const isCompleted = task.status === "Completed";
              const awaitingVerification =
                task.status === "Pending Verification";
              const reschedulePending =
                task.status === "Reschedule Requested";

              return (
                <article className="cleaning-task-card" key={task.id}>
                  <div className="cleaning-task-main">
                    <div className="cleaning-task-icon">
                      <CalendarDays size={23} />
                    </div>

                    <div className="cleaning-task-info">
                      <div className="cleaning-task-title-row">
                        <h3>
                          {task.description || "Weekly Kitchen Cleaning"}
                        </h3>

                        <span
                          className={`cleaning-status ${getStatusClass(
                            task.status
                          )}`}
                        >
                          {task.status || "Assigned"}
                        </span>
                      </div>

                      <div className="cleaning-task-date">
                        <CalendarDays size={15} />
                        <span>
                          Assigned date: <strong>{formatDate(task.date)}</strong>
                        </span>
                      </div>

                      {reschedulePending && (
                        <div className="reschedule-request-detail">
                          <strong>Requested date:</strong>{" "}
                          {formatDate(task.requestDate)}
                          <p>
                            {task.rescheduleReason ||
                              "No reason provided."}
                          </p>
                          <small>Waiting for admin review</small>
                        </div>
                      )}

                      {awaitingVerification && (
                        <div className="cleaning-info-note">
                          <Clock size={15} />
                          Your completion proof has been submitted.
                          Admin verification is pending.
                        </div>
                      )}

                      {isCompleted && (
                        <div className="cleaning-info-note completed-note">
                          <CheckCircle2 size={15} />
                          This task has been verified as completed.
                        </div>
                      )}

                      {task.completedAt && (
                        <p className="cleaning-completed-date">
                          Submitted: {formatDate(task.completedAt)}
                        </p>
                      )}
                    </div>
                  </div>

                  {task.photo && (
                    <div className="submitted-proof">
                      <img
                        src={task.photo}
                        alt="Kitchen cleaning completion proof"
                      />
                      <span>Submitted photo proof</span>
                    </div>
                  )}

                  {!isCompleted && !awaitingVerification && (
                    <div className="cleaning-task-actions">
                      {!reschedulePending && (
                        <button
                          type="button"
                          className="reschedule-button"
                          onClick={() => openRescheduleModal(task)}
                        >
                          <RefreshCw size={16} />
                          Request Reschedule
                        </button>
                      )}

                      {!reschedulePending && (
                        <button
                          type="button"
                          className="complete-cleaning-button"
                          onClick={() => openCompletionModal(task)}
                        >
                          <Upload size={16} />
                          Submit Completion
                        </button>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </section>

      <div className="cleaning-guidelines">
        <div className="guidelines-icon">
          <AlertCircle size={21} />
        </div>

        <div>
          <h3>Cleaning Task Guidelines</h3>
          <ul>
            <li>Kitchen cleaning is assigned once every week.</li>
            <li>Complete the task on the assigned date.</li>
            <li>Upload a clear photo as proof of completion.</li>
            <li>
              If you cannot complete the task on the assigned date,
              submit a rescheduling request with a reason.
            </li>
            <li>
              Your task is marked completed only after admin verification.
            </li>
          </ul>
        </div>
      </div>

      {showCompletionModal && selectedTask && (
        <div className="cleaning-modal-overlay">
          <div className="cleaning-modal">
            <div className="cleaning-modal-heading">
              <div>
                <h2>Submit Cleaning Completion</h2>
                <p>
                  {selectedTask.description || "Weekly Kitchen Cleaning"}
                </p>
              </div>

              <button
                type="button"
                onClick={closeModals}
                className="cleaning-modal-close"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleCompletionSubmit}>
              <div className="cleaning-form-group">
                <label htmlFor="completion-photo">
                  Photo Proof <span>*</span>
                </label>

                <label
                  className="cleaning-upload-area"
                  htmlFor="completion-photo"
                >
                  {photo ? (
                    <>
                      <img
                        src={photo}
                        alt="Selected cleaning proof"
                        className="cleaning-photo-preview"
                      />
                      <strong>{photoName}</strong>
                      <span>Click to change photo</span>
                    </>
                  ) : (
                    <>
                      <Camera size={30} />
                      <strong>Upload kitchen cleaning photo</strong>
                      <span>JPG, PNG or other image format · Max 3 MB</span>
                    </>
                  )}
                </label>

                <input
                  id="completion-photo"
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoChange}
                  hidden
                />
              </div>

              <div className="cleaning-form-group">
                <label htmlFor="completion-notes">
                  Completion Notes
                </label>

                <textarea
                  id="completion-notes"
                  rows="4"
                  value={completionNotes}
                  onChange={(event) =>
                    setCompletionNotes(event.target.value)
                  }
                  placeholder="Describe the cleaning work completed..."
                />
              </div>

              <div className="cleaning-modal-actions">
                <button
                  type="button"
                  className="cleaning-cancel-button"
                  onClick={closeModals}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="complete-cleaning-button"
                >
                  <Send size={16} />
                  Submit for Verification
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showRescheduleModal && selectedTask && (
        <div className="cleaning-modal-overlay">
          <div className="cleaning-modal">
            <div className="cleaning-modal-heading">
              <div>
                <h2>Request Reschedule</h2>
                <p>
                  Assigned date: {formatDate(selectedTask.date)}
                </p>
              </div>

              <button
                type="button"
                onClick={closeModals}
                className="cleaning-modal-close"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleRescheduleSubmit}>
              <div className="cleaning-form-group">
                <label htmlFor="requested-date">
                  Preferred New Date <span>*</span>
                </label>

                <input
                  id="requested-date"
                  type="date"
                  min={new Date().toISOString().split("T")[0]}
                  value={requestedDate}
                  onChange={(event) =>
                    setRequestedDate(event.target.value)
                  }
                  required
                />
              </div>

              <div className="cleaning-form-group">
                <label htmlFor="reschedule-reason">
                  Reason for Rescheduling <span>*</span>
                </label>

                <textarea
                  id="reschedule-reason"
                  rows="4"
                  value={rescheduleReason}
                  onChange={(event) =>
                    setRescheduleReason(event.target.value)
                  }
                  placeholder="Explain why you cannot complete the task on the assigned date..."
                  required
                />
              </div>

              <div className="reschedule-notice">
                <AlertCircle size={17} />
                Your assigned date will not change until the admin reviews
                your request.
              </div>

              <div className="cleaning-modal-actions">
                <button
                  type="button"
                  className="cleaning-cancel-button"
                  onClick={closeModals}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="complete-cleaning-button"
                >
                  <Send size={16} />
                  Submit Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default UserCleaning;
