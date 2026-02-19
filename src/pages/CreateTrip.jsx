import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function CreateTrip() {
  const navigate = useNavigate();

  const [trip, setTrip] = useState({
    title: "",
    destination: "",
    startDate: "",
    endDate: "",
    budget: "",
    maxMembers: "",
    type: "",
    payment: "",
    notes: "",
    coverPhoto: null
  });

  const handleChange = (e) => {
    if (e.target.name === "coverPhoto") {
      setTrip({ ...trip, coverPhoto: e.target.files[0] });
    } else {
      setTrip({ ...trip, [e.target.name]: e.target.value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Later we send trip data to backend here
    navigate("/trip-payment");
  };

  return (
    <div className="form-container">
      <h2>Create a New Trip</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="Trip Title (e.g., Goa Beach Trip)"
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="destination"
          placeholder="Destination"
          onChange={handleChange}
          required
        />

        {/* DATE ROW */}
        <div className="date-row">
          <div className="date-field">
            <label>Start Date</label>
            <input type="date" name="startDate" onChange={handleChange} required />
          </div>

          <div className="date-field">
            <label>End Date</label>
            <input type="date" name="endDate" onChange={handleChange} required />
          </div>
        </div>

        <input
          type="number"
          name="budget"
          placeholder="Estimated Budget (₹)"
          onChange={handleChange}
        />

        <input
          type="number"
          name="maxMembers"
          placeholder="Maximum Members"
          onChange={handleChange}
        />

        <select name="type" onChange={handleChange} required>
          <option value="">Select Trip Type</option>
          <option>Adventure</option>
          <option>Beach</option>
          <option>Religious</option>
          <option>Nature</option>
          <option>City Tour</option>
        </select>

        {/* COVER PHOTO */}
        <label>Upload Trip Cover Photo</label>
        <input type="file" name="coverPhoto" accept="image/*" onChange={handleChange} />

        {/* PAYMENT FIELD */}
        <label>Confirmation Charge (₹)</label>
        <input
          type="number"
          name="payment"
          placeholder="Amount required to join trip"
          onChange={handleChange}
        />

        <p className="small-text">
          This amount confirms participation and can be used during the trip.
        </p>

        <textarea
          name="notes"
          placeholder="Additional trip details..."
          rows="3"
          onChange={handleChange}
        ></textarea>

        <button type="submit">Create Trip</button>
      </form>
    </div>
  );
}
