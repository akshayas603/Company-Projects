
import { useState } from "react";
import {
  AlertCircle,
  Upload,
  X,
  Send,
  Image as ImageIcon
} from "lucide-react";

import { useGuestHouse } from "../../context/GuestHouseContext";
import "../../styles/UserIssues.css";

function UserRaiseIssue() {
  const { currentUser, addIssue } = useGuestHouse();

  const [formData, setFormData] = useState({
    category: "",
    title: "",
    description: ""
  });

  const [photo, setPhoto] = useState("");
  const [photoName, setPhotoName] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));

    setError("");
    setSuccess("");
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file.");
      e.target.value = "";
      return;
    }

    if (file.size > 3 * 1024 * 1024) {
      setError("Photo size must be less than 3 MB.");
      e.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setPhoto(reader.result);
      setPhotoName(file.name);
      setError("");
    };

    reader.onerror = () => {
      setError("Unable to read the selected photo.");
    };

    reader.readAsDataURL(file);
  };

  const removePhoto = () => {
    setPhoto("");
    setPhotoName("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!formData.category) {
      setError("Please select an issue category.");
      return;
    }

    if (!formData.title.trim()) {
      setError("Please enter an issue title.");
      return;
    }

    if (!formData.description.trim()) {
      setError("Please describe the issue.");
      return;
    }

    if (!currentUser?.id) {
      setError("Your login session is not available. Please log in again.");
      return;
    }

    setLoading(true);

    try {
      addIssue({
        userId: currentUser.id,
        reportedById: currentUser.id,
        reportedBy: currentUser.name,
        category: formData.category,
        title: formData.title.trim(),
        description: formData.description.trim(),
        photo: photo
      });

      setFormData({
        category: "",
        title: "",
        description: ""
      });

      setPhoto("");
      setPhotoName("");
      setSuccess("Your issue has been submitted successfully.");
    } catch (err) {
      setError("Unable to submit the issue. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="user-issues-page">

      <div className="user-issues-heading">
        <div>
          <span className="user-issues-eyebrow">
            SUPPORT CENTER
          </span>

          <h1>Raise an Issue</h1>

          <p>
            Report maintenance problems or other guest house concerns.
          </p>
        </div>

        <div className="user-issues-heading-icon">
          <AlertCircle size={29} />
        </div>
      </div>

      <div className="user-issue-form-layout">

        <form
          className="user-issue-form"
          onSubmit={handleSubmit}
        >
          <div className="user-issue-form-title">
            <h2>Issue Details</h2>
            <p>Provide the information below to submit your complaint.</p>
          </div>

          {error && (
            <div className="user-issue-alert error">
              <AlertCircle size={18} />
              {error}
            </div>
          )}

          {success && (
            <div className="user-issue-alert success">
              {success}
            </div>
          )}

          <div className="user-issue-field">
            <label>Reported By</label>

            <input
              type="text"
              value={currentUser?.name || ""}
              readOnly
            />
          </div>

          <div className="user-issue-field">
            <label>Issue Category *</label>

            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            >
              <option value="">Select a category</option>
              <option value="Electrical">Electrical</option>
              <option value="Plumbing">Plumbing</option>
              <option value="Cleaning">Cleaning</option>
              <option value="Furniture">Furniture</option>
              <option value="Washing Machine">Washing Machine</option>
              <option value="Water Supply">Water Supply</option>
              <option value="Internet">Internet</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="user-issue-field">
            <label>Issue Title *</label>

            <input
              type="text"
              name="title"
              placeholder="Example: Bathroom tap is leaking"
              value={formData.title}
              onChange={handleChange}
              maxLength={100}
              required
            />
          </div>

          <div className="user-issue-field">
            <label>Description *</label>

            <textarea
              name="description"
              rows="5"
              placeholder="Explain the problem in detail..."
              value={formData.description}
              onChange={handleChange}
              maxLength={1000}
              required
            />

            <small>
              {formData.description.length}/1000 characters
            </small>
          </div>

          <div className="user-issue-field">
            <label>Upload Photo (Optional)</label>

            {!photo ? (
              <label className="user-issue-upload">
                <Upload size={25} />

                <strong>Click to upload a photo</strong>

                <span>PNG, JPG or JPEG · Maximum 3 MB</span>

                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoChange}
                  hidden
                />
              </label>
            ) : (
              <div className="user-issue-photo-preview">
                <img src={photo} alt="Issue preview" />

                <div>
                  <strong>{photoName}</strong>
                  <p>Photo attached successfully.</p>
                </div>

                <button
                  type="button"
                  onClick={removePhoto}
                  className="user-issue-remove-photo"
                  aria-label="Remove photo"
                >
                  <X size={18} />
                </button>
              </div>
            )}
          </div>

          <div className="user-issue-form-actions">
            <button
              type="submit"
              className="user-issue-submit"
              disabled={loading}
            >
              <Send size={17} />
              {loading ? "Submitting..." : "Submit Issue"}
            </button>
          </div>
        </form>

        <aside className="user-issue-help-card">
          <div className="user-issue-help-icon">
            <ImageIcon size={23} />
          </div>

          <h3>Before submitting</h3>

          <ul>
            <li>Choose the correct issue category.</li>
            <li>Describe the problem clearly.</li>
            <li>Attach a photo when it helps explain the issue.</li>
            <li>Check your issue status under My Issues.</li>
          </ul>

          <div className="user-issue-help-note">
            <strong>What happens next?</strong>
            <p>
              Your complaint will be recorded and made available
              to the administrator for review.
            </p>
          </div>
        </aside>

      </div>
    </div>
  );
}

export default UserRaiseIssue;
