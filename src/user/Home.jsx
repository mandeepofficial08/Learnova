
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  BookOpen,
  Compass,
  Target,
  Pencil,
} from "lucide-react";
import "./Home.css";
import image from "../assets/default-profile.png";

function Home() {
  const storedUser =
    localStorage.getItem("learnovaUser") ||
    sessionStorage.getItem("learnovaUser");

  const user = storedUser ? JSON.parse(storedUser) : null;

  const name = user?.name || "Learner";
  const email = user?.email || "No email available";
  const firstLetter = name.charAt(0).toUpperCase();

  const getGreeting = () => {
    const hour = new Date().getHours();

    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
  };

  return (
    <div className="user-home">
      {/* ANIMATED BACKGROUND */}
      <div className="home-bg-shape home-bg-shape-one"></div>
      <div className="home-bg-shape home-bg-shape-two"></div>
      <div className="home-bg-shape home-bg-shape-three"></div>

      <div className="home-small-shape home-small-shape-one"></div>
      <div className="home-small-shape home-small-shape-two"></div>
      <div className="home-small-shape home-small-shape-three"></div>

      <div className="home-dashboard">
        {/* GREETING + PROFILE */}
        <div className="main-grid">
          <section className="message-card">
            <div className="message-content">
              <p>{getGreeting()},</p>
              <h1>{name}</h1>
              <span>Welcome back to Learnova.</span>
            </div>
          </section>

          {/* PROFILE CARD */}
          <section className="profile-small-card">
  <div className="avatar-small">
  {user?.avatar || user?.profileImage ? (
    <img
      src={user.avatar || user.profileImage}
      alt={name}
    />
  ) : (
    <img
      src={image}
      alt="Default profile"
    />
  )}
</div>

  <div className="small-profile-info">
    <h2>{name}</h2>
    <p>{email}</p>

    <Link to="/user/settings" className="edit-profile-button">
      <Pencil size={13} />
      Edit Profile
    </Link>
  </div>
</section>
        </div>

        {/* THREE NAVIGATION CARDS */}
        <div className="three-cards">
  <Link to="/user/courses" className="mini-card pick-card">
    <BookOpen size={23} />
    <h3>Your Learning Space</h3>
  </Link>

  <Link to="/explore" className="mini-card explore-card">
    <Compass size={23} />
    <h3>Find Your Next Course</h3>
  </Link>

  <Link to="/user/tracking" className="mini-card goal-card">
    <Target size={23} />
    <h3>Find Your Progress</h3>
  </Link>
</div>
      </div>
    </div>
  );
}

export default Home;
