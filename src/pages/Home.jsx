import "./Home.css";

const Home = () => {
  return (
    <div className="home-hero">
      <div className="overlay">
        <div className="hero-content">
          <h1>
            Welcome to <span>YatraPal</span> 🌍
          </h1>
          <p>Your smart travel companion for planning, chatting & booking trips.</p>

          <div className="hero-buttons">
            <a href="/login" className="btn primary">Login</a>
            <a href="/register" className="btn secondary">Get Started</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
