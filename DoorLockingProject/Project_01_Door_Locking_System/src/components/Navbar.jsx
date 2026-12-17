
import { ShieldCheck, UserCircle } from "lucide-react";

import "./Navbar.css";

function Navbar() {
  return (
    <header className="navbar">

      <div className="navbar-title">
        <h2>Employee Access Management</h2>
        <p>Manage employees and door permissions</p>
      </div>

      <div className="navbar-actions">

        <div className="admin-profile">
          <ShieldCheck size={25} />

          <div>
            <strong>Administrator</strong>
            <span>Admin Control Panel</span>
          </div>

          <UserCircle size={29} />

        </div>

      </div>

    </header>
  );
}

export default Navbar;
