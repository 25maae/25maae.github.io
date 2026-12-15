import { Navigate, Route, Routes, useLocation } from "react-router";
import { useEffect } from "react";
import Navbar from "./components/Navbar";
import AboutPage from "./pages/AboutPage";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import ProjectPage from "./pages/ProjectPage";
import { ReactLenis, useLenis } from "/utils/lenis";

function App() {
  const location = useLocation();
  const lenis = useLenis();

  useEffect(() => {
    if (location.pathname === "/" && ["#projekter", "#kontakt"].includes(location.hash)) {
      const target = document.getElementById(location.hash.slice(1));
      if (target) {
        if (lenis) lenis.scrollTo(target, { immediate: true });
        else target.scrollIntoView({ behavior: "instant" });
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    lenis?.scrollTo(0, { immediate: true });
  }, [location.pathname, location.hash, lenis]);

  return (
    <>
      <Navbar />
      <ReactLenis root>
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/projects" element={<Navigate to="/#projekter" replace />} />
            <Route path="/projects/:slug" element={<ProjectPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<Navigate to="/#kontakt" replace />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
      </ReactLenis>
    </>
  );
}

export default App;
