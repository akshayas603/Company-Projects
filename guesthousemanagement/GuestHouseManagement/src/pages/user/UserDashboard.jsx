
import { useMemo } from "react";
import { Link } from "react-router-dom";

import {
  BedDouble,
  WashingMachine,
  CalendarDays,
  MapPin,
  ClipboardList,
  AlertCircle,
  CheckCircle2,
  Clock,
  ArrowRight,
  PlusCircle,
  Building2
} from "lucide-react";

import { useGuestHouse } from "../../context/GuestHouseContext";
import "../../styles/UserDashboard.css";

function UserDashboard() {
  const { data, currentUser } = useGuestHouse();

  // Application data
  const beds = data?.beds || [];
  const schedules = data?.cleaningSchedules || [];
  const issues = data?.issues || [];
  const users = data?.users || [];

  const machine = data?.washingMachine || {
    status: "Available",
    currentUserId: null,
    startedAt: null
  };

  const guestHouse = data?.guestHouse || {};

  // Logged-in user ID
  const currentUserId = currentUser?.id;

  // My cleaning tasks
  const myCleaningTasks = useMemo(() => {
    if (currentUserId == null) return [];

    return schedules
      .filter(
        (task) =>
          String(task.assignedUserId) === String(currentUserId)
      )
      .sort(
        (a, b) =>
          new Date(a.date || 0) - new Date(b.date || 0)
      );
  }, [schedules, currentUserId]);

  // My reported issues
  const myIssues = useMemo(() => {
    if (currentUserId == null) return [];

    return issues
      .filter(
        (issue) =>
          String(
            issue.reportedById ?? issue.userId ?? ""
          ) === String(currentUserId)
      )
      .sort(
        (a, b) =>
          new Date(b.reportedAt || 0) -
          new Date(a.reportedAt || 0)
      );
  }, [issues, currentUserId]);

  // Bed availability
  const availableBeds = beds.filter(
    (bed) =>
      String(bed.status || "").toLowerCase() === "available"
  ).length;

  const occupiedBeds = beds.filter(
    (bed) =>
      String(bed.status || "").toLowerCase() === "occupied"
  ).length;

  // Current user's assigned bed
  const myBed = beds.find(
    (bed) =>
      String(bed.occupantId ?? "") === String(currentUserId ?? "")
  );

  // Cleaning task statistics
  const pendingTasks = myCleaningTasks.filter(
    (task) =>
      !["completed", "pending verification"].includes(
        String(task.status || "").toLowerCase()
      )
  ).length;

  // Open issues
  const pendingIssues = myIssues.filter(
    (issue) =>
      !["resolved", "closed"].includes(
        String(issue.status || "").toLowerCase()
      )
  ).length;

  // Next pending cleaning task
  const nextTask = myCleaningTasks.find(
    (task) =>
      !["completed", "pending verification"].includes(
        String(task.status || "").toLowerCase()
      )
  );

  // Washing machine user
  const machineUser = users.find(
    (user) =>
      String(user.id) === String(machine.currentUserId)
  );

  const machineInUse =
    String(machine.status || "").toLowerCase() === "in use";

  // Date formatting
  const formatDate = (value) => {
    if (!value) return "Not scheduled";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
      return String(value);
    }

    return date.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
  };

  // Issue status styling
  const getIssueStatusClass = (status) => {
    const value = String(status || "").toLowerCase();

    if (
      value.includes("resolved") ||
      value.includes("closed")
    ) {
      return "status-success";
    }

    if (
      value.includes("hr")
    ) {
      return "status-info";
    }

    if (
      value.includes("progress") ||
      value.includes("forwarded")
    ) {
      return "status-warning";
    }

    return "status-pending";
  };

  return (
    <div className="user-dashboard">

      {/* WELCOME SECTION */}
      <div className="user-welcome">
        <div>
          <span className="welcome-label">
            USER PORTAL
          </span>

          <h1>
            Welcome, {currentUser?.name || "User"}!
          </h1>

          <p>
            Here is an overview of your guest house activities.
          </p>
        </div>

        <div className="welcome-icon">
          <Building2 size={30} />
        </div>
      </div>

      {/* STATISTICS */}
      <section className="user-stat-grid">

        <div className="user-stat-card">
          <div className="user-stat-icon purple">
            <CalendarDays size={22} />
          </div>

          <div>
            <p>My Cleaning Tasks</p>
            <h2>{myCleaningTasks.length}</h2>
            <span>{pendingTasks} pending tasks</span>
          </div>
        </div>

        <div className="user-stat-card">
          <div className="user-stat-icon blue">
            <WashingMachine size={22} />
          </div>

          <div>
            <p>Washing Machine</p>
            <h2>
              {machineInUse ? "In Use" : "Available"}
            </h2>

            <span>
              {machineInUse
                ? `Used by ${machineUser?.name || "another user"}`
                : "Ready to use"}
            </span>
          </div>
        </div>

        <div className="user-stat-card">
          <div className="user-stat-icon green">
            <BedDouble size={22} />
          </div>

          <div>
            <p>Available Beds</p>
            <h2>{availableBeds}</h2>

            <span>
              {occupiedBeds} occupied beds
            </span>
          </div>
        </div>

        <div className="user-stat-card">
          <div className="user-stat-icon orange">
            <AlertCircle size={22} />
          </div>

          <div>
            <p>My Open Issues</p>
            <h2>{pendingIssues}</h2>

            <span>
              {myIssues.length} total reported
            </span>
          </div>
        </div>

      </section>

      {/* MAIN DASHBOARD */}
      <section className="user-dashboard-grid">

        {/* CLEANING TASKS */}
        <div className="user-panel-card">

          <div className="user-panel-heading">
            <div>
              <h2>My Kitchen Cleaning</h2>
              <p>Your assigned cleaning schedule</p>
            </div>

            <Link
              to="/user/cleaning"
              className="user-text-link"
            >
              View all <ArrowRight size={15} />
            </Link>
          </div>

          {nextTask ? (
            <div className="next-cleaning-task">

              <div className="task-icon">
                <CalendarDays size={22} />
              </div>

              <div className="task-content">
                <h3>
                  {nextTask.description || "Kitchen Cleaning"}
                </h3>

                <p>
                  Scheduled date: {formatDate(nextTask.date)}
                </p>

                <span className="task-status">
                  {nextTask.status || "Assigned"}
                </span>
              </div>

              <Link
                to="/user/cleaning"
                className="small-action-link"
                aria-label="Open cleaning tasks"
              >
                <ArrowRight size={18} />
              </Link>

            </div>
          ) : (
            <div className="user-empty-state">
              <CheckCircle2 size={28} />

              <h3>No pending cleaning tasks</h3>

              <p>
                You do not have any upcoming cleaning tasks assigned.
              </p>
            </div>
          )}

          <div className="user-panel-footer">
            <Clock size={15} />
            {pendingTasks} task(s) need your attention
          </div>

        </div>

        {/* WASHING MACHINE */}
        <div className="user-panel-card">

          <div className="user-panel-heading">
            <div>
              <h2>Washing Machine</h2>
              <p>Current machine availability</p>
            </div>

            <WashingMachine
              size={22}
              className="heading-icon"
            />
          </div>

          <div className="machine-status-box">

            <span
              className={
                machineInUse
                  ? "machine-indicator in-use"
                  : "machine-indicator available"
              }
            />

            <div>
              <h3>
                {machineInUse
                  ? "Currently In Use"
                  : "Available"}
              </h3>

              <p>
                {machineInUse
                  ? `Current user: ${machineUser?.name || "Another user"}`
                  : "The washing machine is ready to use."}
              </p>

              {machine.startedAt && machineInUse && (
                <small>
                  Started:{" "}
                  {new Date(machine.startedAt).toLocaleString("en-IN")}
                </small>
              )}
            </div>

          </div>

          <Link
            to="/user/washing-machine"
            className="user-primary-link"
          >
            Manage Washing Machine
            <ArrowRight size={16} />
          </Link>

        </div>

        {/* BED AVAILABILITY */}
        <div className="user-panel-card">

          <div className="user-panel-heading">
            <div>
              <h2>Bed Availability</h2>
              <p>Guest house accommodation</p>
            </div>

            <BedDouble
              size={22}
              className="heading-icon"
            />
          </div>

          <div className="bed-summary">

            <div>
              <span className="bed-number available-number">
                {availableBeds}
              </span>
              <p>Available</p>
            </div>

            <div>
              <span className="bed-number occupied-number">
                {occupiedBeds}
              </span>
              <p>Occupied</p>
            </div>

            <div>
              <span className="bed-number total-number">
                {beds.length}
              </span>
              <p>Total Beds</p>
            </div>

          </div>

          <div className="machine-status-box">
            <div>
              <h3>Your Accommodation</h3>

              <p>
                {myBed
                  ? `You are assigned to Bed ${myBed.bedNumber}.`
                  : "No bed has been assigned to you yet."}
              </p>
            </div>
          </div>

          <Link
            to="/user/beds"
            className="user-primary-link"
          >
            View Bed Details
            <ArrowRight size={16} />
          </Link>

        </div>

        {/* GUEST HOUSE LOCATION */}
        <div className="user-panel-card">

          <div className="user-panel-heading">
            <div>
              <h2>Guest House Location</h2>
              <p>Address and location information</p>
            </div>

            <MapPin
              size={22}
              className="heading-icon"
            />
          </div>

          <div className="location-preview">

            <div className="location-icon">
              <MapPin size={22} />
            </div>

            <div>
              <h3>
                {guestHouse.name || "Guest House"}
              </h3>

              <p>
                {guestHouse.address ||
                  guestHouse.location ||
                  "Location details have not been added yet."}
              </p>
            </div>

          </div>

          <Link
            to="/user/location"
            className="user-primary-link"
          >
            View Location
            <ArrowRight size={16} />
          </Link>

        </div>

      </section>

      {/* RECENT ISSUES */}
      <section className="user-panel-card recent-issues-card">

        <div className="user-panel-heading">
          <div>
            <h2>My Recent Issues</h2>
            <p>Track the issues you have reported</p>
          </div>

          <Link
            to="/user/my-issues"
            className="user-text-link"
          >
            View all <ArrowRight size={15} />
          </Link>
        </div>

        {myIssues.length > 0 ? (

          <div className="user-issue-list">

            {myIssues.slice(0, 4).map((issue) => (

              <div
                className="user-issue-row"
                key={issue.id}
              >

                <div className="issue-list-icon">
                  <ClipboardList size={19} />
                </div>

                <div className="issue-list-content">
                  <h3>
                    {issue.title || issue.category || "Guest House Issue"}
                  </h3>

                  <p>
                    {issue.category || "General"} ·{" "}
                    {formatDate(issue.reportedAt)}
                  </p>
                </div>

                <span
                  className={`issue-status ${getIssueStatusClass(
                    issue.status
                  )}`}
                >
                  {issue.status || "Submitted"}
                </span>

              </div>

            ))}

          </div>

        ) : (

          <div className="user-empty-state">
            <ClipboardList size={28} />

            <h3>No issues reported</h3>

            <p>
              You have not submitted any guest house issues yet.
            </p>
          </div>

        )}

        <Link
          to="/user/raise-issue"
          className="report-issue-link"
        >
          <PlusCircle size={17} />
          Report a New Issue
        </Link>

      </section>

    </div>
  );
}

export default UserDashboard;
