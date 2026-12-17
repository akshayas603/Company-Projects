
import { useMemo, useState } from "react";
import {
  BedDouble,
  Search,
  Users,
  CheckCircle,
  Clock,
  Building2,
  RefreshCw
} from "lucide-react";

import { useGuestHouse } from "../../context/GuestHouseContext";
import "../../styles/UserBeds.css";

function UserBeds() {
  const { data } = useGuestHouse();

  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");

  const beds = data?.beds || [];
  const users = data?.users || [];

  const totalBeds = beds.length;

  const availableBeds = beds.filter(
    (bed) => bed.status === "Available"
  ).length;

  const occupiedBeds = beds.filter(
    (bed) => bed.status === "Occupied"
  ).length;

  const getOccupant = (occupantId) => {
    if (!occupantId) return null;

    return users.find(
      (user) => Number(user.id) === Number(occupantId)
    );
  };

  const filteredBeds = useMemo(() => {
    return beds.filter((bed) => {
      const occupant = getOccupant(bed.occupantId);

      const matchesSearch =
        bed.bedNumber
          ?.toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        occupant?.name
          ?.toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        occupant?.employeeId
          ?.toLowerCase()
          .includes(searchTerm.toLowerCase());

      const matchesStatus =
        filterStatus === "All" ||
        bed.status === filterStatus;

      return matchesSearch && matchesStatus;
    });
  }, [beds, users, searchTerm, filterStatus]);

  return (
    <div className="user-beds-page">

      {/* Page Header */}
      <div className="user-beds-heading">
        <div>
          <span className="user-beds-subtitle">
            GUEST HOUSE FACILITIES
          </span>

          <h1>Bed Availability</h1>

          <p>
            Check available beds and current occupancy details.
          </p>
        </div>

        <div className="user-beds-heading-icon">
          <BedDouble size={30} />
        </div>
      </div>

      {/* Statistics */}
      <div className="user-bed-stats">

        <div className="user-bed-stat-card">
          <div className="user-bed-stat-icon total">
            <BedDouble size={22} />
          </div>

          <div>
            <h3>{totalBeds}</h3>
            <p>Total Beds</p>
          </div>
        </div>

        <div className="user-bed-stat-card">
          <div className="user-bed-stat-icon available">
            <CheckCircle size={22} />
          </div>

          <div>
            <h3>{availableBeds}</h3>
            <p>Available Beds</p>
          </div>
        </div>

        <div className="user-bed-stat-card">
          <div className="user-bed-stat-icon occupied">
            <Users size={22} />
          </div>

          <div>
            <h3>{occupiedBeds}</h3>
            <p>Occupied Beds</p>
          </div>
        </div>

      </div>

      {/* Availability Summary */}
      <div className="user-bed-summary">
        <div>
          <h3>Current Bed Status</h3>
          <p>Live information from the guest house records.</p>
        </div>

        <div className="user-bed-summary-count">
          <span>{availableBeds}</span>
          <small>of {totalBeds} beds available</small>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="user-bed-toolbar">

        <div className="user-bed-search">
          <Search size={19} />

          <input
            type="text"
            placeholder="Search bed number or employee..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
        >
          <option value="All">All Beds</option>
          <option value="Available">Available</option>
          <option value="Occupied">Occupied</option>
        </select>

      </div>

      {/* Bed Cards */}
      <div className="user-bed-section-heading">
        <div>
          <h2>All Beds</h2>
          <p>View the current status of each bed.</p>
        </div>

        <span>{filteredBeds.length} beds</span>
      </div>

      {filteredBeds.length === 0 ? (
        <div className="user-bed-empty">
          <BedDouble size={42} />

          <h3>No beds found</h3>

          <p>
            Try changing your search or availability filter.
          </p>
        </div>
      ) : (
        <div className="user-bed-grid">

          {filteredBeds.map((bed) => {
            const occupant = getOccupant(bed.occupantId);

            const isAvailable = bed.status === "Available";

            return (
              <div
                className={`user-bed-card ${
                  isAvailable ? "bed-available" : "bed-occupied"
                }`}
                key={bed.id}
              >

                <div className="user-bed-card-top">

                  <div className="user-bed-card-icon">
                    <BedDouble size={25} />
                  </div>

                  <span
                    className={`user-bed-status ${
                      isAvailable ? "available" : "occupied"
                    }`}
                  >
                    {isAvailable ? "Available" : "Occupied"}
                  </span>

                </div>

                <h3>{bed.bedNumber}</h3>

                <p className="user-bed-card-label">
                  Bed Number
                </p>

                <div className="user-bed-card-divider" />

                {isAvailable ? (
                  <div className="user-bed-occupant available-info">
                    <CheckCircle size={19} />

                    <div>
                      <strong>Ready for allocation</strong>
                      <p>This bed is currently vacant.</p>
                    </div>
                  </div>
                ) : (
                  <div className="user-bed-occupant">
                    <div className="user-bed-avatar">
                      {occupant?.name
                        ? occupant.name.charAt(0).toUpperCase()
                        : "?"}
                    </div>

                    <div>
                      <strong>
                        {occupant?.name || "Employee details unavailable"}
                      </strong>

                      <p>
                        {occupant?.employeeId || "Occupant"}
                      </p>

                      {occupant?.department && (
                        <small>
                          <Building2 size={13} />
                          {occupant.department}
                        </small>
                      )}
                    </div>
                  </div>
                )}

              </div>
            );
          })}

        </div>
      )}

      {/* Footer Information */}
      <div className="user-bed-information">
        <div className="user-bed-information-icon">
          <Clock size={21} />
        </div>

        <div>
          <h4>Need a bed?</h4>

          <p>
            Contact the Guest House Administrator for bed
            allocation or availability-related assistance.
          </p>
        </div>
      </div>

    </div>
  );
}

export default UserBeds;
