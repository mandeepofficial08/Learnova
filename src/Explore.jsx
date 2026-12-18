
import { useEffect, useState } from "react";
import "./Explore.css";
import { useNavigate } from "react-router-dom";

function getLoggedInUser() {
  try {
    const storedUser =
      localStorage.getItem("learnovaUser") ||
      sessionStorage.getItem("learnovaUser");

    return storedUser ? JSON.parse(storedUser) : null;
  } catch {
    return null;
  }
}

function Explore() {
  const navigate = useNavigate();

  const [courses, setCourses] = useState([]);
  const [showExplore, setShowExplore] = useState(false);
  const [isDark, setIsDark] = useState(false);

  // Fetch courses
  useEffect(() => {
    fetch("http://localhost/Learnova_backend/courses.php")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch courses");
        }
        return response.json();
      })
      .then((data) => {
        if (!data.success || !Array.isArray(data.courses)) {
          throw new Error("Invalid course data");
        }

        setCourses(data.courses);
      })
      .catch((error) => {
        console.error("Course API error:", error);
      });
  }, []);

  // Explore background transition
     // Smooth background transition while entering and leaving Explore
  useEffect(() => {
    const section = document.getElementById("explore");
    if (!section) return;

    const handleScroll = () => {
      const rect = section.getBoundingClientRect();
      const height = window.innerHeight;
      const fadeDistance = 400;

      const clamp = (value) => Math.max(0, Math.min(1, value));

      const entering = clamp((height - rect.top) / fadeDistance);
      const leaving = clamp(rect.bottom / fadeDistance);

      const darkness = Math.min(entering, leaving);

      // Beige to dark brown
      const light = [245, 238, 228];
      const dark = [33, 27, 24];

      const color = light.map((value, index) =>
        Math.round(value + (dark[index] - value) * darkness)
      );

      section.style.backgroundColor = `rgb(${color.join(", ")})`;

      setIsDark(darkness > 0.5);
      setShowExplore(darkness > 0.08);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  // Course navigation
  const openCourse = (course) => {
    const user = getLoggedInUser();

    if (user && course.id) {
      navigate(`/user/courses/${course.id}`);
    } else {
      navigate("/coursedetail", {
        state: {
          course,
        },
      });
    }
  };

  const renderCourseGroup = (groupIndex) => (
    <div
      className="course-marquee-group"
      key={groupIndex}
      aria-hidden={groupIndex === 1}
    >
      {courses.map((course, index) => (
        <button
          type="button"
          className="explore-course-card"
          key={`${groupIndex}-${course.id}-${index}`}
        
          tabIndex={groupIndex === 1 ? -1 : 0}
        >
          <div className="course-card-top">
            <span>LEARNOVA</span>
            
          </div>

          <div className="course-card-content">
            <h2>{course.title}</h2>
            <p>{course.description}</p>
          </div>

          
        </button>
      ))}
    </div>
  );

  return (
    <section
      id="explore"
      className={`explore-page ${showExplore ? "show" : ""} ${
        isDark ? "is-dark" : ""
      }`}
    >
      <div className="explore-header">
        <div className="explore-heading">
          <h1>
            What are you curious
            <br />
            about?
          </h1>
        </div>

        {/* Original study cards preserved */}
        <div className="study-cards">
          <div className="study-card study-card-html">
            <small>01 / MARKUP</small>
            <strong>HTML</strong>
          </div>

          <div className="study-card study-card-logic">
            <small>02 / LOGIC</small>
            <strong>Logic</strong>
          </div>

          <div className="study-card study-card-sql">
            <small>03 / DATA</small>
            <strong>SQL</strong>
          </div>
        </div>
      </div>

      <div className="course-marquee-section">
        <div className="course-marquee-heading">
          <p>Find something new to learn.</p>
        </div>

        {courses.length > 0 ? (
          <div className="course-marquee">
            <div className="course-marquee-track">
              {renderCourseGroup(0)}
              {renderCourseGroup(1)}
            </div>
          </div>
        ) : (
          <p className="course-loading">Loading courses...</p>
        )}
      </div>
    </section>
  );
}

export default Explore;
