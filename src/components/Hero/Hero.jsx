import React, {
  useEffect,
  useRef,
} from "react";

import EvilEye from "../EvilEye/EvilEye";

import "./Hero.css";

const skills = [
  "DATA ANALYST",
  "PROBLEM SOLVER",
  "AI EXPLORER",
  "SYSTEM BUILDER",
];

function Hero() {
  const heroRef = useRef(null);
  const cardRef = useRef(null);
  const spotlightRef = useRef(null);

  /*
   * ==========================================
   * OPEN AI ASSISTANT
   * ==========================================
   *
   * We intentionally use pushState instead
   * of href="/ai".
   *
   * This prevents the browser from performing
   * a complete page reload.
   */

  const openAIAssistant = () => {
    window.history.pushState(
      {},
      "",
      "/ai"
    );

    window.dispatchEvent(
      new PopStateEvent("popstate")
    );
  };

  /*
   * ==========================================
   * HERO MOUSE EFFECT
   * ==========================================
   */

  useEffect(() => {
    const hero = heroRef.current;
    const card = cardRef.current;
    const spotlight = spotlightRef.current;

    if (!hero || !card || !spotlight) {
      return;
    }

    const handleMouseMove = (event) => {
      const rect =
        hero.getBoundingClientRect();

      const mouseX =
        event.clientX - rect.left;

      const mouseY =
        event.clientY - rect.top;

      spotlight.style.left =
        `${mouseX}px`;

      spotlight.style.top =
        `${mouseY}px`;

      const cardRect =
        card.getBoundingClientRect();

      const centerX =
        cardRect.left +
        cardRect.width / 2;

      const centerY =
        cardRect.top +
        cardRect.height / 2;

      const rotateY =
        ((event.clientX - centerX) /
          (cardRect.width / 2)) *
        8;

      const rotateX =
        -(
          (event.clientY - centerY) /
          (cardRect.height / 2)
        ) *
        8;

      card.style.transform = `
        perspective(1200px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        translateY(-4px)
      `;
    };

    const handleMouseLeave = () => {
      card.style.transform = `
        perspective(1200px)
        rotateX(0deg)
        rotateY(0deg)
        translateY(0)
      `;
    };

    hero.addEventListener(
      "mousemove",
      handleMouseMove
    );

    hero.addEventListener(
      "mouseleave",
      handleMouseLeave
    );

    return () => {
      hero.removeEventListener(
        "mousemove",
        handleMouseMove
      );

      hero.removeEventListener(
        "mouseleave",
        handleMouseLeave
      );
    };
  }, []);

  return (
    <section
      ref={heroRef}
      className="hero"
      id="home"
    >
      {/* ==========================================
          BACKGROUND
      ========================================== */}

      <div className="hero-background">
        <EvilEye
          eyeColor="#FF6F37"
          intensity={0.7}
          pupilSize={0.6}
          irisWidth={0.25}
          glowIntensity={0.18}
          scale={0.8}
          noiseScale={1}
          pupilFollow={1}
          flameSpeed={0.65}
          backgroundColor="#120F17"
        />
      </div>

      <div className="hero-overlay" />

      <div
        ref={spotlightRef}
        className="hero-spotlight"
      />

      {/* ==========================================
          TOP META
      ========================================== */}

      <div className="hero-top">
        <div className="hero-top-left">
          <span className="hero-top-status">
            DATA ANALYST
          </span>

          <span className="hero-top-dot">
            •
          </span>

          <span>
            INDIA
          </span>
        </div>

        <div className="hero-top-year">
          2026
        </div>
      </div>

      {/* ==========================================
          MAIN HERO
      ========================================== */}

      <div className="hero-main">

        {/* ========================================
            LEFT
        ======================================== */}

        <div className="hero-left">

          <div className="hero-series">
            <span className="hero-series-dot" />

            <span>
              DATA ANALYTICS SERIES
            </span>

            <span className="hero-series-divider">
              |
            </span>

            <span>
              2023 - 2027
            </span>
          </div>

          <div className="hero-rank">
            <p>
              DATA ANALYST &amp; PROBLEM SOLVER
            </p>
          </div>

          <h1 className="hero-title">
            <span className="hero-title-white">
              NAICHAL
            </span>

            <span className="hero-title-orange">
              DATA ANALYST
            </span>
          </h1>

          <div className="hero-stack">
            <span>
              Python
            </span>

            <i>
              •
            </i>

            <span>
              SQL
            </span>

            <i>
              •
            </i>

            <span>
              Power BI
            </span>

            <i>
              •
            </i>

            <span>
              Data Analytics
            </span>
          </div>

          <p className="hero-description">
            Transforming raw data into meaningful
            insights, building analytical solutions,
            and exploring intelligent systems that
            solve real-world problems.
          </p>

          <div className="hero-actions">

            <a
              href="#selected-works"
              className="hero-button hero-button-primary"
            >
              <span className="hero-button-icon">
                ▶
              </span>

              VIEW PROJECTS
            </a>

            <a
              href="#contact"
              className="hero-button hero-button-secondary"
            >
              <span className="hero-button-icon">
                ◉
              </span>

              CONTACT ME
            </a>

          </div>

          <div className="hero-left-footer">
            BUILDING WITH DATA · DRIVEN BY CURIOSITY
          </div>

        </div>

        {/* ========================================
            CENTER
        ======================================== */}

        <div className="hero-center">

          <div
            ref={cardRef}
            className="hero-card"
          >

            <div className="hero-card-glow" />

            <div className="hero-card-top">
              <span>
                PROFILE
              </span>

              <span>
                01
              </span>
            </div>

            <img
              src="/naichal.png"
              alt="Naichal Gajera"
              className="hero-image"
            />

            <div className="hero-card-bottom">
              <span>
                DATA · AI
              </span>

              <span>
                NAICHAL
              </span>
            </div>

            <div className="hero-card-glare" />

          </div>

          <div className="hero-card-hint">
            <span>
              MOVE TO INTERACT
            </span>

            <span>
              ↗
            </span>
          </div>

        </div>

        {/* ========================================
            RIGHT
        ======================================== */}

        <div className="hero-right">

          {/* ======================================
              AI ASSISTANT
          ====================================== */}

          <div className="hero-ai-assistant-wrapper">

            <button
              type="button"
              className="hero-ai-assistant"
              onClick={openAIAssistant}
              aria-label="Open AI Assistant"
            >
              <span className="hero-ai-assistant-icon">
                ✦
              </span>

              <span>
                AI ASSISTANT
              </span>

              <span className="hero-ai-assistant-arrow">
                ↗
              </span>
            </button>

          </div>

          <div className="hero-right-badges">

            <span>
              DATA ANALYTICS
            </span>

            <span>
              AI EXPLORER
            </span>

          </div>

          <div className="hero-info-card">

            <div className="hero-info-title">
              CORE STACK &amp; FOCUS
            </div>

            <div className="hero-info-line" />

            <div className="hero-skills">

              {skills.map(
                (skill, index) => {

                  if (
                    skill ===
                    "AI EXPLORER"
                  ) {
                    return (
                      <button
                        type="button"
                        className="hero-skill hero-skill-ai"
                        key={skill}
                        onClick={
                          openAIAssistant
                        }
                        aria-label="Open AI Explorer"
                      >
                        <span>
                          0{index + 1}
                        </span>

                        <strong>
                          {skill}
                        </strong>

                        <span
                          className="ai-arrow"
                          aria-hidden="true"
                        >
                          ↗
                        </span>
                      </button>
                    );
                  }

                  return (
                    <div
                      className="hero-skill"
                      key={skill}
                    >
                      <span>
                        0{index + 1}
                      </span>

                      <strong>
                        {skill}
                      </strong>
                    </div>
                  );
                }
              )}

            </div>

            <div className="hero-info-description">
              Building analytical solutions,
              exploring AI systems, and turning
              complex information into useful
              decisions.
            </div>

          </div>

        </div>

      </div>

      {/* ==========================================
          BOTTOM
      ========================================== */}

      <div className="hero-bottom">

        <div className="hero-bottom-left">
          <span>
            ENGINEERED FOR IMPACT
          </span>
        </div>

        <div className="hero-scroll">

          <span>
            SCROLL TO EXPLORE
          </span>

          <div className="hero-scroll-line">
            <span />
          </div>

        </div>

        <div className="hero-bottom-right">
          NAICHAL / 2026
        </div>

      </div>

    </section>
  );
}

export default Hero;