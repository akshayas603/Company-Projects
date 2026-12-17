
import { useMemo, useState } from "react";
import {
  Users,
  UserPlus,
  Search,
  Edit,
  Power,
  X,
  Mail,
  Phone,
  Building2,
  Hash,
  Lock,
  CheckCircle2,
  AlertCircle,
  UserRound,
  ShieldCheck,
} from "lucide-react";

import { useGuestHouse } from "../../context/GuestHouseContext";
import "./AdminUsers.css";

const initialForm = {
  name: "",
  employeeId: "",
  department: "",
  email: "",
  mobile: "",
  password: "",
};

function AdminUsers() {
  const { data, addUser, editUser, toggleUserStatus } = useGuestHouse();

  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const users = Array.isArray(data?.users) ? data.users : [];

  const employees = useMemo(
    () =>
      users.filter(
        (user) => String(user.role || "").toUpperCase() === "USER"
      ),
    [users]
  );

  const filteredUsers = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    if (!keyword) return employees;

    return employees.filter((user) =>
      [
        user.name,
        user.employeeId,
        user.department,
        user.email,
        user.mobile,
      ].some((value) =>
        String(value || "").toLowerCase().includes(keyword)
      )
    );
  }, [employees, search]);

  const totalUsers = employees.length;

  const activeUsers = employees.filter(
    (user) => String(user.status || "").toLowerCase() === "active"
  ).length;

  const inactiveUsers = totalUsers - activeUsers;

  const openAddModal = () => {
    setEditingUser(null);
    setForm(initialForm);
    setError("");
    setShowModal(true);
  };

  const openEditModal = (user) => {
    setEditingUser(user);
    setForm({
      name: user.name || "",
      employeeId: user.employeeId || "",
      department: user.department || "",
      email: user.email || "",
      mobile: user.mobile || "",
      password: "",
    });
    setError("");
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingUser(null);
    setForm(initialForm);
    setError("");
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };

  const validateForm = () => {
    if (
      !form.name.trim() ||
      !form.employeeId.trim() ||
      !form.department.trim() ||
      !form.email.trim() ||
      !form.mobile.trim()
    ) {
      return "Please fill in all required fields.";
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(form.email.trim())) {
      return "Please enter a valid email address.";
    }

    const mobile = form.mobile.replace(/\D/g, "");

    if (mobile.length !== 10) {
      return "Please enter a valid 10-digit mobile number.";
    }

    if (!editingUser && form.password.trim().length < 6) {
      return "Password must contain at least 6 characters.";
    }

    const duplicateEmail = employees.some(
      (user) =>
        user.email?.toLowerCase() === form.email.trim().toLowerCase() &&
        Number(user.id) !== Number(editingUser?.id)
    );

    if (duplicateEmail) {
      return "This email address is already registered.";
    }

    const duplicateEmployeeId = employees.some(
      (user) =>
        user.employeeId?.toLowerCase() ===
          form.employeeId.trim().toLowerCase() &&
        Number(user.id) !== Number(editingUser?.id)
    );

    if (duplicateEmployeeId) {
      return "This employee ID is already registered.";
    }

    return "";
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    const validationError = validateForm();

    if (validationError) {
      setError(validationError);
      return;
    }

    const employeeData = {
      name: form.name.trim(),
      employeeId: form.employeeId.trim(),
      department: form.department.trim(),
      email: form.email.trim().toLowerCase(),
      mobile: form.mobile.replace(/\D/g, ""),
    };

    try {
      if (editingUser) {
        const result = editUser(editingUser.id, employeeData);

        if (result?.success === false) {
          setError(result.message || "Unable to update employee.");
          return;
        }

        setSuccess("Employee details updated successfully.");
      } else {
        const result = addUser({
          ...employeeData,
          password: form.password,
          role: "USER",
          status: "Active",
        });

        if (!result?.success) {
          setError(result?.message || "Unable to add employee.");
          return;
        }

        setSuccess("Employee added successfully.");
      }

      closeModal();
    } catch (err) {
      setError(err.message || "Something went wrong.");
    }
  };

  const handleStatusToggle = (user) => {
    const isActive =
      String(user.status || "").toLowerCase() === "active";

    const action = isActive ? "deactivate" : "activate";

    if (
      !window.confirm(
        `Are you sure you want to ${action} ${user.name}'s account?`
      )
    ) {
      return;
    }

    try {
      toggleUserStatus(user.id);
      setSuccess(
        `${user.name}'s account has been ${isActive ? "deactivated" : "activated"}.`
      );
      setError("");
    } catch (err) {
      setError(err.message || "Unable to update account status.");
    }
  };

  return (
    <div className="admin-users-page">
      <div className="users-page-heading">
        <div>
          <span className="users-eyebrow">ADMINISTRATION</span>
          <h1>User Management</h1>
          <p>Manage employee accounts and accommodation access.</p>
        </div>

        <button
          type="button"
          className="users-add-button"
          onClick={openAddModal}
        >
          <UserPlus size={18} />
          Add Employee
        </button>
      </div>

      {success && (
        <div className="users-alert users-alert-success">
          <CheckCircle2 size={18} />
          <span>{success}</span>
          <button
            type="button"
            onClick={() => setSuccess("")}
            aria-label="Dismiss message"
          >
            <X size={17} />
          </button>
        </div>
      )}

      {error && !showModal && (
        <div className="users-alert users-alert-error">
          <AlertCircle size={18} />
          <span>{error}</span>
          <button
            type="button"
            onClick={() => setError("")}
            aria-label="Dismiss error"
          >
            <X size={17} />
          </button>
        </div>
      )}

      <div className="users-summary-grid">
        <div className="users-summary-card">
          <div className="users-summary-icon users-icon-blue">
            <Users size={23} />
          </div>
          <div>
            <span>Total Employees</span>
            <h2>{totalUsers}</h2>
            <p>Registered employees</p>
          </div>
        </div>

        <div className="users-summary-card">
          <div className="users-summary-icon users-icon-green">
            <CheckCircle2 size={23} />
          </div>
          <div>
            <span>Active Employees</span>
            <h2>{activeUsers}</h2>
            <p>Accounts with active access</p>
          </div>
        </div>

        <div className="users-summary-card">
          <div className="users-summary-icon users-icon-orange">
            <Power size={23} />
          </div>
          <div>
            <span>Inactive Employees</span>
            <h2>{inactiveUsers}</h2>
            <p>Disabled accounts</p>
          </div>
        </div>
      </div>

      <div className="users-table-card">
        <div className="users-table-heading">
          <div>
            <h2>Employee Directory</h2>
            <p>View and manage registered employees.</p>
          </div>

          <div className="users-search-box">
            <Search size={18} />
            <input
              type="search"
              placeholder="Search employees..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
        </div>

        <div className="users-table-responsive">
          <table className="users-table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Employee ID</th>
                <th>Department</th>
                <th>Contact Details</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredUsers.map((user) => {
                const isActive =
                  String(user.status || "").toLowerCase() === "active";

                return (
                  <tr key={user.id}>
                    <td>
                      <div className="employee-name-cell">
                        <div className="employee-avatar">
                          {user.name?.charAt(0)?.toUpperCase() || "U"}
                        </div>
                        <div>
                          <strong>{user.name}</strong>
                          <span>{user.email}</span>
                        </div>
                      </div>
                    </td>

                    <td>
                      <span className="employee-id">
                        {user.employeeId || "—"}
                      </span>
                    </td>

                    <td>{user.department || "—"}</td>

                    <td>
                      <div className="employee-contact">
                        <span>
                          <Mail size={13} />
                          {user.email || "—"}
                        </span>
                        <span>
                          <Phone size={13} />
                          {user.mobile || "—"}
                        </span>
                      </div>
                    </td>

                    <td>
                      <span
                        className={`employee-status ${
                          isActive ? "employee-active" : "employee-inactive"
                        }`}
                      >
                        <span />
                        {isActive ? "Active" : "Inactive"}
                      </span>
                    </td>

                    <td>
                      <div className="employee-actions">
                        <button
                          type="button"
                          className="employee-action-button edit-action"
                          onClick={() => openEditModal(user)}
                          title="Edit employee"
                        >
                          <Edit size={16} />
                        </button>

                        <button
                          type="button"
                          className={`employee-action-button ${
                            isActive ? "deactivate-action" : "activate-action"
                          }`}
                          onClick={() => handleStatusToggle(user)}
                          title={isActive ? "Deactivate" : "Activate"}
                        >
                          <Power size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}

              {filteredUsers.length === 0 && (
                <tr>
                  <td colSpan="6">
                    <div className="users-empty-state">
                      <UserRound size={35} />
                      <h3>No employees found</h3>
                      <p>
                        {search
                          ? "Try another search term."
                          : "Add your first employee to get started."}
                      </p>

                      {!search && (
                        <button
                          type="button"
                          className="users-empty-add-button"
                          onClick={openAddModal}
                        >
                          <UserPlus size={16} />
                          Add Employee
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="users-table-footer">
          Showing <strong>{filteredUsers.length}</strong> of{" "}
          <strong>{totalUsers}</strong> employees
        </div>
      </div>

      {showModal && (
        <div
          className="users-modal-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeModal();
          }}
        >
          <div
            className="users-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="users-modal-title"
          >
            <div className="users-modal-header">
              <div>
                <span className="users-modal-eyebrow">
                  EMPLOYEE INFORMATION
                </span>
                <h2 id="users-modal-title">
                  {editingUser ? "Edit Employee" : "Add New Employee"}
                </h2>
                <p>
                  {editingUser
                    ? "Update employee information."
                    : "Enter details to create an employee account."}
                </p>
              </div>

              <button
                type="button"
                className="users-modal-close"
                onClick={closeModal}
                aria-label="Close"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="users-modal-body">
                {error && (
                  <div className="users-alert users-alert-error">
                    <AlertCircle size={17} />
                    <span>{error}</span>
                  </div>
                )}

                <div className="users-form-grid">
                  <div className="users-form-field">
                    <label htmlFor="employee-name">Employee Name *</label>
                    <div className="users-form-input">
                      <UserRound size={17} />
                      <input
                        id="employee-name"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Enter full name"
                        required
                      />
                    </div>
                  </div>

                  <div className="users-form-field">
                    <label htmlFor="employee-id">Employee ID *</label>
                    <div className="users-form-input">
                      <Hash size={17} />
                      <input
                        id="employee-id"
                        name="employeeId"
                        value={form.employeeId}
                        onChange={handleChange}
                        placeholder="Example: EMP004"
                        required
                      />
                    </div>
                  </div>

                  <div className="users-form-field">
                    <label htmlFor="employee-department">Department *</label>
                    <div className="users-form-input">
                      <Building2 size={17} />
                      <input
                        id="employee-department"
                        name="department"
                        value={form.department}
                        onChange={handleChange}
                        placeholder="Example: IT"
                        required
                      />
                    </div>
                  </div>

                  <div className="users-form-field">
                    <label htmlFor="employee-email">Email Address *</label>
                    <div className="users-form-input">
                      <Mail size={17} />
                      <input
                        id="employee-email"
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="employee@example.com"
                        required
                      />
                    </div>
                  </div>

                  <div className="users-form-field">
                    <label htmlFor="employee-mobile">Mobile Number *</label>
                    <div className="users-form-input">
                      <Phone size={17} />
                      <input
                        id="employee-mobile"
                        type="tel"
                        name="mobile"
                        value={form.mobile}
                        onChange={handleChange}
                        placeholder="10-digit mobile number"
                        maxLength={10}
                        required
                      />
                    </div>
                  </div>

                  {!editingUser && (
                    <div className="users-form-field">
                      <label htmlFor="employee-password">Password *</label>
                      <div className="users-form-input">
                        <Lock size={17} />
                        <input
                          id="employee-password"
                          type="password"
                          name="password"
                          value={form.password}
                          onChange={handleChange}
                          placeholder="Minimum 6 characters"
                          minLength={6}
                          required
                        />
                      </div>
                    </div>
                  )}
                </div>

                <div className="users-role-note">
                  <ShieldCheck size={17} />
                  <span>
                    This account will be created with the Employee role.
                  </span>
                </div>
              </div>

              <div className="users-modal-footer">
                <button
                  type="button"
                  className="users-cancel-button"
                  onClick={closeModal}
                >
                  Cancel
                </button>

                <button type="submit" className="users-save-button">
                  {editingUser ? (
                    <>
                      <CheckCircle2 size={17} />
                      Save Changes
                    </>
                  ) : (
                    <>
                      <UserPlus size={17} />
                      Create Employee
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminUsers;
