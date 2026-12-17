
import { useMemo } from "react";
import {
  Users,
  BedDouble,
  Bed,
  WashingMachine,
  ClipboardCheck,
  AlertCircle,
  CheckCircle2,
  Clock,
  ArrowUpRight,
  CalendarDays,
  MapPin,
  Plus,
  ChevronRight,
  Activity
} from "lucide-react";

import { Link } from "react-router-dom";
import { useGuestHouse } from "../../context/GuestHouseContext";
import "../../styles/AdminDashboard.css";

function AdminDashboard() {
  const { data } = useGuestHouse();

  const stats = useMemo(() => {
    const users = data?.users || [];
    const beds = data?.beds || [];
    const cleaning = data?.cleaningSchedules || [];
    const issues = data?.issues || [];
    const machine = data?.washingMachine || {};

    const employees = users.filter(
      (user) => user.role === "USER"
    );

    const availableBeds = beds.filter(
      (bed) => bed.status === "Available"
    ).length;

    const occupiedBeds = beds.filter(
      (bed) => bed.status === "Occupied"
    ).length;

    const pendingCleaning = cleaning.filter(
      (task) => task.status !== "Completed"
    ).length;

    const resolvedIssues = issues.filter(
      (issue) =>
        issue.status === "Resolved" ||
        issue.status === "Closed"
    ).length;

    const pendingIssues = issues.length - resolvedIssues;

    return {
      totalUsers: employees.length,
      totalBeds: beds.length,
      availableBeds,
      occupiedBeds,
      pendingCleaning,
      totalIssues: issues.length,
      pendingIssues,
      resolvedIssues,
      machineStatus: machine.status || "Available"
    };
  }, [data]);

  const recentIssues = [...(data?.issues || [])]
    .sort(
      (a, b) =>
        new Date(b.reportedAt) - new Date(a.reportedAt)
    )
    .slice(0, 5);

  const upcomingCleaning = [...(data?.cleaningSchedules || [])]
    .filter((task) => task.status !== "Completed")
    .sort(
      (a, b) => new Date(a.date) - new Date(b.date)
    )
    .slice(0, 5);

  const getUserName = (userId) => {
    const user = data?.users?.find(
      (item) => String(item.id) === String(userId)
    );

    return user?.name || "Unassigned";
  };

  const formatDate = (date) => {
    if (!date) return "Not specified";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
  };

  const getStatusClass = (status) => {
    return (status || "pending")
      .toLowerCase()
      .replace(/\s+/g, "-");
  };

  const guestHouse = data?.guestHouse || {};

  return (
    <div className="admin-dashboard">

      {/* PAGE HEADER */}
      <div className="admin-page-heading">
        <div>
          <span className="admin-eyebrow">
            MANAGEMENT OVERVIEW
          </span>

          <h1>Dashboard</h1>

          <p>
            Welcome back! Here is what is happening
            in your guest house today.
          </p>
        </div>

        <div className="dashboard-date">
          <CalendarDays size={18} />

          <span>
            {new Date().toLocaleDateString("en-IN", {
              weekday: "long",
              day: "numeric",
              month: "long",
              year: "numeric"
            })}
          </span>
        </div>
      </div>

      {/* STATISTICS */}
      <div className="admin-stats-grid">

        <StatCard
          title="Total Employees"
          value={stats.totalUsers}
          icon={<Users />}
          color="blue"
          description="Registered employees"
          link="/admin/users"
        />

        <StatCard
          title="Available Beds"
          value={stats.availableBeds}
          icon={<BedDouble />}
          color="green"
          description={`${stats.occupiedBeds} beds occupied`}
          link="/admin/beds"
        />

        <StatCard
          title="Occupied Beds"
          value={stats.occupiedBeds}
          icon={<Bed />}
          color="orange"
          description={`${stats.totalBeds} total beds`}
          link="/admin/beds"
        />

        <StatCard
          title="Pending Cleaning"
          value={stats.pendingCleaning}
          icon={<ClipboardCheck />}
          color="purple"
          description="Tasks awaiting completion"
          link="/admin/cleaning"
        />

        <StatCard
          title="Total Issues"
          value={stats.totalIssues}
          icon={<AlertCircle />}
          color="red"
          description={`${stats.pendingIssues} need attention`}
          link="/admin/issues"
        />

        <StatCard
          title="Resolved Issues"
          value={stats.resolvedIssues}
          icon={<CheckCircle2 />}
          color="teal"
          description="Resolved or closed complaints"
          link="/admin/issues"
        />

      </div>

      {/* MAIN CONTENT */}
      <div className="admin-dashboard-main">

        {/* LEFT COLUMN */}
        <div className="admin-dashboard-left">

          {/* BED OVERVIEW */}
          <section className="admin-panel">
            <div className="admin-panel-heading">
              <div>
                <h2>Bed Availability</h2>
                <p>Current accommodation status</p>
              </div>

              <Link to="/admin/beds" className="admin-text-link">
                Manage Beds <ArrowUpRight size={15} />
              </Link>
            </div>

            <div className="bed-summary">

              <div className="bed-summary-item available">
                <div className="bed-summary-icon">
                  <BedDouble size={22} />
                </div>

                <div>
                  <h3>{stats.availableBeds}</h3>
                  <span>Available</span>
                </div>
              </div>

              <div className="bed-summary-item occupied">
                <div className="bed-summary-icon">
                  <Users size={22} />
                </div>

                <div>
                  <h3>{stats.occupiedBeds}</h3>
                  <span>Occupied</span>
                </div>
              </div>

              <div className="bed-summary-item total">
                <div className="bed-summary-icon">
                  <Bed size={22} />
                </div>

                <div>
                  <h3>{stats.totalBeds}</h3>
                  <span>Total Beds</span>
                </div>
              </div>

            </div>

            <div className="bed-progress">
              <div
                className="bed-progress-fill"
                style={{
                  width:
                    stats.totalBeds > 0
                      ? `${(stats.occupiedBeds / stats.totalBeds) * 100}%`
                      : "0%"
                }}
              />
            </div>

            <p className="bed-progress-label">
              {stats.totalBeds > 0
                ? Math.round(
                    (stats.occupiedBeds / stats.totalBeds) * 100
                  )
                : 0}
              % occupancy
            </p>
          </section>

          {/* WASHING MACHINE */}
          <section className="admin-panel">
            <div className="admin-panel-heading">
              <div>
                <h2>Washing Machine</h2>
                <p>Live machine availability</p>
              </div>

              <Link
                to="/admin/washing-machine"
                className="admin-text-link"
              >
                View Details <ArrowUpRight size={15} />
              </Link>
            </div>

            <div className="machine-overview">

              <div className="machine-icon">
                <WashingMachine size={34} />
              </div>

              <div className="machine-information">
                <h3>Guest House Washing Machine</h3>

                <span
                  className={`status-badge ${getStatusClass(
                    stats.machineStatus
                  )}`}
                >
                  <span className="status-dot" />
                  {stats.machineStatus}
                </span>

                {stats.machineStatus === "In Use" && (
                  <p>
                    Currently used by{" "}
                    <strong>
                      {getUserName(
                        data?.washingMachine?.currentUserId
                      )}
                    </strong>
                  </p>
                )}

                {stats.machineStatus === "In Use" && (
                  <p>
                    Started:{" "}
                    {data?.washingMachine?.startedAt
                      ? new Date(
                          data.washingMachine.startedAt
                        ).toLocaleString("en-IN")
                      : "Not available"}
                  </p>
                )}
              </div>

            </div>
          </section>

          {/* RECENT ISSUES */}
          <section className="admin-panel">
            <div className="admin-panel-heading">
              <div>
                <h2>Recent Issues</h2>
                <p>Latest complaints submitted by employees</p>
              </div>

              <Link
                to="/admin/issues"
                className="admin-text-link"
              >
                View All <ArrowUpRight size={15} />
              </Link>
            </div>

            {recentIssues.length === 0 ? (
              <div className="admin-empty-state">
                <CheckCircle2 size={30} />
                <h3>No issues reported</h3>
                <p>There are no complaints to display.</p>
              </div>
            ) : (
              <div className="admin-issue-list">
                {recentIssues.map((issue) => (
                  <div
                    className="admin-issue-item"
                    key={issue.id}
                  >
                    <div className="issue-category-icon">
                      <AlertCircle size={19} />
                    </div>

                    <div className="issue-details">
                      <h4>{issue.title}</h4>
                      <p>
                        {issue.category} ·{" "}
                        {getUserName(issue.userId)}
                      </p>
                      <span>
                        {formatDate(issue.reportedAt)}
                      </span>
                    </div>

                    <span
                      className={`status-badge ${getStatusClass(
                        issue.status
                      )}`}
                    >
                      {issue.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>

        </div>

        {/* RIGHT COLUMN */}
        <div className="admin-dashboard-right">

          {/* CLEANING SCHEDULE */}
          <section className="admin-panel">
            <div className="admin-panel-heading">
              <div>
                <h2>Kitchen Cleaning</h2>
                <p>Upcoming cleaning assignments</p>
              </div>

              <Link
                to="/admin/cleaning"
                className="admin-text-link"
              >
                View All
              </Link>
            </div>

            {upcomingCleaning.length === 0 ? (
              <div className="admin-empty-state">
                <CalendarDays size={28} />
                <p>No upcoming cleaning schedules.</p>
              </div>
            ) : (
              <div className="cleaning-list">
                {upcomingCleaning.map((task) => (
                  <div
                    className="cleaning-item"
                    key={task.id}
                  >
                    <div className="cleaning-date">
                      <span>
                        {task.date
                          ? new Date(task.date).getDate()
                          : "--"}
                      </span>

                      <small>
                        {task.date
                          ? new Date(task.date).toLocaleDateString(
                              "en-IN",
                              { month: "short" }
                            )
                          : "---"}
                      </small>
                    </div>

                    <div className="cleaning-details">
                      <h4>{getUserName(task.assignedUserId)}</h4>

                      <p>Kitchen Cleaning</p>

                      <span
                        className={`status-badge ${getStatusClass(
                          task.status
                        )}`}
                      >
                        {task.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <Link
              to="/admin/cleaning"
              className="admin-primary-link"
            >
              <Plus size={17} />
              Create Cleaning Schedule
            </Link>
          </section>

          {/* QUICK ACTIONS */}
          <section className="admin-panel">
            <div className="admin-panel-heading">
              <div>
                <h2>Quick Actions</h2>
                <p>Frequently used management tools</p>
              </div>
            </div>

            <div className="admin-quick-actions">

              <QuickAction
                icon={<Users />}
                label="Add Employee"
                path="/admin/users"
              />

              <QuickAction
                icon={<CalendarDays />}
                label="Create Schedule"
                path="/admin/cleaning"
              />

              <QuickAction
                icon={<BedDouble />}
                label="Manage Beds"
                path="/admin/beds"
              />

              <QuickAction
                icon={<AlertCircle />}
                label="Manage Issues"
                path="/admin/issues"
              />

            </div>
          </section>

          {/* GUEST HOUSE INFORMATION */}
          <section className="admin-panel guest-house-card">
            <div className="admin-panel-heading">
              <div>
                <h2>Guest House Information</h2>
                <p>Accommodation details</p>
              </div>

              <Activity size={20} />
            </div>

            <h3>{guestHouse.name || "Guest House"}</h3>

            <div className="guest-house-address">
              <MapPin size={19} />

              <p>
                {guestHouse.address ||
                  "Address not configured"}
              </p>
            </div>

            {guestHouse.locationDetails && (
              <p className="location-description">
                {guestHouse.locationDetails}
              </p>
            )}

            {guestHouse.mapLink && (
              <a
                href={guestHouse.mapLink}
                target="_blank"
                rel="noreferrer"
                className="admin-map-link"
              >
                View Location on Map
                <ArrowUpRight size={16} />
              </a>
            )}
          </section>

          {/* ISSUE SUMMARY */}
          <section className="admin-panel issue-summary">
            <div className="admin-panel-heading">
              <div>
                <h2>Issue Summary</h2>
                <p>Complaint resolution overview</p>
              </div>
            </div>

            <div className="issue-summary-row">
              <span>
                <Clock size={17} />
                Pending Issues
              </span>

              <strong>{stats.pendingIssues}</strong>
            </div>

            <div className="issue-summary-row">
              <span>
                <CheckCircle2 size={17} />
                Resolved Issues
              </span>

              <strong>{stats.resolvedIssues}</strong>
            </div>

            <Link
              to="/admin/issues"
              className="admin-view-issues"
            >
              Manage Complaints
              <ChevronRight size={17} />
            </Link>
          </section>

        </div>
      </div>
    </div>
  );
}

function StatCard({
  title,
  value,
  icon,
  color,
  description,
  link
}) {
  return (
    <Link to={link} className="admin-stat-card">
      <div className={`stat-icon ${color}`}>
        {icon}
      </div>

      <div className="stat-card-content">
        <span>{title}</span>
        <h2>{value}</h2>
        <p>{description}</p>
      </div>

      <ArrowUpRight
        className="stat-arrow"
        size={18}
      />
    </Link>
  );
}

function QuickAction({ icon, label, path }) {
  return (
    <Link to={path} className="quick-action-item">
      <span>{icon}</span>
      <strong>{label}</strong>
      <ChevronRight size={17} />
    </Link>
  );
}

export default AdminDashboard;
