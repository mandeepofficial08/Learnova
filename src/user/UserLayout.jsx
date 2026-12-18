
import { useEffect, useRef } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";

import UserSidebar from "./UserSidebar";
import Home from "./Home";
import Courses from "./Courses";
import Tracking from "./Tracking";

const sections = [
  { id: "home-section", path: "/user" },
  { id: "courses-section", path: "/user/courses" },
  { id: "tracking-section", path: "/user/tracking" },
];

function UserLayout() {
  const location = useLocation();
  const navigate = useNavigate();

  const programmaticScroll = useRef(false);
  const manualNavigation = useRef(false);
  const scrollTimer = useRef(null);
  const animationFrame = useRef(null);

  const isDashboard = sections.some(
    (section) => section.path === location.pathname
  );

  // Handle navbar navigation.
  // Do not scroll again when the URL was changed by manual scrolling.
  useEffect(() => {
    if (!isDashboard) return;

    if (manualNavigation.current) {
      manualNavigation.current = false;
      return;
    }

    const section = sections.find(
      (item) => item.path === location.pathname
    );

    if (!section) return;

    const element = document.getElementById(section.id);
    if (!element) return;

    programmaticScroll.current = true;

    element.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    const unlockScroll = () => {
      programmaticScroll.current = false;
      clearTimeout(scrollTimer.current);
    };

    window.addEventListener("scrollend", unlockScroll, {
      once: true,
    });

    // Fallback in case scrollend is unavailable.
    scrollTimer.current = setTimeout(unlockScroll, 1800);

    return () => {
      window.removeEventListener("scrollend", unlockScroll);
      clearTimeout(scrollTimer.current);
    };
  }, [location.pathname, isDashboard]);

  // Detect which section is visible and update only the URL.
  useEffect(() => {
    if (!isDashboard) return;

    const handleScroll = () => {
      if (programmaticScroll.current) return;
      if (animationFrame.current) return;

      animationFrame.current = requestAnimationFrame(() => {
        animationFrame.current = null;

        const activationLine = 150;
        let activeSection = sections[0];

        sections.forEach((section) => {
          const element = document.getElementById(section.id);
          if (!element) return;

          const top = element.getBoundingClientRect().top;

          if (top <= activationLine) {
            activeSection = section;
          }
        });

        if (location.pathname !== activeSection.path) {
          manualNavigation.current = true;

          navigate(activeSection.path, {
            replace: true,
          });
        }
      });
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);

      if (animationFrame.current) {
        cancelAnimationFrame(animationFrame.current);
        animationFrame.current = null;
      }
    };
  }, [isDashboard, location.pathname, navigate]);

  useEffect(() => {
    return () => {
      clearTimeout(scrollTimer.current);
      if (animationFrame.current) {
        cancelAnimationFrame(animationFrame.current);
      }
    };
  }, []);

  return (
    <div className="user-layout">
      <UserSidebar />

      <main className="user-layout-main">
        {isDashboard ? (
          <>
            <section id="home-section">
              <Home />
            </section>

            <section id="courses-section">
              <Courses />
            </section>

            <section id="tracking-section">
              <Tracking />
            </section>
          </>
        ) : (
          <Outlet />
        )}
      </main>
    </div>
  );
}

export default UserLayout;
