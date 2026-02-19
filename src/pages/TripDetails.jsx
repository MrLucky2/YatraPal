import { useParams } from "react-router-dom";

export default function TripDetails() {
  const { id } = useParams();

  const trip = {
    title: "Manali Snow Adventure",
    location: "Manali, Himachal Pradesh",
    date: "12 Dec – 18 Dec",
    budget: 8000,
    members: 3,
    max: 5,
    description:
      "Experience snow, mountains, trekking, river views, and cozy bonfires with an amazing group of travelers."
  };

  return (
    <div className="dashboard">
      <h2>{trip.title}</h2>

      <p style={{color:"#2a9d8f", fontWeight:"bold"}}>Status: Open for Joining</p>

      <p><strong>📍 Location:</strong> {trip.location}</p>
      <p><strong>📅 Dates:</strong> {trip.date}</p>
      <p><strong>💰 Budget:</strong> ₹{trip.budget}</p>
      <p><strong>👥 Members:</strong> {trip.members}/{trip.max}</p>

      <p style={{ marginTop: "15px" }}>{trip.description}</p>

      {/* TRIP ITINERARY */}
      <div style={{ marginTop: "30px" }}>
        <h3>Trip Itinerary (Planned Together)</h3>
        <p style={{fontSize:"14px"}}>
          All members contribute equally to the itinerary planning.
          No single person has control over the plan.
        </p>
        <ul>
          <li><strong>Day 1:</strong> Arrival & group meetup</li>
          <li><strong>Day 2:</strong> Solang Valley visit</li>
          <li><strong>Day 3:</strong> Snow activities</li>
          <li><strong>Day 4:</strong> Local market & return</li>
        </ul>
      </div>

      {/* THINGS TO CARRY */}
      <div style={{ marginTop: "25px" }}>
        <h3>Things to Carry (Group Decided)</h3>
        <p style={{fontSize:"14px"}}>
          Packing list is suggested and agreed upon by all members.
        </p>
        <ul>
          <li>Warm clothes 🧥</li>
          <li>Trekking shoes 👟</li>
          <li>Power bank 🔋</li>
          <li>ID proof 🪪</li>
        </ul>
      </div>

      {/* SAFETY & RULES */}
      <div style={{ marginTop: "25px" }}>
        <h3>Safety & Group Rules (Mutual Agreement)</h3>
        <ul>
          <li>Respect all group members</li>
          <li>No harmful or unsafe behavior</li>
          <li>Emergency contact shared with group</li>
        </ul>
      </div>

      {/* TRIP MEMBERS */}
      <div style={{ marginTop: "25px" }}>
        <h3>Trip Members</h3>
        <p style={{fontSize:"14px"}}>Every member has equal decision-making rights.</p>

        <div className="member-card"><p><strong>Riya Sharma</strong></p></div>
        <div className="member-card"><p><strong>Amit Verma</strong></p></div>
        <div className="member-card"><p><strong>Sneha Patel</strong></p></div>
      </div>

      {/* ORGANIZER BADGE */}
      <div style={{ marginTop: "25px" }} className="member-card">
        <h3>Community Recognized Organizer</h3>
        <p style={{fontSize:"14px"}}>
          This badge is given after trip completion if all members agree and the person has rating ≥ 4.8.
          It is only a recognition badge and gives NO special powers.
        </p>
        <p><strong>Name:</strong> Rahul Sharma</p>
        <p><strong>Rating:</strong> ⭐ 4.9</p>
      </div>

      {/* PHOTO GALLERY */}
      <div style={{ marginTop: "30px" }}>
        <h3>Trip Photo Gallery (Mandatory for Group)</h3>
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <img src="https://source.unsplash.com/200x150/?mountain" alt="" />
          <img src="https://source.unsplash.com/200x150/?snow" alt="" />
          <img src="https://source.unsplash.com/200x150/?travel" alt="" />
        </div>
      </div>

      {/* REQUEST TO JOIN */}
      <button
        className="primary-btn"
        style={{ marginTop: "20px" }}
        onClick={() => alert("Request sent! Talk with members in chat before payment.")}
      >
        Request to Join
      </button>

      {/* CHAT */}
      <div style={{ marginTop: "15px" }}>
        <button
          className="primary-btn"
          style={{ background: "#457b9d" }}
          onClick={() => window.location.href = `/trip-chat/${id}`}
        >
          Open Group Chat (Polls available inside)
        </button>
      </div>

      {/* PAYMENT */}
      <div style={{ marginTop: "15px" }}>
        <button
          className="primary-btn"
          style={{ background: "#2a9d8f" }}
          onClick={() => window.location.href = "/trip-payment"}
        >
          Proceed to Payment (After Approval)
        </button>
      </div>

      {/* MAP */}
      <div style={{ marginTop: "30px" }}>
        <h3>Trip Location Map</h3>
        <iframe
          title="trip-location"
          width="100%"
          height="300"
          style={{ borderRadius: "10px" }}
          src="https://www.google.com/maps?q=Manali,Himachal+Pradesh&output=embed"
        ></iframe>
      </div>
    </div>
  );
}
