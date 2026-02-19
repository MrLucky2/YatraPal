import { useNavigate } from "react-router-dom";

export default function TripCard({ trip, index }) {
  const navigate = useNavigate();

  // Destination images (reliable links)
  const imageMap = {
    "Himachal Pradesh":
      "https://images.unsplash.com/photo-1509644851169-2acc08aa25b5?auto=format&fit=crop&w=900&q=80",
    Goa:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80",
    Uttarakhand:
      "https://images.unsplash.com/photo-1597045566677-8cf032ed6634?auto=format&fit=crop&w=900&q=80",
  };

  const imageSrc =
    imageMap[trip.location] ||
    "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=80";

  // Trip status logic
  const spotsLeft = trip.max - trip.members;
  let status = "Open";
  let statusColor = "#2a9d8f";

  if (spotsLeft <= 0) {
    status = "Full";
    statusColor = "#d00000";
  } else if (spotsLeft <= 2) {
    status = "Few Spots";
    statusColor = "#f4a261";
  }

  return (
    <div className="trip-card card">
      <div className="trip-image">
        <img src={imageSrc} alt={trip.title} />

        <span className="location-badge">📍 {trip.location}</span>

        <span
          className="status-badge"
          style={{ backgroundColor: statusColor }}
        >
          {status}
        </span>
      </div>

      <div className="trip-info">
        <h3>{trip.title}</h3>
        <p>📅 {trip.date}</p>
        <p>💰 Budget: ₹{trip.budget}</p>
        <p>👥 Members: {trip.members}/{trip.max}</p>

        <button onClick={() => navigate(`/trip/${index}`)}>
          View Details
        </button>
      </div>
    </div>
  );
}
