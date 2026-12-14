import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import GithubRepos from "./components/GithubRepos";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import CommandPalette from "./components/CommandPalette";
import KeyboardToast from "./components/KeyboardToast";

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("portfolio-theme") === "dark";
  });
  const [activeSection, setActiveSection] = useState("hero");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [showToast, setShowToast] = useState(() => {
    return sessionStorage.getItem("portfolio-kb-toast-seen") !== "true";
  });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
      localStorage.setItem("portfolio-theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("portfolio-theme", "light");
    }
  }, [darkMode]);

  useEffect(() => {
    const handleGlobalKeys = (e) => {
      const tag = document.activeElement?.tagName;
      const isTyping = tag === "INPUT" || tag === "TEXTAREA";

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "f") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      } else if (e.key === "/" && !isTyping && !showToast) {
        e.preventDefault();
        setPaletteOpen(true);
      }
    };
    window.addEventListener("keydown", handleGlobalKeys);
    return () => window.removeEventListener("keydown", handleGlobalKeys);
  }, [showToast]);

  useEffect(() => {
    const sectionIds = ["hero", "about", "projects", "certifications", "github", "contact"];
    const onScroll = () => {
      const scrollPosition = window.scrollY + 220;
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && scrollPosition >= el.offsetTop && scrollPosition < el.offsetTop + el.offsetHeight) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const dismissToast = () => {
    setShowToast(false);
    sessionStorage.setItem("portfolio-kb-toast-seen", "true");
  };

  return (
      <div className="min-h-screen bg-white text-black dark:bg-black dark:text-white transition-colors duration-200">
        <Navbar
            activeSection={activeSection}
            darkMode={darkMode}
            onToggleTheme={() => setDarkMode((prev) => !prev)}
            onOpenPalette={() => setPaletteOpen(true)}
        />

        <main className="md:pl-[72px]">
          <div className="max-w-3xl mx-auto px-6 sm:px-10">
            <Hero onToggleTheme={() => setDarkMode((prev) => !prev)} />
            <About />
            <Projects
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
            />
            <Certifications />
            <GithubRepos />
            <Contact />
            <Footer />
          </div>
        </main>

        <CommandPalette
            isOpen={paletteOpen}
            onClose={() => setPaletteOpen(false)}
            onSelectCategory={setSelectedCategory}
            onToggleTheme={() => setDarkMode((prev) => !prev)}
        />

        <KeyboardToast visible={showToast} onDismiss={dismissToast} />
      </div>
  );
}
