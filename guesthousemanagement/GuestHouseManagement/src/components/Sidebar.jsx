
import { NavLink, useNavigate } from "react-router-dom";

import {
  LayoutDashboard,
  Users,
  CalendarDays,
  WashingMachine,
  BedDouble,
  ClipboardList,
  MapPin,
  LogOut,
  Building2,
  X,
} from "lucide-react";

import { useGuestHouse } from "../context/GuestHouseContext";

function Sidebar({ role, open, onClose }) {
  const navigate = useNavigate();

  const { logout } = useGuestHouse();

  const adminLinks = [
    {
      name: "Dashboard",
      path: "/admin/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "User Management",
      path: "/admin/users",
      icon: Users,
    },
    {
      name: "Cleaning Schedule",
      path: "/admin/cleaning",
      icon: CalendarDays,
    },
    {
      name: "Washing Machine",
      path: "/admin/washing-machine",
      icon: WashingMachine,
    },
    {
      name: "Bed Management",
      path: "/admin/beds",
      icon: BedDouble,
    },
    {
      name: "Issue Management",
      path: "/admin/issues",
      icon: ClipboardList,
    },
  ];

  const userLinks = [
    {
      name: "Dashboard",
      path: "/user/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Kitchen Cleaning",
      path: "/user/cleaning",
      icon: CalendarDays,
    },
    {
      name: "Washing Machine",
      path: "/user/washing-machine",
      icon: WashingMachine,
    },
    {
      name: "Bed Availability",
      path: "/user/beds",
      icon: BedDouble,
    },
    {
      name: "Guest House Location",
      path: "/user/location",
      icon: MapPin,
    },
    {
      name: "Raise an Issue",
      path: "/user/raise-issue",
      icon: ClipboardList,
    },
    {
      name: "My Issues",
      path: "/user/my-issues",
      icon: ClipboardList,
    },
  ];

  const links =
    role === "ADMIN" ? adminLinks : userLinks;

  const handleLogout = () => {
    onClose?.();
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <aside
      className={`sidebar ${open ? "sidebar-open" : ""}`}
      aria-label={`${role === "ADMIN" ? "Admin" : "User"} navigation`}
    >
      {/* Brand */}
      <div className="sidebar-brand">
        <div className="brand-icon">
          <Building2 size={25} />
        </div>

        <div className="brand-details">
          <h2>Guest House</h2>
          <span>Management Portal</span>
        </div>

        <button
          type="button"
          className="sidebar-close"
          onClick={onClose}
          aria-label="Close sidebar"
        >
          <X size={20} />
        </button>
      </div>

      {/* Navigation */}
      <div className="sidebar-section">
        <span className="sidebar-label">
          {role === "ADMIN" ? "ADMIN MENU" : "USER MENU"}
        </span>

        <nav className="sidebar-navigation">
          {links.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end
                className={({ isActive }) =>
                  `sidebar-link ${isActive ? "active" : ""}`
                }
                onClick={() => onClose?.()}
              >
                <Icon size={19} />

                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Logout */}
      <div className="sidebar-bottom">
        <button
          type="button"
          className="logout-button"
          onClick={handleLogout}
        >
          <LogOut size={19} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
