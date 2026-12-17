
import { useState } from "react";

import {
  LayoutDashboard,
  CalendarDays,
  WashingMachine,
  BedDouble,
  MapPin,
  AlertCircle,
  PlusCircle,
  Building2,
  LogOut,
  Menu,
  X,
  ChevronRight,
} from "lucide-react";

import {
  NavLink,
  Outlet,
  useNavigate,
} from "react-router-dom";

import { useGuestHouse } from "../context/GuestHouseContext";
import "../styles/UserLayout.css";

function UserLayout() {
  const { currentUser, logout } = useGuestHouse();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const navigationItems = [
    {
      title: "Dashboard",
      path: "/user/dashboard",
      icon: LayoutDashboard,
    },
    {
      title: "Cleaning Schedule",
      path: "/user/cleaning",
      icon: CalendarDays,
    },
    {
      title: "Washing Machine",
      path: "/user/washing-machine",
      icon: WashingMachine,
    },
    {
      title: "My Bed",
      path: "/user/beds",
      icon: BedDouble,
    },
    {
      title: "Guest House Location",
      path: "/user/location",
      icon: MapPin,
    },
    {
      title: "My Issues",
      path: "/user/my-issues",
      icon: AlertCircle,
    },
    {
      title: "Raise an Issue",
      path: "/user/raise-issue",
      icon: PlusCircle,
    },
  ];

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <div className="app-layout user-layout">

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
            <span>User Portal</span>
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
          <span className="sidebar-section-title">
            USER MENU
          </span>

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

                  <ChevronRight
                    className="sidebar-link-arrow"
                    size={16}
                  />
                </NavLink>
              );
            })}
          </nav>
        </div>

        <div className="sidebar-bottom">
          <div className="sidebar-user">
            <div className="sidebar-user-avatar">
              {currentUser?.name?.charAt(0)?.toUpperCase() || "U"}
            </div>

            <div className="sidebar-user-info">
              <strong>{currentUser?.name || "Guest User"}</strong>
              <span>Guest House User</span>
            </div>
          </div>

          <button
            className="sidebar-logout"
            onClick={handleLogout}
          >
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
            <h3>User Portal</h3>
            <p>Guest House Management System</p>
          </div>

          <div className="header-profile">
            <div className="header-profile-avatar">
              {currentUser?.name?.charAt(0)?.toUpperCase() || "U"}
            </div>

            <div>
              <strong>{currentUser?.name || "User"}</strong>
              <span>Guest House User</span>
            </div>
          </div>
        </header>

        <section className="app-content">
          <Outlet />
        </section>

        <footer className="app-footer">
          <span>© {new Date().getFullYear()} Guest House Management</span>
          <span>User Portal</span>
        </footer>

      </main>
    </div>
  );
}

export default UserLayout;
