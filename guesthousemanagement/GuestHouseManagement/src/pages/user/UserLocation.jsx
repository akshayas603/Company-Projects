
import {
  MapPin,
  Building2,
  Phone,
  Mail,
  Navigation,
  Globe,
  Info,
} from "lucide-react";

import { useGuestHouse } from "../../context/GuestHouseContext";
import "../../styles/UserLocation.css";

function UserLocation() {
  const { data } = useGuestHouse();

  const guestHouse = data.guestHouse || {};

  const addressParts = [
    guestHouse.address,
    guestHouse.city,
    guestHouse.state,
    guestHouse.pincode,
  ].filter(Boolean);

  const fullAddress = addressParts.join(", ");

  const mapUrl = guestHouse.mapUrl?.trim()
    ? guestHouse.mapUrl
    : fullAddress
      ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`
      : "";

  const embedUrl = fullAddress
    ? `https://www.google.com/maps?q=${encodeURIComponent(fullAddress)}&output=embed`
    : "";

  return (
    <div className="user-location-page">

      {/* PAGE HEADER */}
      <div className="location-page-heading">
        <div>
          <span className="location-eyebrow">
            GUEST HOUSE INFORMATION
          </span>

          <h1>Guest House Location</h1>

          <p>
            Find your accommodation location and contact information.
          </p>
        </div>

        <div className="location-heading-icon">
          <MapPin size={28} />
        </div>
      </div>

      {/* LOCATION CONTENT */}
      {guestHouse.name || fullAddress ? (
        <>
          <div className="location-content-grid">

            {/* GUEST HOUSE DETAILS */}
            <section className="location-details-card">

              <div className="location-card-heading">
                <div className="location-icon-box">
                  <Building2 size={23} />
                </div>

                <div>
                  <h2>Accommodation Details</h2>
                  <p>Official guest house information</p>
                </div>
              </div>

              <div className="location-house-name">
                <h3>
                  {guestHouse.name || "Guest House"}
                </h3>

                {guestHouse.description && (
                  <p>{guestHouse.description}</p>
                )}
              </div>

              <div className="location-detail-item">
                <div className="location-detail-icon">
                  <MapPin size={19} />
                </div>

                <div>
                  <span>Full Address</span>
                  <p>
                    {fullAddress || "Address not yet updated by Admin."}
                  </p>
                </div>
              </div>

              <div className="location-detail-item">
                <div className="location-detail-icon">
                  <Phone size={19} />
                </div>

                <div>
                  <span>Contact Number</span>
                  <p>
                    {guestHouse.contactPhone || "Not available"}
                  </p>
                </div>
              </div>

              <div className="location-detail-item">
                <div className="location-detail-icon">
                  <Mail size={19} />
                </div>

                <div>
                  <span>Email Address</span>
                  <p>
                    {guestHouse.contactEmail || "Not available"}
                  </p>
                </div>
              </div>

              {mapUrl && (
                <a
                  href={mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="location-directions-button"
                >
                  <Navigation size={18} />
                  Get Directions
                </a>
              )}

            </section>

            {/* MAP */}
            <section className="location-map-card">

              <div className="location-map-heading">
                <div>
                  <h2>Find Us on Map</h2>
                  <p>Guest house location preview</p>
                </div>

                <MapPin size={23} />
              </div>

              {embedUrl ? (
                <iframe
                  title="Guest House Location Map"
                  src={embedUrl}
                  className="location-map-frame"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              ) : (
                <div className="location-map-empty">
                  <MapPin size={42} />

                  <h3>Location Not Available</h3>

                  <p>
                    The Admin has not updated the guest house address yet.
                  </p>
                </div>
              )}

              {mapUrl && (
                <a
                  href={mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="location-map-external-link"
                >
                  <Globe size={16} />
                  Open in Google Maps
                </a>
              )}

            </section>

          </div>

          {/* INFORMATION NOTE */}
          <div className="location-information-note">
            <Info size={19} />

            <p>
              If you need assistance finding the guest house,
              please contact the guest house administration using
              the contact details provided above.
            </p>
          </div>
        </>
      ) : (
        <div className="location-not-configured">
          <div className="location-empty-icon">
            <MapPin size={36} />
          </div>

          <h2>Guest House Details Not Available</h2>

          <p>
            The guest house address has not been configured yet.
            Please contact the Admin.
          </p>
        </div>
      )}

    </div>
  );
}

export default UserLocation;
