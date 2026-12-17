
import { useState } from "react";
import {
  LayoutDashboard,
  Users,
  CalendarDays,
  WashingMachine,
  BedDouble,
  AlertCircle,
  Building2,
  LogOut,
  Menu,
  X,
  ChevronRight,
} from "lucide-react";

import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useGuestHouse } from "../context/GuestHouseContext";

import "../styles/AdminLayout.css";

function AdminLayout() {
  const { currentUser, logout } = useGuestHouse();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const navigationItems = [
    { title: "Dashboard", path: "/admin/dashboard", icon: LayoutDashboard },
    { title: "Manage Users", path: "/admin/users", icon: Users },
    { title: "Cleaning Management", path: "/admin/cleaning", icon: CalendarDays },
    { title: "Washing Machine", path: "/admin/washing-machine", icon: WashingMachine },
    { title: "Bed Management", path: "/admin/beds", icon: BedDouble },
    { title: "Issue Management", path: "/admin/issues", icon: AlertCircle },
  ];

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <div className="app-layout admin-layout">
      {menuOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <aside className={`app-sidebar ${menuOpen ? "sidebar-open" : ""}`}>
        <div className="sidebar-brand">
          <div className="brand-logo">
            <Building2 size={25} />
          </div>

          <div className="brand-details">
            <h2>Guest House</h2>
            <span>Management Portal</span>
          </div>

          <button
            className="mobile-close-button"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            <X size={21} />
          </button>
        </div>

        <div className="sidebar-section">
          <span className="sidebar-section-title">MAIN MENU</span>

          <nav className="sidebar-navigation">
            {navigationItems.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `sidebar-link ${isActive ? "active" : ""}`
                  }
                >
                  <Icon size={19} />
                  <span>{item.title}</span>
                  <ChevronRight className="sidebar-link-arrow" size={16} />
                </NavLink>
              );
            })}
          </nav>
        </div>

        <div className="sidebar-bottom">
          <div className="sidebar-user">
            <div className="sidebar-user-avatar">
              {currentUser?.name?.charAt(0)?.toUpperCase() || "A"}
            </div>

            <div className="sidebar-user-info">
              <strong>{currentUser?.name || "Administrator"}</strong>
              <span>Administrator</span>
            </div>
          </div>

          <button className="sidebar-logout" onClick={handleLogout}>
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      <main className="app-main">
        <header className="app-header">
          <button
            className="mobile-menu-button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={23} />
          </button>

          <div className="header-heading">
            <h3>Administration</h3>
            <p>Guest House Management System</p>
          </div>

          <div className="header-profile">
            <div className="header-profile-avatar">
              {currentUser?.name?.charAt(0)?.toUpperCase() || "A"}
            </div>

            <div>
              <strong>{currentUser?.name || "Admin"}</strong>
              <span>Administrator</span>
            </div>
          </div>
        </header>

        <section className="app-content">
          <Outlet />
        </section>

        <footer className="app-footer">
          <span>© {new Date().getFullYear()} Guest House Management</span>
          <span>Administration Portal</span>
        </footer>
      </main>
    </div>
  );
}

export default AdminLayout;
