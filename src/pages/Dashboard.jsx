import TripCard from "../components/TripCard";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  const trips = [
    {
      title: "Manali Snow Adventure",
      location: "Himachal Pradesh",
      date: "12 Dec – 18 Dec",
      budget: 8000,
      members: 3,
      max: 5,
    },
    {
      title: "Goa Beach Trip",
      location: "Goa",
      date: "5 Jan – 10 Jan",
      budget: 12000,
      members: 2,
      max: 6,
    },
    {
      title: "Rishikesh Camping & Rafting",
      location: "Uttarakhand",
      date: "20 Nov – 25 Nov",
      budget: 6000,
      members: 4,
      max: 8,
    },
  ];

  return (
    <>
      {/* HERO SECTION */}
      <div className="hero-full">
        <div className="hero-overlay">
          <div className="hero-content">
            <h1>Find Travel Buddies. Explore Together.</h1>
            <p>
              Join verified travelers, plan trips together, and make unforgettable memories.
            </p>
            <button
              className="primary-btn"
              onClick={() => navigate("/create-trip")}
            >
              Create a Trip
            </button>
          </div>
        </div>
      </div>

      {/* FEATURES SECTION */}
      <div className="features-section section">
        <h2>Why Travel with YatraPal?</h2>

        <div className="features-grid">
          <div className="feature-card card">
            <h3>👥 Find Travel Buddies</h3>
            <p>Connect with like-minded travelers based on interests and travel style.</p>
          </div>

          <div className="feature-card card">
            <h3>🗺 Plan Together</h3>
            <p>Group decisions for itinerary, packing list, and safety rules.</p>
          </div>

          <div className="feature-card card">
            <h3>💬 Group Chat & Polls</h3>
            <p>Discuss plans, vote on options, and share photos before the trip.</p>
          </div>

          <div className="feature-card card">
            <h3>⭐ Trusted Community</h3>
            <p>Ratings, reviews, and verified members make travel safer.</p>
          </div>
        </div>
      </div>

      {/* TRIPS SECTION */}
      <div className="dashboard section">
        <h2>Explore Upcoming Trips</h2>

        <div className="trips-grid">
          {trips.map((trip, index) => (
            <TripCard key={index} trip={trip} index={index} />
          ))}
        </div>
      </div>
    </>
  );
}
