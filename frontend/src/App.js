import React, { useEffect, useState } from "react";
import "@/App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Stack from "./components/Stack";
import Services from "./components/Services";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import CustomCursor from "./components/CustomCursor";
import ChatWidget from "./components/ChatWidget";
import CommandPalette from "./components/CommandPalette";

function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const total = h.scrollHeight - h.clientHeight;
      setProgress(total > 0 ? Math.min(100, (window.scrollY / total) * 100) : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] z-[60] bg-transparent pointer-events-none"
    >
      <div
        className="h-full bg-gradient-to-r from-green via-sky-400 to-violet-400 transition-[width] duration-100"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}

function App() {
  return (
    <div className="App">
      <ScrollProgress />
      <CustomCursor />
      <Navbar />
      <Hero />
      <Skills />
      <Stack />
      <Services />
      <Experience />
      <Projects />
      <Contact />
      <Footer />
      <ChatWidget />
      <CommandPalette />
    </div>
  );
}

export default App;
