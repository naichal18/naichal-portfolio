import React, { useEffect, useState } from "react";

import Preloader from "./components/Preloader/Preloader";

import Hero from "./components/Hero/Hero";
import WhatIDo from "./components/WhatIDo/WhatIDo";
import SelectedWorks from "./components/SelectedWorks/SelectedWorks";
import AboutMe from "./components/AboutMe/AboutMe";
import Navbar from "./components/Navbar/Navbar";
import Experience from "./components/Experience/Experience";
import Skills from "./components/Skills/Skills";
import Certifications from "./components/Certifications/Certifications";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";

import AIAssistant from "./components/AI/AIAssistant";
import UserCursor from "./components/UserCursor/UserCursor";

import "./App.css";

function App() {
  const [currentPath, setCurrentPath] = useState(
    window.location.pathname
  );

  /*
   * ==========================================
   * PORTFOLIO PRELOADER
   * ==========================================
   *
   * Preloader only starts when the website
   * is initially opened at "/".
   *
   * It will NOT start again when coming back
   * from the AI Assistant.
   */

  const [loading, setLoading] = useState(
    window.location.pathname === "/"
  );

  /*
   * ==========================================
   * SPA ROUTE LISTENER
   * ==========================================
   *
   * history.pushState() does not automatically
   * tell React that the URL changed.
   *
   * Therefore we listen for "popstate".
   */

  useEffect(() => {
    const handleRouteChange = () => {
      setCurrentPath(window.location.pathname);
    };

    window.addEventListener(
      "popstate",
      handleRouteChange
    );

    return () => {
      window.removeEventListener(
        "popstate",
        handleRouteChange
      );
    };
  }, []);

  /*
   * ==========================================
   * CUSTOM CURSOR
   * ==========================================
   */

  useEffect(() => {
    document.body.classList.add(
      "user-cursor-active"
    );

    return () => {
      document.body.classList.remove(
        "user-cursor-active"
      );
    };
  }, []);

  /*
   * ==========================================
   * AI ASSISTANT ROUTE
   * ==========================================
   */

  if (currentPath === "/ai") {
    return (
      <>
        <UserCursor />

        <AIAssistant />
      </>
    );
  }

  /*
   * ==========================================
   * MAIN PORTFOLIO
   * ==========================================
   */

  return (
    <>
      {/* Custom NG cursor */}
      <UserCursor />

      {/* Portfolio preloader */}
      {loading && (
        <Preloader
          onComplete={() => {
            setLoading(false);
          }}
        />
      )}

      {/* Portfolio sections */}
      <Hero />

      <WhatIDo />

      <SelectedWorks />

      <AboutMe />

      <Navbar />

      <Experience />

      <Skills />

      <Certifications />

      <Contact />

      <Footer />
    </>
  );
}

export default App;