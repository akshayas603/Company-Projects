
import { useMemo, useState } from "react";

import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Search,
  Eye,
  X,
  Send,
  MessageSquare,
  ClipboardList,
  UserRound,
  CalendarDays,
  Image as ImageIcon,
  RefreshCw,
  ShieldCheck
} from "lucide-react";

import { useGuestHouse } from "../../context/GuestHouseContext";
import "../../styles/AdminIssues.css";

const ISSUE_STATUSES = [
  "Submitted",
  "In Progress",
  "Forwarded to HR",
  "HR Responded",
  "Resolved",
  "Closed"
];

function AdminIssues() {
  const {
    data,
    updateIssue,
    forwardIssueToHR,
    addHRResponse,
    resolveIssue,
    closeIssue
  } = useGuestHouse();

  const issues = data?.issues || [];
  const users = data?.users || [];

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");

  const [selectedIssueId, setSelectedIssueId] = useState(null);
  const [showDetails, setShowDetails] = useState(false);
  const [showHRModal, setShowHRModal] = useState(false);
  const [showResolveModal, setShowResolveModal] = useState(false);

  const [hrResponse, setHrResponse] = useState("");
  const [resolutionNotes, setResolutionNotes] = useState("");

  const [feedback, setFeedback] = useState("");
  const [feedbackType, setFeedbackType] = useState("");

  // Find the latest version of the selected issue
  const selectedIssue = issues.find(
    (issue) => String(issue.id) === String(selectedIssueId)
  );

  // Find the employee who reported an issue
  const getReporter = (issue) => {
    const reporterId =
      issue.reportedById ??
      issue.userId ??
      issue.reportedBy;

    if (reporterId === undefined || reporterId === null) {
      return null;
    }

    return users.find(
      (user) => String(user.id) === String(reporterId)
    );
  };

  const getReporterName = (issue) => {
    const reporter = getReporter(issue);

    if (reporter) return reporter.name;

    if (
      typeof issue.reportedBy === "string" &&
      issue.reportedBy.trim()
    ) {
      return issue.reportedBy;
    }

    return "Unknown Employee";
  };

  const formatDate = (value) => {
    if (!value) return "—";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return "—";

    return date.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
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

  const getStatusClass = (status) => {
    switch (status) {
      case "Submitted":
        return "submitted";

      case "In Progress":
        return "in-progress";

      case "Forwarded to HR":
        return "forwarded";

      case "HR Responded":
        return "hr-responded";

      case "Resolved":
        return "resolved";

      case "Closed":
        return "closed";

      default:
        return "submitted";
    }
  };

  const showFeedbackMessage = (message, type = "success") => {
    setFeedback(message);
    setFeedbackType(type);
  };

  // Statistics
  const totalIssues = issues.length;

  const submittedIssues = issues.filter(
    (issue) => issue.status === "Submitted"
  ).length;

  const activeIssues = issues.filter(
    (issue) =>
      issue.status === "In Progress" ||
      issue.status === "Forwarded to HR" ||
      issue.status === "HR Responded"
  ).length;

  const resolvedIssues = issues.filter(
    (issue) =>
      issue.status === "Resolved" ||
      issue.status === "Closed"
  ).length;

  // Categories for filtering
  const categories = useMemo(() => {
    return [
      ...new Set(
        issues
          .map((issue) => issue.category)
          .filter(Boolean)
      )
    ];
  }, [issues]);

  // Search and filter
  const filteredIssues = useMemo(() => {
    return issues
      .filter((issue) => {
        const reporterName = getReporterName(issue);

        const search = searchTerm.toLowerCase();

        const matchesSearch =
          String(issue.title || "")
            .toLowerCase()
            .includes(search) ||
          String(issue.description || "")
            .toLowerCase()
            .includes(search) ||
          String(issue.category || "")
            .toLowerCase()
            .includes(search) ||
          reporterName.toLowerCase().includes(search) ||
          String(issue.id).includes(search);

        const matchesStatus =
          statusFilter === "All" ||
          issue.status === statusFilter;

        const matchesCategory =
          categoryFilter === "All" ||
          issue.category === categoryFilter;

        return (
          matchesSearch &&
          matchesStatus &&
          matchesCategory
        );
      })
      .sort(
        (a, b) =>
          new Date(b.reportedAt || 0) -
          new Date(a.reportedAt || 0)
      );
  }, [
    issues,
    users,
    searchTerm,
    statusFilter,
    categoryFilter
  ]);

  // Open issue details
  const openDetails = (issue) => {
    setSelectedIssueId(issue.id);
    setShowDetails(true);
    setFeedback("");
  };

  // Update issue status
  const handleStatusChange = (issue, newStatus) => {
    if (!issue) return;

    updateIssue(issue.id, {
      status: newStatus
    });

    showFeedback(
      `Issue #${issue.id} status updated to ${newStatus}.`
    );
  };

  // Forward issue to HR
  const handleForwardToHR = (issue) => {
    if (!issue) return;

    const confirmed = window.confirm(
      `Forward issue "${issue.title}" to HR?`
    );

    if (!confirmed) return;

    forwardIssueToHR(issue.id);

    showFeedback(
      `Issue #${issue.id} marked as Forwarded to HR.`
    );
  };

  // Record HR response
  const handleHRResponse = (e) => {
    e.preventDefault();

    if (!selectedIssue) return;

    if (!hrResponse.trim()) {
      showFeedbackMessage(
        "Please enter the HR response.",
        "error"
      );
      return;
    }

    addHRResponse(
      selectedIssue.id,
      hrResponse.trim()
    );

    setHrResponse("");
    setShowHRModal(false);

    showFeedback(
      "HR response recorded successfully."
    );
  };

  // Resolve issue
  const handleResolveIssue = (e) => {
    e.preventDefault();

    if (!selectedIssue) return;

    if (!resolutionNotes.trim()) {
      showFeedbackMessage(
        "Please enter the resolution details.",
        "error"
      );
      return;
    }

    resolveIssue(
      selectedIssue.id,
      resolutionNotes.trim()
    );

    setResolutionNotes("");
    setShowResolveModal(false);

    showFeedback(
      "Issue resolved successfully."
    );
  };

  // Close issue
  const handleCloseIssue = (issue) => {
    if (!issue) return;

    const confirmed = window.confirm(
      `Are you sure you want to close issue #${issue.id}?`
    );

    if (!confirmed) return;

    closeIssue(issue.id);

    showFeedback(
      `Issue #${issue.id} closed successfully.`
    );
  };

  const resetFilters = () => {
    setSearchTerm("");
    setStatusFilter("All");
    setCategoryFilter("All");
  };

  return (
    <div className="admin-issues-page">

      {/* Page Heading */}
      <div className="issues-page-heading">
        <div>
          <h1>Issue Management</h1>
          <p>
            Review employee complaints, coordinate with HR
            and track issue resolution.
          </p>
        </div>
      </div>

      {/* Feedback */}
      {feedback && (
        <div className={`issues-feedback ${feedbackType}`}>
          {feedbackType === "error" ? (
            <AlertCircle size={18} />
          ) : (
            <CheckCircle2 size={18} />
          )}

          <span>{feedback}</span>

          <button
            type="button"
            onClick={() => setFeedback("")}
            aria-label="Close notification"
          >
            <X size={17} />
          </button>
        </div>
      )}

      {/* Statistics */}
      <div className="issues-stats-grid">

        <div className="issues-stat-card">
          <div className="issues-stat-icon blue">
            <ClipboardList size={23} />
          </div>

          <div>
            <p>Total Issues</p>
            <h2>{totalIssues}</h2>
            <span>All reported issues</span>
          </div>
        </div>

        <div className="issues-stat-card">
          <div className="issues-stat-icon orange">
            <AlertCircle size={23} />
          </div>

          <div>
            <p>New Issues</p>
            <h2>{submittedIssues}</h2>
            <span>Awaiting action</span>
          </div>
        </div>

        <div className="issues-stat-card">
          <div className="issues-stat-icon purple">
            <Clock size={23} />
          </div>

          <div>
            <p>Active Issues</p>
            <h2>{activeIssues}</h2>
            <span>Under processing</span>
          </div>
        </div>

        <div className="issues-stat-card">
          <div className="issues-stat-icon green">
            <CheckCircle2 size={23} />
          </div>

          <div>
            <p>Resolved / Closed</p>
            <h2>{resolvedIssues}</h2>
            <span>Completed issues</span>
          </div>
        </div>

      </div>

      {/* Issue List */}
      <div className="issues-list-card">

        <div className="issues-section-heading">
          <div>
            <h2>Reported Issues</h2>
            <p>
              View and manage issues submitted by employees.
            </p>
          </div>

          <span className="issues-record-count">
            {filteredIssues.length} Records
          </span>
        </div>

        {/* Search and Filters */}
        <div className="issues-toolbar">

          <div className="issues-search">
            <Search size={18} />

            <input
              type="text"
              placeholder="Search title, employee or issue..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Statuses</option>

            {ISSUE_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <option value="All">All Categories</option>

            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>

          <button
            type="button"
            className="issues-reset-button"
            onClick={resetFilters}
          >
            <RefreshCw size={16} />
            Reset
          </button>

        </div>

        {/* Issues Table */}
        <div className="issues-table-wrapper">
          <table className="issues-table">

            <thead>
              <tr>
                <th>Issue</th>
                <th>Reported By</th>
                <th>Category</th>
                <th>Reported Date</th>
                <th>Status</th>
                <th>Attachment</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredIssues.length > 0 ? (
                filteredIssues.map((issue) => (
                  <tr key={issue.id}>

                    <td>
                      <div className="issue-title-cell">
                        <strong>{issue.title || "Untitled Issue"}</strong>
                        <span>Issue #{issue.id}</span>
                      </div>
                    </td>

                    <td>
                      <div className="issue-reporter-cell">
                        <div className="issue-reporter-avatar">
                          {getReporterName(issue)
                            .charAt(0)
                            .toUpperCase()}
                        </div>

                        <span>{getReporterName(issue)}</span>
                      </div>
                    </td>

                    <td>
                      {issue.category || "Other"}
                    </td>

                    <td>
                      {formatDate(issue.reportedAt)}
                    </td>

                    <td>
                      <span
                        className={`issue-status-badge ${getStatusClass(
                          issue.status
                        )}`}
                      >
                        {issue.status || "Submitted"}
                      </span>
                    </td>

                    <td>
                      {issue.photo ? (
                        <span className="issue-attachment">
                          <ImageIcon size={16} />
                          Attached
                        </span>
                      ) : (
                        <span className="issue-no-attachment">
                          No photo
                        </span>
                      )}
                    </td>

                    <td>
                      <button
                        type="button"
                        className="issue-view-button"
                        onClick={() => openDetails(issue)}
                      >
                        <Eye size={16} />
                        View
                      </button>
                    </td>

                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7">
                    <div className="issues-empty-state">
                      <ClipboardList size={36} />

                      <h3>No issues found</h3>

                      <p>
                        No reported issues match your current
                        search and filter settings.
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>

        <div className="issues-table-footer">
          Showing {filteredIssues.length} of {issues.length} issues
        </div>

      </div>

      {/* Issue Details Modal */}
      {showDetails && selectedIssue && (
        <div
          className="issues-modal-overlay"
          onClick={() => setShowDetails(false)}
        >
          <div
            className="issues-details-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="issues-modal-header">
              <div>
                <span className="issues-modal-eyebrow">
                  ISSUE #{selectedIssue.id}
                </span>

                <h2>{selectedIssue.title}</h2>

                <span
                  className={`issue-status-badge ${getStatusClass(
                    selectedIssue.status
                  )}`}
                >
                  {selectedIssue.status || "Submitted"}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setShowDetails(false)}
                aria-label="Close details"
              >
                <X size={21} />
              </button>
            </div>

            <div className="issues-details-content">

              <div className="issues-detail-grid">

                <div className="issues-detail-item">
                  <UserRound size={18} />

                  <div>
                    <span>Reported By</span>
                    <strong>
                      {getReporterName(selectedIssue)}
                    </strong>
                  </div>
                </div>

                <div className="issues-detail-item">
                  <ClipboardList size={18} />

                  <div>
                    <span>Category</span>
                    <strong>
                      {selectedIssue.category || "Other"}
                    </strong>
                  </div>
                </div>

                <div className="issues-detail-item">
                  <CalendarDays size={18} />

                  <div>
                    <span>Reported Date</span>
                    <strong>
                      {formatDateTime(selectedIssue.reportedAt)}
                    </strong>
                  </div>
                </div>

                <div className="issues-detail-item">
                  <MessageSquare size={18} />

                  <div>
                    <span>Issue ID</span>
                    <strong>#{selectedIssue.id}</strong>
                  </div>
                </div>

              </div>

              <div className="issues-description-section">
                <h3>Issue Description</h3>

                <p>
                  {selectedIssue.description ||
                    "No description provided."}
                </p>
              </div>

              {/* Photo attachment */}
              {selectedIssue.photo && (
                <div className="issues-photo-section">
                  <h3>Uploaded Photo</h3>

                  <a
                    href={selectedIssue.photo}
                    target="_blank"
                    rel="noreferrer"
                    className="issues-photo-link"
                  >
                    <img
                      src={selectedIssue.photo}
                      alt="Issue attachment"
                    />
                  </a>
                </div>
              )}

              {/* HR Information */}
              <div className="issues-hr-section">
                <h3>
                  <ShieldCheck size={18} />
                  HR Communication
                </h3>

                <div className="issues-hr-row">
                  <span>Forwarded At</span>
                  <strong>
                    {formatDateTime(selectedIssue.forwardedAt)}
                  </strong>
                </div>

                {selectedIssue.hrResponse && (
                  <>
                    <div className="issues-hr-response">
                      <span>HR Response</span>
                      <p>{selectedIssue.hrResponse}</p>
                    </div>

                    <div className="issues-hr-row">
                      <span>Response Date</span>
                      <strong>
                        {formatDateTime(
                          selectedIssue.hrResponseAt
                        )}
                      </strong>
                    </div>
                  </>
                )}
              </div>

              {/* Resolution */}
              {selectedIssue.resolutionNotes && (
                <div className="issues-resolution-section">
                  <h3>
                    <CheckCircle2 size={18} />
                    Resolution Details
                  </h3>

                  <p>{selectedIssue.resolutionNotes}</p>

                  <span>
                    Resolved at:{" "}
                    {formatDateTime(selectedIssue.resolvedAt)}
                  </span>
                </div>
              )}

              {/* Status Management */}
              <div className="issues-management-section">
                <h3>Manage Issue</h3>

                <label htmlFor="issueStatus">
                  Update Status
                </label>

                <select
                  id="issueStatus"
                  value={selectedIssue.status || "Submitted"}
                  onChange={(e) =>
                    handleStatusChange(
                      selectedIssue,
                      e.target.value
                    )
                  }
                  disabled={
                    selectedIssue.status === "Resolved" ||
                    selectedIssue.status === "Closed"
                  }
                >
                  {ISSUE_STATUSES.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>

                <div className="issues-action-buttons">

                  {!selectedIssue.forwardedAt &&
                    selectedIssue.status !== "Resolved" &&
                    selectedIssue.status !== "Closed" && (
                      <button
                        type="button"
                        className="issues-forward-button"
                        onClick={() =>
                          handleForwardToHR(selectedIssue)
                        }
                      >
                        <Send size={16} />
                        Forward to HR
                      </button>
                    )}

                  {selectedIssue.forwardedAt &&
                    !selectedIssue.hrResponse && (
                      <button
                        type="button"
                        className="issues-hr-button"
                        onClick={() => {
                          setHrResponse("");
                          setShowHRModal(true);
                        }}
                      >
                        <MessageSquare size={16} />
                        Record HR Response
                      </button>
                    )}

                  {selectedIssue.status !== "Resolved" &&
                    selectedIssue.status !== "Closed" && (
                      <button
                        type="button"
                        className="issues-resolve-button"
                        onClick={() => {
                          setResolutionNotes("");
                          setShowResolveModal(true);
                        }}
                      >
                        <CheckCircle2 size={16} />
                        Resolve Issue
                      </button>
                    )}

                  {selectedIssue.status === "Resolved" && (
                    <button
                      type="button"
                      className="issues-close-button"
                      onClick={() =>
                        handleCloseIssue(selectedIssue)
                      }
                    >
                      <CheckCircle2 size={16} />
                      Close Issue
                    </button>
                  )}

                </div>
              </div>

            </div>

          </div>
        </div>
      )}

      {/* HR Response Modal */}
      {showHRModal && selectedIssue && (
        <div
          className="issues-modal-overlay"
          onClick={() => setShowHRModal(false)}
        >
          <div
            className="issues-small-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="issues-modal-header">
              <div>
                <h2>Record HR Response</h2>
                <p>
                  Issue #{selectedIssue.id} — {selectedIssue.title}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowHRModal(false)}
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleHRResponse}>
              <label htmlFor="hrResponse">
                HR Response <span>*</span>
              </label>

              <textarea
                id="hrResponse"
                rows="5"
                value={hrResponse}
                onChange={(e) => setHrResponse(e.target.value)}
                placeholder="Enter the response received from HR..."
                required
              />

              <div className="issues-modal-actions">
                <button
                  type="button"
                  className="issues-cancel-button"
                  onClick={() => setShowHRModal(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="issues-hr-button"
                >
                  <MessageSquare size={16} />
                  Save Response
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

      {/* Resolve Issue Modal */}
      {showResolveModal && selectedIssue && (
        <div
          className="issues-modal-overlay"
          onClick={() => setShowResolveModal(false)}
        >
          <div
            className="issues-small-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="issues-modal-header">
              <div>
                <h2>Resolve Issue</h2>
                <p>
                  Enter how this issue was resolved.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowResolveModal(false)}
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleResolveIssue}>
              <label htmlFor="resolutionNotes">
                Resolution Details <span>*</span>
              </label>

              <textarea
                id="resolutionNotes"
                rows="5"
                value={resolutionNotes}
                onChange={(e) =>
                  setResolutionNotes(e.target.value)
                }
                placeholder="Describe the action taken to resolve the issue..."
                required
              />

              <div className="issues-modal-actions">
                <button
                  type="button"
                  className="issues-cancel-button"
                  onClick={() => setShowResolveModal(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="issues-resolve-button"
                >
                  <CheckCircle2 size={16} />
                  Confirm Resolution
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
}

export default AdminIssues;
