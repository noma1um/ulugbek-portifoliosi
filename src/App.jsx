import React, { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import Preloader from "./components/Preloader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutBento from "./components/AboutBento";
import SkillsSection from "./components/SkillsSection";
import ProjectsSwiper from "./components/ProjectsSwiper";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

function PortfolioHome() {
  useEffect(() => {
    const sections = document.querySelectorAll(".reveal-section");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.12 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white">
      <Navbar />
      <main>
        <Hero />
        <div className="reveal-section">
          <AboutBento />
        </div>
        <div className="reveal-section">
          <SkillsSection />
        </div>
        <div className="reveal-section">
          <ProjectsSwiper />
        </div>
        <div className="reveal-section">
          <ContactSection />
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading && <Preloader onFinish={() => setLoading(false)} />}
      <Routes>
        <Route path="*" element={<PortfolioHome />} />
      </Routes>
    </>
  );
}
