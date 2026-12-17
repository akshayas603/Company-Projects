
import { Menu, Bell, UserCircle } from "lucide-react";
import { useGuestHouse } from "../context/GuestHouseContext";

function Header({ title, onMenuClick }) {
  const { currentUser, data } = useGuestHouse();

  // Safely get issue records
  const issues = Array.isArray(data?.issues)
    ? data.issues
    : [];

  // Calculate unresolved issues
  const pendingIssues = issues.filter((issue) => {
    const status = String(issue.status || "").toLowerCase();

    return !["resolved", "closed"].includes(status);
  }).length;

  return (
    <header className="top-header">

      {/* Left Section */}
      <div className="header-left">
        <button
          type="button"
          className="menu-button"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
        >
          <Menu size={23} />
        </button>

        <div className="header-title">
          <h1>{title || "Dashboard"}</h1>
          <p>Guest House Management Portal</p>
        </div>
      </div>

      {/* Right Section */}
      <div className="header-right">

        {/* Notifications */}
        <button
          type="button"
          className="notification-icon"
          title={`${pendingIssues} unresolved issues`}
          aria-label={`${pendingIssues} unresolved issues`}
        >
          <Bell size={20} />

          {pendingIssues > 0 && (
            <span className="notification-dot">
              {pendingIssues > 99 ? "99+" : pendingIssues}
            </span>
          )}
        </button>

        {/* User Profile */}
        <div className="header-profile">
          <UserCircle size={34} />

          <div className="header-profile-details">
            <strong>
              {currentUser?.name || "Guest House Admin"}
            </strong>

            <span>
              {currentUser?.role || "ADMIN"}
            </span>
          </div>
        </div>

      </div>
    </header>
  );
}

export default Header;
