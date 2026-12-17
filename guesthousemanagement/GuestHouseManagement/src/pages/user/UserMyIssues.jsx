
import { useMemo, useState } from "react";
import {
  AlertCircle,
  Search,
  ClipboardList,
  CalendarDays,
  MessageSquare,
  Eye,
  X,
  CheckCircle,
  Clock
} from "lucide-react";

import { useGuestHouse } from "../../context/GuestHouseContext";
import "../../styles/UserIssues.css";

function UserMyIssues() {
  const { data, currentUser } = useGuestHouse();

  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [selectedIssue, setSelectedIssue] = useState(null);

  const issues = data?.issues || [];

  const myIssues = useMemo(() => {
    return issues.filter((issue) => {
      const reporterId = issue.userId ?? issue.reportedById;

      return (
        Number(reporterId) === Number(currentUser?.id) ||
        (
          reporterId == null &&
          issue.reportedBy === currentUser?.name
        )
      );
    });
  }, [issues, currentUser]);

  const filteredIssues = useMemo(() => {
    return myIssues.filter((issue) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        issue.title?.toLowerCase().includes(search) ||
        issue.category?.toLowerCase().includes(search) ||
        issue.description?.toLowerCase().includes(search) ||
        String(issue.id).includes(search);

      const matchesStatus =
        filterStatus === "All" ||
        issue.status === filterStatus;

      return matchesSearch && matchesStatus;
    });
  }, [myIssues, searchTerm, filterStatus]);

  const submittedCount = myIssues.length;

  const activeCount = myIssues.filter((issue) =>
    ["Submitted", "In Progress", "Forwarded to HR", "HR Responded"]
      .includes(issue.status)
  ).length;

  const resolvedCount = myIssues.filter((issue) =>
    ["Resolved", "Closed"].includes(issue.status)
  ).length;

  const formatDate = (date) => {
    if (!date) return "Not available";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Not available";
    }

    return parsedDate.toLocaleString();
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
        return "responded";

      case "Resolved":
      case "Closed":
        return "resolved";

      default:
        return "submitted";
    }
  };

  return (
    <div className="user-issues-page">

      <div className="user-issues-heading">
        <div>
          <span className="user-issues-eyebrow">
            COMPLAINT TRACKING
          </span>

          <h1>My Issues</h1>

          <p>
            Track the complaints you have submitted.
          </p>
        </div>

        <div className="user-issues-heading-icon">
          <ClipboardList size={29} />
        </div>
      </div>

      {/* Statistics */}
      <div className="user-my-issue-stats">

        <div className="user-my-issue-stat">
          <div className="stat-icon blue">
            <ClipboardList size={21} />
          </div>

          <div>
            <h3>{submittedCount}</h3>
            <p>Total Issues</p>
          </div>
        </div>

        <div className="user-my-issue-stat">
          <div className="stat-icon orange">
            <Clock size={21} />
          </div>

          <div>
            <h3>{activeCount}</h3>
            <p>Active Issues</p>
          </div>
        </div>

        <div className="user-my-issue-stat">
          <div className="stat-icon green">
            <CheckCircle size={21} />
          </div>

          <div>
            <h3>{resolvedCount}</h3>
            <p>Resolved Issues</p>
          </div>
        </div>

      </div>

      {/* Filters */}
      <div className="user-my-issue-toolbar">

        <div className="user-my-issue-search">
          <Search size={18} />

          <input
            type="text"
            placeholder="Search by title, category or ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
        >
          <option value="All">All Statuses</option>
          <option value="Submitted">Submitted</option>
          <option value="In Progress">In Progress</option>
          <option value="Forwarded to HR">Forwarded to HR</option>
          <option value="HR Responded">HR Responded</option>
          <option value="Resolved">Resolved</option>
          <option value="Closed">Closed</option>
        </select>

      </div>

      {/* Issue List */}
      <div className="user-my-issues-list">

        {filteredIssues.length === 0 ? (
          <div className="user-my-issues-empty">
            <AlertCircle size={42} />

            <h3>
              {myIssues.length === 0
                ? "No issues submitted yet"
                : "No matching issues found"}
            </h3>

            <p>
              {myIssues.length === 0
                ? "Your submitted complaints will appear here."
                : "Try changing your search or status filter."}
            </p>
          </div>
        ) : (
          filteredIssues.map((issue) => (
            <div className="user-my-issue-card" key={issue.id}>

              <div className="user-my-issue-card-top">

                <div>
                  <span className="user-my-issue-id">
                    ISSUE #{issue.id}
                  </span>

                  <h3>{issue.title}</h3>
                </div>

                <span
                  className={`user-issue-status ${getStatusClass(issue.status)}`}
                >
                  {issue.status || "Submitted"}
                </span>

              </div>

              <div className="user-my-issue-details">

                <span>
                  <ClipboardList size={15} />
                  {issue.category}
                </span>

                <span>
                  <CalendarDays size={15} />
                  {formatDate(issue.reportedAt)}
                </span>

              </div>

              <p className="user-my-issue-description">
                {issue.description}
              </p>

              {issue.hrResponse && (
                <div className="user-my-issue-response">
                  <MessageSquare size={17} />

                  <div>
                    <strong>HR Response</strong>
                    <p>{issue.hrResponse}</p>
                  </div>
                </div>
              )}

              <div className="user-my-issue-footer">

                <span>
                  {issue.resolvedAt
                    ? `Resolved: ${formatDate(issue.resolvedAt)}`
                    : issue.forwardedAt
                      ? `Forwarded: ${formatDate(issue.forwardedAt)}`
                      : "Awaiting review"}
                </span>

                <button
                  type="button"
                  onClick={() => setSelectedIssue(issue)}
                >
                  <Eye size={16} />
                  View Details
                </button>

              </div>

            </div>
          ))
        )}

      </div>

      {/* Details Modal */}
      {selectedIssue && (
        <div
          className="user-issue-modal-overlay"
          onClick={() => setSelectedIssue(null)}
        >
          <div
            className="user-issue-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="user-issue-modal-header">
              <div>
                <span>ISSUE #{selectedIssue.id}</span>
                <h2>{selectedIssue.title}</h2>
              </div>

              <button
                type="button"
                onClick={() => setSelectedIssue(null)}
                aria-label="Close details"
              >
                <X size={21} />
              </button>
            </div>

            <div className="user-issue-modal-body">

              <div className="user-issue-modal-row">
                <strong>Category</strong>
                <span>{selectedIssue.category}</span>
              </div>

              <div className="user-issue-modal-row">
                <strong>Status</strong>
                <span
                  className={`user-issue-status ${getStatusClass(selectedIssue.status)}`}
                >
                  {selectedIssue.status || "Submitted"}
                </span>
              </div>

              <div className="user-issue-modal-row">
                <strong>Reported Date</strong>
                <span>{formatDate(selectedIssue.reportedAt)}</span>
              </div>

              <div className="user-issue-modal-description">
                <strong>Description</strong>
                <p>{selectedIssue.description}</p>
              </div>

              {selectedIssue.photo && (
                <div className="user-issue-modal-description">
                  <strong>Attached Photo</strong>
                  <img
                    src={selectedIssue.photo}
                    alt="Reported issue"
                  />
                </div>
              )}

              {selectedIssue.hrResponse && (
                <div className="user-issue-modal-description">
                  <strong>HR Response</strong>
                  <p>{selectedIssue.hrResponse}</p>
                </div>
              )}

              {selectedIssue.resolutionNotes && (
                <div className="user-issue-modal-description">
                  <strong>Resolution Details</strong>
                  <p>{selectedIssue.resolutionNotes}</p>
                </div>
              )}

              {selectedIssue.forwardedAt && (
                <div className="user-issue-modal-row">
                  <strong>Forwarded to HR</strong>
                  <span>{formatDate(selectedIssue.forwardedAt)}</span>
                </div>
              )}

              {selectedIssue.resolvedAt && (
                <div className="user-issue-modal-row">
                  <strong>Resolved Date</strong>
                  <span>{formatDate(selectedIssue.resolvedAt)}</span>
                </div>
              )}

            </div>

            <div className="user-issue-modal-footer">
              <button
                type="button"
                onClick={() => setSelectedIssue(null)}
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

export default UserMyIssues;
