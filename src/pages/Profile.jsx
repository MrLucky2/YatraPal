export default function Profile() {
  return (
    <div className="profile-page section">

      {/* TOP PROFILE CARD */}
      <div className="profile-card">
        <img
          src="https://source.unsplash.com/120x120/?portrait"
          alt="Profile"
          className="profile-pic"
        />
        <div>
          <h2>Rahul Sharma</h2>
          <p>Adventure Lover | Solo Traveler</p>
          <p>⭐ 4.9 Rating • 5 Trips Completed</p>
        </div>
      </div>

      {/* ABOUT */}
      <div className="profile-section">
        <h3>About Me</h3>
        <p>
          I love mountains, road trips, and exploring hidden places.
          Friendly, respectful, and always excited to meet new travelers.
        </p>
      </div>

      {/* INTERESTS */}
      <div className="profile-section">
        <h3>Travel Interests</h3>
        <div className="interest-tags">
          <span>🏔 Trekking</span>
          <span>🏖 Beaches</span>
          <span>📸 Photography</span>
          <span>🚗 Road Trips</span>
        </div>
      </div>

      {/* TRAVEL HISTORY */}
      <div className="profile-section">
        <h3>Trips Completed</h3>
        <ul>
          <li>Manali Snow Trip</li>
          <li>Goa Beach Trip</li>
          <li>Rishikesh Camping</li>
        </ul>
      </div>

    </div>
  );
}
