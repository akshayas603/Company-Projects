
import { useMemo, useState } from "react";
import {
  Search,
  Plus,
  Pencil,
  UserCheck,
  UserX,
  Users,
  X
} from "lucide-react";

import { useGuestHouse } from "../../context/GuestHouseContext";

function UsersPage() {
  const { data, addUser, editUser, toggleUserStatus } = useGuestHouse();

  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const emptyForm = {
    name: "",
    employeeId: "",
    department: "",
    email: "",
    mobile: "",
    password: "user123",
    status: "Active"
  };

  const [form, setForm] = useState(emptyForm);

  const employees = data.users.filter((user) => user.role === "USER");

  const departments = [
    "All",
    ...new Set(employees.map((user) => user.department).filter(Boolean))
  ];

  const filteredUsers = useMemo(() => {
    return employees.filter((user) => {
      const term = search.toLowerCase();

      const matchesSearch =
        user.name.toLowerCase().includes(term) ||
        user.employeeId.toLowerCase().includes(term) ||
        user.email.toLowerCase().includes(term) ||
        user.mobile.includes(term);

      const matchesDepartment =
        departmentFilter === "All" ||
        user.department === departmentFilter;

      const matchesStatus =
        statusFilter === "All" ||
        user.status === statusFilter;

      return matchesSearch && matchesDepartment && matchesStatus;
    });
  }, [employees, search, departmentFilter, statusFilter]);

  const openAddForm = () => {
    setEditingUser(null);
    setForm(emptyForm);
    setError("");
    setShowForm(true);
  };

  const openEditForm = (user) => {
    setEditingUser(user);
    setForm({
      name: user.name,
      employeeId: user.employeeId,
      department: user.department,
      email: user.email,
      mobile: user.mobile,
      password: user.password,
      status: user.status
    });
    setError("");
    setShowForm(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    const duplicateEmail = employees.some(
      (user) =>
        user.email.toLowerCase() === form.email.trim().toLowerCase() &&
        user.id !== editingUser?.id
    );

    const duplicateEmployeeId = employees.some(
      (user) =>
        user.employeeId.toLowerCase() ===
          form.employeeId.trim().toLowerCase() &&
        user.id !== editingUser?.id
    );

    if (duplicateEmail) {
      setError("This email address is already registered.");
      return;
    }

    if (duplicateEmployeeId) {
      setError("This employee ID is already registered.");
      return;
    }

    if (!/^[0-9]{10}$/.test(form.mobile)) {
      setError("Enter a valid 10-digit mobile number.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("Enter a valid email address.");
      return;
    }

    const userData = {
      ...form,
      name: form.name.trim(),
      employeeId: form.employeeId.trim(),
      department: form.department.trim(),
      email: form.email.trim()
    };

    if (editingUser) {
      editUser(editingUser.id, userData);
      setMessage("Employee updated successfully.");
    } else {
      addUser(userData);
      setMessage("Employee added successfully.");
    }

    setShowForm(false);
    setForm(emptyForm);
  };

  const handleToggleStatus = (user) => {
    const confirmed = window.confirm(
      `${user.status === "Active" ? "Deactivate" : "Activate"} ${user.name}'s account?`
    );

    if (!confirmed) return;

    toggleUserStatus(user.id);
    setMessage(
      `${user.name}'s account ${
        user.status === "Active" ? "deactivated" : "activated"
      } successfully.`
    );
  };

  return (
    <div className="management-page">
      <div className="page-heading">
        <div>
          <h2>User Management</h2>
          <p>Manage guest house employees and their accounts.</p>
        </div>

        <button className="primary-button" onClick={openAddForm}>
          <Plus size={18} />
          Add Employee
        </button>
      </div>

      {message && (
        <div className="success-message">
          {message}
          <button onClick={() => setMessage("")}><X size={15} /></button>
        </div>
      )}

      <div className="user-summary">
        <div className="summary-icon">
          <Users size={25} />
        </div>
        <div>
          <span>Total Employees</span>
          <h2>{employees.length}</h2>
        </div>

        <div className="summary-divider" />

        <div>
          <span>Active</span>
          <h2 className="text-green">
            {employees.filter((user) => user.status === "Active").length}
          </h2>
        </div>

        <div>
          <span>Inactive</span>
          <h2 className="text-red">
            {employees.filter((user) => user.status === "Inactive").length}
          </h2>
        </div>
      </div>

      <section className="content-card">
        <div className="filter-toolbar">
          <div className="search-box">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search name, employee ID, email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={departmentFilter}
            onChange={(e) => setDepartmentFilter(e.target.value)}
          >
            {departments.map((department) => (
              <option key={department} value={department}>
                {department === "All" ? "All Departments" : department}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Employee</th>
                <th>Employee ID</th>
                <th>Department</th>
                <th>Contact</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id}>
                  <td>
                    <div className="employee-cell">
                      <div className="employee-avatar">
                        {user.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <strong>{user.name}</strong>
                        <small>{user.email}</small>
                      </div>
                    </div>
                  </td>

                  <td>{user.employeeId}</td>
                  <td>{user.department}</td>
                  <td>{user.mobile}</td>

                  <td>
                    <span
                      className={`status-badge ${
                        user.status === "Active" ? "active" : "inactive"
                      }`}
                    >
                      {user.status}
                    </span>
                  </td>

                  <td>
                    <div className="action-buttons">
                      <button
                        className="icon-button edit-action"
                        title="Edit employee"
                        onClick={() => openEditForm(user)}
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        className={`icon-button ${
                          user.status === "Active"
                            ? "deactivate-action"
                            : "activate-action"
                        }`}
                        title={
                          user.status === "Active"
                            ? "Deactivate account"
                            : "Activate account"
                        }
                        onClick={() => handleToggleStatus(user)}
                      >
                        {user.status === "Active" ? (
                          <UserX size={17} />
                        ) : (
                          <UserCheck size={17} />
                        )}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredUsers.length === 0 && (
                <tr>
                  <td colSpan="6">
                    <div className="empty-state">
                      <Users size={35} />
                      <p>No employees found.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="table-footer">
          Showing {filteredUsers.length} of {employees.length} employees
        </div>
      </section>

      {showForm && (
        <div className="modal-overlay" onClick={() => setShowForm(false)}>
          <div
            className="modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <h3>{editingUser ? "Edit Employee" : "Add Employee"}</h3>
                <p>Enter the employee details below.</p>
              </div>

              <button
                className="icon-button"
                onClick={() => setShowForm(false)}
              >
                <X size={21} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="form-group">
                  <label>Employee Name *</label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter employee name"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Employee ID *</label>
                  <input
                    name="employeeId"
                    value={form.employeeId}
                    onChange={handleChange}
                    placeholder="EMP003"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Department *</label>
                  <input
                    name="department"
                    value={form.department}
                    onChange={handleChange}
                    placeholder="Enter department"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="employee@gmail.com"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Mobile Number *</label>
                  <input
                    name="mobile"
                    value={form.mobile}
                    onChange={handleChange}
                    placeholder="10-digit mobile number"
                    maxLength={10}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Demo Password *</label>
                  <input
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    minLength={6}
                    required
                  />
                </div>

                {editingUser && (
                  <div className="form-group">
                    <label>Account Status</label>
                    <select
                      name="status"
                      value={form.status}
                      onChange={handleChange}
                    >
                      <option value="Active">Active</option>
                      <option value="Inactive">Inactive</option>
                    </select>
                  </div>
                )}
              </div>

              {error && <div className="error-message">{error}</div>}

              <div className="modal-actions">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>

                <button type="submit" className="primary-button">
                  {editingUser ? "Save Changes" : "Add Employee"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default UsersPage;
