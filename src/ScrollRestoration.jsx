
import { useEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

function ScrollRestoration() {
  const location = useLocation();
  const navigationType = useNavigationType();

  const positions = useRef({});

  // Save scroll position.
  useEffect(() => {
    const savePosition = () => {
      // Dashboard scrolling is managed by UserLayout.
      if (location.pathname.startsWith("/user")) return;

      const historyIndex = window.history.state?.idx;

      if (historyIndex !== undefined) {
        positions.current[historyIndex] =
          document.documentElement.scrollTop;
      }
    };

    window.addEventListener("scroll", savePosition, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", savePosition);
    };
  }, [location.pathname]);

  // Restore positions only for non-dashboard pages.
  useEffect(() => {
    if (location.pathname.startsWith("/user")) {
      return;
    }

    const historyIndex = window.history.state?.idx;

    if (navigationType === "POP") {
      const savedPosition =
        historyIndex !== undefined
          ? positions.current[historyIndex]
          : undefined;

      if (savedPosition !== undefined) {
        const restore = () => {
          document.documentElement.scrollTop = savedPosition;
        };

        requestAnimationFrame(() => {
          requestAnimationFrame(restore);
        });
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.key, location.pathname, navigationType]);

  return null;
}

export default ScrollRestoration;
