import { useEffect, useSyncExternalStore } from "react";
import { Navbar } from "@/layout/Navbar";
import { Hero } from "@/sections/Hero";
import { About } from "@/sections/About";
import { Projects } from "@/sections/Projects";
import { Experience } from "@/sections/Experience";
import { Contact } from "@/sections/Contact";
import { AllProjects } from "@/pages/AllProjects";

const subscribe = (callback) => {
  window.addEventListener("hashchange", callback);
  return () => window.removeEventListener("hashchange", callback);
};



function App() {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash);
  const showAllProjects = hash === "#/projects";

  // The target section only exists after a page switch, so the browser cannot scroll to it itself.
  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1));
    if (target) target.scrollIntoView({ behavior: "instant" });
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [showAllProjects]);

  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navbar />
      <main> 
        {showAllProjects ? (
          <AllProjects />
        ) : (
          <>
            <Hero />
            <About />
            <Projects />
            <Experience />
            <Contact />
          </>
        )}
      </main>
    </div>
  );
}

export default App
