import "./Hero.css";
import hero from "./assets/hero.png";
import { useNavigate } from "react-router-dom";


function Hero() {
  const navigate = useNavigate();

const handleGetStarted = () => {
  const user = localStorage.getItem("learnovaUser");

  if (user) {
    navigate("/user");
  } else {
    navigate("/login");
  }
};
  return (
    <section className="hero" id="home">

      <img
        className="hero-image"
        src={hero}
        alt="Learning"
      />

      <div className="hero-overlay"></div>

      <div className="hero-content">

        <h1>Welcome to Learnova</h1>

        <p>
          Your journey to knowledge starts here.
        </p>
<button className="hero-btn" onClick={handleGetStarted}>
  Get Started
</button>

      </div>

    </section>
  );
}

export default Hero;