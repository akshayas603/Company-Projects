
import { useMemo, useState } from "react";

import {
  Search,
  Plus,
  Eye,
  Pencil,
  ShieldCheck,
  ShieldX,
  X,
  Users,
  RefreshCw
} from "lucide-react";

import "./Employees.css";

const emptyForm = {
  employeeName: "",
  employeeId: "",
  department: "",
  rfidNumber: "",
  deviceId: "",
  deviceName: "",
  accessStatus: "ALLOWED"
};

function Employees({
  employees = [],
  onAddEmployee,
  onUpdateEmployee,
  onToggleAccess
}) {
  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("ALL");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const [modalType, setModalType] = useState("");
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  const [form, setForm] = useState({ ...emptyForm });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Get unique departments
  const departments = useMemo(() => {
    return [
      ...new Set(
        employees
          .map((employee) => employee.department)
          .filter(Boolean)
      )
    ].sort();
  }, [employees]);

  // Search and filter employees
  const filteredEmployees = useMemo(() => {
    return employees.filter((employee) => {
      const searchValue = search.trim().toLowerCase();

      const employeeName = String(employee.employeeName || "").toLowerCase();
      const employeeId = String(employee.employeeId || "").toLowerCase();

      const matchesSearch =
        employeeName.includes(searchValue) ||
        employeeId.includes(searchValue);

      const matchesDepartment =
        departmentFilter === "ALL" ||
        employee.department === departmentFilter;

      const matchesStatus =
        statusFilter === "ALL" ||
        employee.accessStatus === statusFilter;

      return matchesSearch && matchesDepartment && matchesStatus;
    });
  }, [employees, search, departmentFilter, statusFilter]);

  // Show success message
  const showSuccess = (message) => {
    setSuccess(message);
    setError("");
  };

  // Open Add Employee form
  const openAddModal = () => {
    setForm({ ...emptyForm });
    setSelectedEmployee(null);
    setError("");
    setSuccess("");
    setModalType("ADD");
  };

  // Open Edit Employee form
  const openEditModal = (employee) => {
    setForm({
      employeeName: employee.employeeName || "",
      employeeId: employee.employeeId || "",
      department: employee.department || "",
      rfidNumber: employee.rfidNumber || "",
      deviceId: employee.deviceId || "",
      deviceName: employee.deviceName || "",
      accessStatus: employee.accessStatus || "ALLOWED"
    });

    setSelectedEmployee(employee);
    setError("");
    setSuccess("");
    setModalType("EDIT");
  };

  // Open Employee Details
  const openViewModal = (employee) => {
    setSelectedEmployee(employee);
    setError("");
    setSuccess("");
    setModalType("VIEW");
  };

  // Close Modal
  const closeModal = () => {
    setModalType("");
    setSelectedEmployee(null);
    setForm({ ...emptyForm });
    setError("");
  };

  // Form field changes
  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  // Validate employee form
  const validateForm = () => {
    const requiredFields = [
      "employeeName",
      "employeeId",
      "department",
      "rfidNumber",
      "deviceId",
      "deviceName",
      "accessStatus"
    ];

    for (const field of requiredFields) {
      if (!String(form[field] ?? "").trim()) {
        return "Please fill in all required fields.";
      }
    }

    const normalizedEmployeeId = form.employeeId.trim().toLowerCase();
    const normalizedRfid = form.rfidNumber.trim().toLowerCase();

    const duplicateEmployeeId = employees.some((employee) => {
      return (
        String(employee.employeeId || "").trim().toLowerCase() ===
          normalizedEmployeeId &&
        employee.id !== selectedEmployee?.id
      );
    });

    if (duplicateEmployeeId) {
      return "Employee ID already exists. Please use another ID.";
    }

    const duplicateRfid = employees.some((employee) => {
      return (
        String(employee.rfidNumber || "").trim().toLowerCase() ===
          normalizedRfid &&
        employee.id !== selectedEmployee?.id
      );
    });

    if (duplicateRfid) {
      return "RFID number is already registered.";
    }

    return "";
  };

  // Add or Update Employee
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
      ...form,
      employeeName: form.employeeName.trim(),
      employeeId: form.employeeId.trim(),
      department: form.department.trim(),
      rfidNumber: form.rfidNumber.trim(),
      deviceId: form.deviceId.trim(),
      deviceName: form.deviceName.trim()
    };

    let saved = false;

    if (modalType === "ADD") {
      const newEmployee = {
        ...employeeData,
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
      };

      saved = onAddEmployee?.(newEmployee);

      if (saved) {
        closeModal();
        showSuccess("Employee added successfully!");
      }
    } else if (modalType === "EDIT" && selectedEmployee) {
      const updatedEmployee = {
        ...employeeData,
        id: selectedEmployee.id
      };

      saved = onUpdateEmployee?.(updatedEmployee);

      if (saved) {
        closeModal();
        showSuccess("Employee updated successfully!");
      }
    }

    if (!saved) {
      setError(
        "Unable to save employee details. Please check browser storage and try again."
      );
    }
  };

  // Toggle Access Permission
  const handleAccessToggle = (employee) => {
    const newStatus =
      employee.accessStatus === "ALLOWED"
        ? "NOT_ALLOWED"
        : "ALLOWED";

    const confirmation = window.confirm(
      `Are you sure you want to change ${employee.employeeName}'s access to ${
        newStatus === "ALLOWED" ? "Allowed" : "Not Allowed"
      }?`
    );

    if (!confirmation) {
      return;
    }

    const saved = onToggleAccess?.(employee.id);

    if (saved) {
      showSuccess(
        `${employee.employeeName}'s access is now ${
          newStatus === "ALLOWED" ? "Allowed" : "Not Allowed"
        }.`
      );
    } else {
      setError("Unable to update access permission.");
      setSuccess("");
    }
  };

  // Get access status label
  const getStatusLabel = (status) => {
    return status === "ALLOWED" ? "Allowed" : "Not Allowed";
  };

  return (
    <div className="employees-page">

      {/* Page Heading */}
      <div className="page-heading">
        <div>
          <h1>Employee Management</h1>
          <p>
            Manage employee information, RFID cards and door permissions.
          </p>
        </div>

        <button
          className="add-employee-btn"
          onClick={openAddModal}
          type="button"
        >
          <Plus size={18} />
          Add Employee
        </button>
      </div>

      {/* Success Message */}
      {success && (
        <div className="feedback success-feedback">
          <ShieldCheck size={18} />
          {success}

          <button
            type="button"
            onClick={() => setSuccess("")}
            aria-label="Dismiss success message"
          >
            <X size={17} />
          </button>
        </div>
      )}

      {/* Error Message */}
      {error && !modalType && (
        <div className="feedback error-feedback">
          <ShieldX size={18} />
          {error}

          <button
            type="button"
            onClick={() => setError("")}
            aria-label="Dismiss error message"
          >
            <X size={17} />
          </button>
        </div>
      )}

      {/* Employee Summary */}
      <div className="employee-summary">
        <div className="employee-summary-icon">
          <Users size={22} />
        </div>

        <div>
          <h3>{employees.length}</h3>
          <p>Total Registered Employees</p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="employee-toolbar">
        <div className="employee-search">
          <Search size={19} />

          <input
            type="text"
            placeholder="Search by employee name or ID..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <select
          value={departmentFilter}
          onChange={(event) => setDepartmentFilter(event.target.value)}
          aria-label="Filter by department"
        >
          <option value="ALL">All Departments</option>

          {departments.map((department) => (
            <option key={department} value={department}>
              {department}
            </option>
          ))}
        </select>

        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
          aria-label="Filter by access status"
        >
          <option value="ALL">All Access Status</option>
          <option value="ALLOWED">Allowed</option>
          <option value="NOT_ALLOWED">Not Allowed</option>
        </select>

        <button
          className="reset-filter-btn"
          type="button"
          onClick={() => {
            setSearch("");
            setDepartmentFilter("ALL");
            setStatusFilter("ALL");
          }}
          title="Reset filters"
          aria-label="Reset filters"
        >
          <RefreshCw size={17} />
        </button>
      </div>

      {/* Employee Table */}
      <div className="employee-table-container">
        <div className="table-heading">
          <div>
            <h3>Employee Records</h3>
            <p>
              Showing {filteredEmployees.length} of {employees.length} employees
            </p>
          </div>
        </div>

        <div className="table-responsive">
          <table className="employee-table">
            <thead>
              <tr>
                <th>EMPLOYEE ID</th>
                <th>EMPLOYEE NAME</th>
                <th>DEPARTMENT</th>
                <th>RFID NUMBER</th>
                <th>DEVICE ID</th>
                <th>DEVICE NAME</th>
                <th>ACCESS STATUS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {filteredEmployees.length > 0 ? (
                filteredEmployees.map((employee) => (
                  <tr key={employee.id}>
                    <td>{employee.employeeId}</td>

                    <td>
                      <div className="employee-name-cell">
                        <div className="employee-avatar">
                          {employee.employeeName
                            ? employee.employeeName.charAt(0).toUpperCase()
                            : "?"}
                        </div>

                        <strong>{employee.employeeName}</strong>
                      </div>
                    </td>

                    <td>{employee.department}</td>

                    <td>{employee.rfidNumber}</td>

                    <td>{employee.deviceId}</td>

                    <td>{employee.deviceName}</td>

                    <td>
                      <span
                        className={
                          employee.accessStatus === "ALLOWED"
                            ? "access-badge allowed"
                            : "access-badge denied"
                        }
                      >
                        {getStatusLabel(employee.accessStatus)}
                      </span>
                    </td>

                    <td>
                      <div className="employee-actions">
                        <button
                          type="button"
                          className="action-btn view-action"
                          onClick={() => openViewModal(employee)}
                          title="View employee"
                          aria-label={`View ${employee.employeeName}`}
                        >
                          <Eye size={17} />
                        </button>

                        <button
                          type="button"
                          className="action-btn edit-action"
                          onClick={() => openEditModal(employee)}
                          title="Edit employee"
                          aria-label={`Edit ${employee.employeeName}`}
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          type="button"
                          className={
                            employee.accessStatus === "ALLOWED"
                              ? "action-btn deny-action"
                              : "action-btn allow-action"
                          }
                          onClick={() => handleAccessToggle(employee)}
                          title={
                            employee.accessStatus === "ALLOWED"
                              ? "Deny access"
                              : "Allow access"
                          }
                          aria-label={`Change access for ${employee.employeeName}`}
                        >
                          {employee.accessStatus === "ALLOWED" ? (
                            <ShieldX size={17} />
                          ) : (
                            <ShieldCheck size={17} />
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="empty-table">
                    <Users size={35} />
                    <h3>No employees found</h3>
                    <p>
                      Try changing your search or filter criteria.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Modal */}
      {(modalType === "ADD" || modalType === "EDIT") && (
        <div className="employee-modal-overlay">
          <div className="employee-modal">
            <div className="modal-header">
              <div>
                <h2>
                  {modalType === "ADD"
                    ? "Add New Employee"
                    : "Edit Employee Details"}
                </h2>

                <p>
                  Enter the employee and registered device information.
                </p>
              </div>

              <button
                className="modal-close-btn"
                onClick={closeModal}
                type="button"
                aria-label="Close form"
              >
                <X size={21} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="employee-form-grid">
                <div className="form-group">
                  <label>Employee Name *</label>
                  <input
                    type="text"
                    name="employeeName"
                    value={form.employeeName}
                    onChange={handleChange}
                    placeholder="Enter employee name"
                    maxLength={100}
                  />
                </div>

                <div className="form-group">
                  <label>Employee ID *</label>
                  <input
                    type="text"
                    name="employeeId"
                    value={form.employeeId}
                    onChange={handleChange}
                    placeholder="Example: EMP007"
                    maxLength={30}
                  />
                </div>

                <div className="form-group">
                  <label>Department *</label>
                  <input
                    type="text"
                    name="department"
                    value={form.department}
                    onChange={handleChange}
                    placeholder="Enter department"
                    maxLength={60}
                  />
                </div>

                <div className="form-group">
                  <label>RFID Number *</label>
                  <input
                    type="text"
                    name="rfidNumber"
                    value={form.rfidNumber}
                    onChange={handleChange}
                    placeholder="Example: RFID1007"
                    maxLength={50}
                  />
                </div>

                <div className="form-group">
                  <label>Device ID *</label>
                  <input
                    type="text"
                    name="deviceId"
                    value={form.deviceId}
                    onChange={handleChange}
                    placeholder="Example: DEV001"
                    maxLength={50}
                  />
                </div>

                <div className="form-group">
                  <label>Device Name *</label>
                  <input
                    type="text"
                    name="deviceName"
                    value={form.deviceName}
                    onChange={handleChange}
                    placeholder="Enter device name"
                    maxLength={100}
                  />
                </div>

                <div className="form-group full-width">
                  <label>Access Status *</label>
                  <select
                    name="accessStatus"
                    value={form.accessStatus}
                    onChange={handleChange}
                  >
                    <option value="ALLOWED">Allowed</option>
                    <option value="NOT_ALLOWED">Not Allowed</option>
                  </select>
                </div>
              </div>

              {error && (
                <div className="form-error">
                  <ShieldX size={17} />
                  {error}
                </div>
              )}

              <div className="modal-actions">
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={closeModal}
                >
                  Cancel
                </button>

                <button type="submit" className="save-employee-btn">
                  {modalType === "ADD"
                    ? "Save Employee"
                    : "Update Employee"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Employee Details Modal */}
      {modalType === "VIEW" && selectedEmployee && (
        <div className="employee-modal-overlay">
          <div className="employee-modal details-modal">
            <div className="modal-header">
              <div>
                <h2>Employee Details</h2>
                <p>Complete employee and door access information.</p>
              </div>

              <button
                className="modal-close-btn"
                onClick={closeModal}
                type="button"
                aria-label="Close details"
              >
                <X size={21} />
              </button>
            </div>

            <div className="details-profile">
              <div className="details-avatar">
                {selectedEmployee.employeeName
                  ? selectedEmployee.employeeName.charAt(0).toUpperCase()
                  : "?"}
              </div>

              <div>
                <h3>{selectedEmployee.employeeName}</h3>
                <p>{selectedEmployee.employeeId}</p>
              </div>
            </div>

            <div className="details-grid">
              <div>
                <span>Department</span>
                <strong>{selectedEmployee.department}</strong>
              </div>

              <div>
                <span>RFID Number</span>
                <strong>{selectedEmployee.rfidNumber}</strong>
              </div>

              <div>
                <span>Device ID</span>
                <strong>{selectedEmployee.deviceId}</strong>
              </div>

              <div>
                <span>Device Name</span>
                <strong>{selectedEmployee.deviceName}</strong>
              </div>

              <div className="details-status">
                <span>Current Access Status</span>

                <span
                  className={
                    selectedEmployee.accessStatus === "ALLOWED"
                      ? "access-badge allowed"
                      : "access-badge denied"
                  }
                >
                  {getStatusLabel(selectedEmployee.accessStatus)}
                </span>
              </div>
            </div>

            <div className="modal-actions">
              <button
                type="button"
                className="cancel-btn"
                onClick={closeModal}
              >
                Close
              </button>

              <button
                type="button"
                className="save-employee-btn"
                onClick={() => openEditModal(selectedEmployee)}
              >
                <Pencil size={16} />
                Edit Employee
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Employees;
