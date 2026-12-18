
import { Link, useLocation } from "react-router-dom";
import {
  Play,
  NotebookPen,
  Activity,
  ArrowLeft,
  ArrowRight,
  LockKeyhole,
} from "lucide-react";
import "./CourseDetail.css";

function CourseDetail() {
  const location = useLocation();

  const course = location.state?.course || {
    title: "Web Development",
    category: "Web Development",
    description:
      "Learn new concepts, explore useful resources and build your knowledge step by step.",
  };

  const courseSlug = (course.title || "course")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  const resources = [
    {
      number: "01",
      title: "Video Lessons",
      description:
        "Watch lessons, understand concepts and learn at your own pace.",
      icon: Play,
      image: `/images/courses/${courseSlug}-video.png`,
      alt: `${course.title} video lessons`,
    },
    {
      number: "02",
      title: "Notes & Explanations",
      description:
        "Explore clear notes and explanations to revise important topics.",
      icon: NotebookPen,
      image: `/images/courses/${courseSlug}-notes.png`,
      alt: `${course.title} notes and explanations`,
    },
    {
      number: "03",
      title: "Learning Activity",
      description:
        "Keep track of your learning time and follow your progress.",
      icon: Activity,
      image: `/images/courses/${courseSlug}-activity.png`,
      alt: `${course.title} learning activity`,
    },
  ];

  return (
    <main className="guest-course-page">
      <Link to="/explore" className="guest-back-link">
        <ArrowLeft size={17} />
        Back to Explore
      </Link>

      {/* COURSE INTRO */}
      <section className="guest-course-hero">
        <div className="guest-hero-content">
          <h1>{course.title || "Course Details"}</h1>
          <p>
            {course.description ||
              "Explore the concepts and resources available in this course."}
          </p>
        </div>

        <div className="guest-hero-decoration">
          <span>{course.category || "LEARNOVA"}</span>
        </div>
      </section>

      {/* COURSE RESOURCES */}
      <section className="guest-resources">
        {resources.map((resource) => {
          const Icon = resource.icon;

          return (
            <article className="guest-resource" key={resource.number}>
              <div className="guest-resource-info">
                <span className="guest-resource-number">
                  {resource.number}
                </span>

                <div className="guest-resource-title">
                  <Icon size={21} strokeWidth={1.8} />
                  <h2>{resource.title}</h2>
                </div>

                <p>{resource.description}</p>
              </div>

              <div className="guest-resource-image">
                <img
                  src={resource.image}
                  alt={resource.alt}
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              </div>
            </article>
          );
        })}
      </section>

      {/* ACCOUNT CTA */}
      <section className="guest-course-cta">
        <div className="guest-cta-icon">
          <LockKeyhole size={23} />
        </div>

        <h2>Make this your learning space.</h2>

        <p>
          Create your free account to access lessons, notes and
          learning progress in one place.
        </p>

        <div className="guest-course-actions">
          <Link to="/register" className="guest-login-button">
            Create Your Account <ArrowRight size={17} />
          </Link>

          <Link to="/login" className="guest-register-button">
            Already have an account? Log in
          </Link>
        </div>
      </section>
    </main>
  );
}

export default CourseDetail;
