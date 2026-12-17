
import { NavLink } from "react-router-dom";

import {
  LayoutDashboard,
  Users,
  History,
  ShieldCheck,
  LockKeyhole,
} from "lucide-react";

import "./Sidebar.css";

function Sidebar() {
  return (
    <aside className="sidebar">

      <div className="sidebar-brand">
        <div className="brand-icon">
          <LockKeyhole size={25} />
        </div>

        <div>
          <h2>DoorSecure</h2>
          <p>Access Management</p>
        </div>
      </div>

      <div className="sidebar-section">
        <p className="menu-heading">MAIN MENU</p>

        <nav className="sidebar-menu">

          <NavLink to="/dashboard" className={({ isActive }) =>
            isActive ? "menu-link active" : "menu-link"
          }>
            <LayoutDashboard size={19} />
            <span>Dashboard</span>
          </NavLink>

          <NavLink to="/employees" className={({ isActive }) =>
            isActive ? "menu-link active" : "menu-link"
          }>
            <Users size={19} />
            <span>Employees</span>
          </NavLink>

          <NavLink to="/access-history" className={({ isActive }) =>
            isActive ? "menu-link active" : "menu-link"
          }>
            <History size={19} />
            <span>Access History</span>
          </NavLink>

        </nav>
      </div>

      <div className="sidebar-footer">
        <div className="security-icon">
          <ShieldCheck size={20} />
        </div>

        <div>
          <strong>Secure Access</strong>
          <p>Admin Control Panel</p>
        </div>
      </div>

    </aside>
  );
}

export default Sidebar;
