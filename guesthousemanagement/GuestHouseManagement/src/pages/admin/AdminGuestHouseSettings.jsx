
import { useEffect, useState } from "react";
import {
  Building2,
  MapPin,
  Phone,
  Mail,
  Save,
  RotateCcw,
  Globe,
  CheckCircle,
} from "lucide-react";

import { useGuestHouse } from "../../context/GuestHouseContext";
import "../../styles/AdminGuestHouseSettings.css";

function AdminGuestHouseSettings() {
  const { data, updateGuestHouse } = useGuestHouse();

  const [formData, setFormData] = useState({
    name: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    contactPhone: "",
    contactEmail: "",
    description: "",
    mapUrl: "",
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const details = data.guestHouse || {};

    setFormData({
      name: details.name || "",
      address: details.address || "",
      city: details.city || "",
      state: details.state || "",
      pincode: details.pincode || "",
      contactPhone: details.contactPhone || "",
      contactEmail: details.contactEmail || "",
      description: details.description || "",
      mapUrl: details.mapUrl || "",
    });
  }, [data.guestHouse]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setMessage("");
    setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.address.trim() ||
      !formData.city.trim() ||
      !formData.contactPhone.trim()
    ) {
      setError("Please complete all required fields.");
      setMessage("");
      return;
    }

    if (!/^[0-9]{10}$/.test(formData.contactPhone.trim())) {
      setError("Enter a valid 10-digit contact number.");
      setMessage("");
      return;
    }

    if (
      formData.contactEmail &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.contactEmail)
    ) {
      setError("Enter a valid email address.");
      setMessage("");
      return;
    }

    if (formData.mapUrl.trim()) {
      try {
        const url = new URL(formData.mapUrl.trim());

        if (!["http:", "https:"].includes(url.protocol)) {
          throw new Error("Invalid URL protocol");
        }
      } catch {
        setError("Enter a valid map URL starting with https://.");
        setMessage("");
        return;
      }
    }

    const result = updateGuestHouse({
      ...formData,
      name: formData.name.trim(),
      address: formData.address.trim(),
      city: formData.city.trim(),
      state: formData.state.trim(),
      pincode: formData.pincode.trim(),
      contactPhone: formData.contactPhone.trim(),
      contactEmail: formData.contactEmail.trim(),
      description: formData.description.trim(),
      mapUrl: formData.mapUrl.trim(),
    });

    if (result.success) {
      setMessage(result.message);
      setError("");
    }
  };

  const handleReset = () => {
    const details = data.guestHouse || {};

    setFormData({
      name: details.name || "",
      address: details.address || "",
      city: details.city || "",
      state: details.state || "",
      pincode: details.pincode || "",
      contactPhone: details.contactPhone || "",
      contactEmail: details.contactEmail || "",
      description: details.description || "",
      mapUrl: details.mapUrl || "",
    });

    setMessage("");
    setError("");
  };

  return (
    <div className="guest-settings-page">

      <div className="guest-settings-heading">
        <div>
          <span className="guest-settings-eyebrow">
            ADMINISTRATION
          </span>

          <h1>Guest House Settings</h1>

          <p>
            Manage your guest house information and contact details.
          </p>
        </div>

        <div className="guest-settings-heading-icon">
          <Building2 size={28} />
        </div>
      </div>

      {message && (
        <div className="guest-settings-alert success">
          <CheckCircle size={19} />
          {message}
        </div>
      )}

      {error && (
        <div className="guest-settings-alert error">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>

        <section className="guest-settings-card">

          <div className="guest-settings-card-heading">
            <div className="settings-section-icon">
              <Building2 size={21} />
            </div>

            <div>
              <h2>Basic Information</h2>
              <p>Enter the official guest house details.</p>
            </div>
          </div>

          <div className="guest-settings-grid">

            <div className="settings-field full-width">
              <label>Guest House Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter guest house name"
                required
              />
            </div>

            <div className="settings-field full-width">
              <label>Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Enter a short description"
                rows="3"
              />
            </div>

          </div>
        </section>

        <section className="guest-settings-card">

          <div className="guest-settings-card-heading">
            <div className="settings-section-icon">
              <MapPin size={21} />
            </div>

            <div>
              <h2>Address and Location</h2>
              <p>Provide the guest house address.</p>
            </div>
          </div>

          <div className="guest-settings-grid">

            <div className="settings-field full-width">
              <label>Street Address *</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Enter street address"
                required
              />
            </div>

            <div className="settings-field">
              <label>City *</label>
              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="Enter city"
                required
              />
            </div>

            <div className="settings-field">
              <label>State</label>
              <input
                type="text"
                name="state"
                value={formData.state}
                onChange={handleChange}
                placeholder="Enter state"
              />
            </div>

            <div className="settings-field">
              <label>PIN Code</label>
              <input
                type="text"
                name="pincode"
                value={formData.pincode}
                onChange={handleChange}
                placeholder="Enter PIN code"
                maxLength="6"
              />
            </div>

            <div className="settings-field full-width">
              <label>Google Maps Link</label>
              <input
                type="url"
                name="mapUrl"
                value={formData.mapUrl}
                onChange={handleChange}
                placeholder="https://maps.google.com/..."
              />
              <small>
                Paste the guest house location link from Google Maps.
              </small>
            </div>

          </div>
        </section>

        <section className="guest-settings-card">

          <div className="guest-settings-card-heading">
            <div className="settings-section-icon">
              <Phone size={21} />
            </div>

            <div>
              <h2>Contact Information</h2>
              <p>Update the official contact information.</p>
            </div>
          </div>

          <div className="guest-settings-grid">

            <div className="settings-field">
              <label>Contact Number *</label>

              <div className="settings-input-icon">
                <Phone size={17} />

                <input
                  type="tel"
                  name="contactPhone"
                  value={formData.contactPhone}
                  onChange={handleChange}
                  placeholder="10-digit mobile number"
                  maxLength="10"
                  required
                />
              </div>
            </div>

            <div className="settings-field">
              <label>Contact Email</label>

              <div className="settings-input-icon">
                <Mail size={17} />

                <input
                  type="email"
                  name="contactEmail"
                  value={formData.contactEmail}
                  onChange={handleChange}
                  placeholder="guesthouse@example.com"
                />
              </div>
            </div>

          </div>
        </section>

        <div className="guest-settings-actions">

          {formData.mapUrl && (
            <a
              href={formData.mapUrl}
              target="_blank"
              rel="noreferrer"
              className="settings-map-link"
            >
              <Globe size={17} />
              Preview Map
            </a>
          )}

          <button
            type="button"
            className="settings-reset-button"
            onClick={handleReset}
          >
            <RotateCcw size={17} />
            Reset
          </button>

          <button
            type="submit"
            className="settings-save-button"
          >
            <Save size={18} />
            Save Settings
          </button>

        </div>

      </form>
    </div>
  );
}

export default AdminGuestHouseSettings;
