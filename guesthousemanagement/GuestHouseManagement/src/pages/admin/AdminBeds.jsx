
import { useMemo, useState } from "react";
import {
  BedDouble,
  Plus,
  Search,
  Users,
  CheckCircle2,
  XCircle,
  UserRound,
  UserPlus,
  LogOut,
  X,
} from "lucide-react";

import { useGuestHouse } from "../../context/GuestHouseContext";
import "../../styles/AdminBeds.css";

function AdminBeds() {
  const {
    data,
    addBed,
    assignBed,
    releaseBed,
  } = useGuestHouse();

  const beds = data?.beds || [];
  const users = data?.users || [];

  const activeUsers = users.filter(
    (user) =>
      user.role === "USER" && user.status === "Active"
  );

  const [bedNumber, setBedNumber] = useState("");
  const [selectedBed, setSelectedBed] = useState(null);
  const [selectedUserId, setSelectedUserId] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const availableBeds = beds.filter(
    (bed) => bed.status === "Available"
  );

  const occupiedBeds = beds.filter(
    (bed) => bed.status === "Occupied"
  );

  const getUser = (userId) =>
    users.find(
      (user) => Number(user.id) === Number(userId)
    );

  const filteredBeds = useMemo(() => {
    return beds.filter((bed) => {
      const occupant = getUser(bed.occupantId);

      const searchText = [
        bed.bedNumber || "",
        occupant?.name || "",
        occupant?.employeeId || "",
        occupant?.department || "",
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch = searchText.includes(
        search.toLowerCase()
      );

      const matchesStatus =
        statusFilter === "All" ||
        bed.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [beds, users, search, statusFilter]);

  const showMessage = (result, successMessage) => {
    if (result?.success === false) {
      setError(result.message || "Something went wrong.");
      setMessage("");
      return false;
    }

    setMessage(result?.message || successMessage);
    setError("");
    return true;
  };

  const handleAddBed = (event) => {
    event.preventDefault();

    setMessage("");
    setError("");

    const cleanedBedNumber = bedNumber.trim();

    if (!cleanedBedNumber) {
      setError("Please enter a bed number.");
      return;
    }

    const result = addBed(cleanedBedNumber);

    if (showMessage(result, "Bed added successfully.")) {
      setBedNumber("");
    }
  };

  const handleAssignBed = (event) => {
    event.preventDefault();

    setMessage("");
    setError("");

    if (!selectedBed || !selectedUserId) {
      setError("Please select an employee.");
      return;
    }

    const result = assignBed(
      selectedBed.id,
      Number(selectedUserId)
    );

    if (
      showMessage(result, "Bed assigned successfully.")
    ) {
      setSelectedBed(null);
      setSelectedUserId("");
    }
  };

  const handleReleaseBed = (bed) => {
    const occupant = getUser(bed.occupantId);

    const confirmed = window.confirm(
      `Release ${bed.bedNumber} from ${
        occupant?.name || "this employee"
      }?`
    );

    if (!confirmed) return;

    const result = releaseBed(bed.id);

    showMessage(result, "Bed released successfully.");
  };

  const getStatusClass = (status) => {
    return status === "Occupied"
      ? "bed-status-occupied"
      : "bed-status-available";
  };

  return (
    <div className="admin-beds-page">

      {/* Heading */}
      <div className="beds-page-heading">
        <div>
          <h1>Bed Management</h1>
          <p>
            Manage guest house beds, employee assignments,
            and availability.
          </p>
        </div>
      </div>

      {/* Messages */}
      {message && (
        <div className="beds-alert beds-alert-success">
          <CheckCircle2 size={18} />
          <span>{message}</span>
          <button onClick={() => setMessage("")}>
            <X size={16} />
          </button>
        </div>
      )}

      {error && (
        <div className="beds-alert beds-alert-error">
          <XCircle size={18} />
          <span>{error}</span>
          <button onClick={() => setError("")}>
            <X size={16} />
          </button>
        </div>
      )}

      {/* Statistics */}
      <div className="beds-stats-grid">
        <div className="beds-stat-card">
          <div className="beds-stat-icon beds-blue">
            <BedDouble size={23} />
          </div>
          <div>
            <span>Total Beds</span>
            <h2>{beds.length}</h2>
          </div>
        </div>

        <div className="beds-stat-card">
          <div className="beds-stat-icon beds-green">
            <CheckCircle2 size={23} />
          </div>
          <div>
            <span>Available Beds</span>
            <h2>{availableBeds.length}</h2>
          </div>
        </div>

        <div className="beds-stat-card">
          <div className="beds-stat-icon beds-orange">
            <Users size={23} />
          </div>
          <div>
            <span>Occupied Beds</span>
            <h2>{occupiedBeds.length}</h2>
          </div>
        </div>

        <div className="beds-stat-card">
          <div className="beds-stat-icon beds-purple">
            <UserRound size={23} />
          </div>
          <div>
            <span>Active Employees</span>
            <h2>{activeUsers.length}</h2>
          </div>
        </div>
      </div>

      {/* Add bed */}
      <div className="beds-add-card">
        <div className="beds-section-heading">
          <div>
            <h2>Add New Bed</h2>
            <p>
              Register a new bed in the guest house.
            </p>
          </div>
        </div>

        <form
          className="beds-add-form"
          onSubmit={handleAddBed}
        >
          <div className="beds-input-group">
            <label htmlFor="bedNumber">Bed Number</label>

            <input
              id="bedNumber"
              type="text"
              placeholder="Example: B-107"
              value={bedNumber}
              onChange={(event) =>
                setBedNumber(event.target.value)
              }
            />
          </div>

          <button type="submit" className="beds-primary-btn">
            <Plus size={18} />
            Add Bed
          </button>
        </form>
      </div>

      {/* Bed list */}
      <div className="beds-list-card">
        <div className="beds-section-heading">
          <div>
            <h2>All Beds</h2>
            <p>
              View bed availability and manage employee
              assignments.
            </p>
          </div>

          <span className="beds-record-count">
            {filteredBeds.length} beds
          </span>
        </div>

        {/* Search and filter */}
        <div className="beds-toolbar">
          <div className="beds-search">
            <Search size={18} />

            <input
              type="text"
              placeholder="Search bed or employee..."
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
            />
          </div>

          <select
            value={statusFilter}
            onChange={(event) =>
              setStatusFilter(event.target.value)
            }
          >
            <option value="All">All Beds</option>
            <option value="Available">Available</option>
            <option value="Occupied">Occupied</option>
          </select>
        </div>

        {/* Table */}
        <div className="beds-table-wrapper">
          <table className="beds-table">
            <thead>
              <tr>
                <th>Bed Number</th>
                <th>Status</th>
                <th>Occupant</th>
                <th>Department</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredBeds.length === 0 ? (
                <tr>
                  <td colSpan="5">
                    <div className="beds-empty-state">
                      <BedDouble size={35} />
                      <h3>No beds found</h3>
                      <p>
                        Add a bed or change your search filters.
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredBeds.map((bed) => {
                  const occupant = getUser(bed.occupantId);

                  return (
                    <tr key={bed.id}>
                      <td>
                        <div className="beds-number-cell">
                          <div className="beds-number-icon">
                            <BedDouble size={19} />
                          </div>
                          <strong>{bed.bedNumber}</strong>
                        </div>
                      </td>

                      <td>
                        <span
                          className={`beds-status ${getStatusClass(
                            bed.status
                          )}`}
                        >
                          {bed.status}
                        </span>
                      </td>

                      <td>
                        {occupant ? (
                          <div className="beds-occupant">
                            <div className="beds-avatar">
                              {occupant.name?.charAt(0) || "U"}
                            </div>
                            <div>
                              <strong>{occupant.name}</strong>
                              <span>
                                {occupant.employeeId || "—"}
                              </span>
                            </div>
                          </div>
                        ) : (
                          <span className="beds-unassigned">
                            Not assigned
                          </span>
                        )}
                      </td>

                      <td>
                        {occupant?.department || "—"}
                      </td>

                      <td>
                        {bed.status === "Available" ? (
                          <button
                            className="beds-assign-btn"
                            onClick={() => {
                              setSelectedBed(bed);
                              setSelectedUserId("");
                              setError("");
                            }}
                          >
                            <UserPlus size={16} />
                            Assign
                          </button>
                        ) : (
                          <button
                            className="beds-release-btn"
                            onClick={() =>
                              handleReleaseBed(bed)
                            }
                          >
                            <LogOut size={16} />
                            Release
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Assign bed modal */}
      {selectedBed && (
        <div
          className="beds-modal-overlay"
          onClick={() => setSelectedBed(null)}
        >
          <div
            className="beds-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="beds-modal-heading">
              <div>
                <h2>Assign Bed</h2>
                <p>
                  Assign {selectedBed.bedNumber} to an employee.
                </p>
              </div>

              <button
                className="beds-close-btn"
                onClick={() => setSelectedBed(null)}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleAssignBed}>
              <div className="beds-modal-bed-info">
                <BedDouble size={25} />
                <div>
                  <span>Selected Bed</span>
                  <strong>{selectedBed.bedNumber}</strong>
                </div>
              </div>

              <div className="beds-input-group">
                <label htmlFor="employeeSelect">
                  Select Active Employee
                </label>

                <select
                  id="employeeSelect"
                  value={selectedUserId}
                  onChange={(event) =>
                    setSelectedUserId(event.target.value)
                  }
                  required
                >
                  <option value="">Choose employee</option>

                  {activeUsers.map((user) => {
                    const alreadyHasBed = beds.some(
                      (bed) =>
                        bed.status === "Occupied" &&
                        Number(bed.occupantId) ===
                          Number(user.id)
                    );

                    return (
                      <option
                        key={user.id}
                        value={user.id}
                        disabled={alreadyHasBed}
                      >
                        {user.name} ({user.employeeId})
                        {alreadyHasBed
                          ? " - Already Assigned"
                          : ""}
                      </option>
                    );
                  })}
                </select>
              </div>

              <div className="beds-modal-actions">
                <button
                  type="button"
                  className="beds-cancel-btn"
                  onClick={() => setSelectedBed(null)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="beds-primary-btn"
                >
                  <UserPlus size={17} />
                  Confirm Assignment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}

export default AdminBeds;
