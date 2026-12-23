import { useCallback, useEffect, useRef, useState } from "react";
import DepthCarousel from "../DepthCarousel/DepthCarousel";
import "./SelectedWorks.css";

/* =========================================================
   PROJECT DATA
========================================================= */

const projects = [
  {
    id: "01",
    name: "PHISHGUARD: Phishing Website Detection",

    description:
      "A machine learning web app that classifies a submitted URL as phishing or legitimate using character-level TF-IDF features and a logistic regression classifier, served through a FastAPI endpoint that returns a prediction with a confidence score. A typosquat guard catches lookalike domains by comparing the registrable domain against the Tranco top 10,000 list.",

    stack: [
      "Python",
      "scikit-learn",
      "TF-IDF",
      "FastAPI",
      "React",
      "Render",
    ],

    image: "/projects/phishguard.png",

    accent: "#16c784",

    liveDemo:
      "https://phishing-website-detection-gules.vercel.app",

    github:
      "https://github.com/naichal18/phishing-website-detection",
  },

  {
    id: "02",
    name: "Society Management System",

    description:
      "A web-based society management system designed to simplify residential society operations, including member management, complaints, communication, and administrative activities through a centralized platform.",

    stack: [
      "HTML",
      "CSS",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Vercel",
      "Git",
      "GitHub",
    ],

    image: "/projects/society-management.png",

    accent: "#6c63ff",

    liveDemo:
      "https://society-management-system-v2.vercel.app/",

    github:
      "https://github.com/naichal18/society-management-system-v2",
  },

  {
    id: "03",
    name: "Netflix Content & User Behaviour Analytics Dashboard",

    description:
      "An interactive Power BI dashboard built on a cleaned Netflix titles dataset (6,131 movies and 2,676 TV shows across 87 countries). It covers content-type and rating distribution, top countries, release-year trends, top genres and user-behaviour metrics. The .pbix file is downloadable, and the GitHub repo holds the screenshots and full write-up.",

    stack: [
      "Python",
      "Pandas",
      "NumPy",
      "SQL",
      "Power BI",
      "Jupyter Notebook",
    ],

    image: "/projects/netflix-dashboard.png",

    accent: "#e50914",

    liveDemo:
      "/Netflix Dashboard.pbix",

    liveLabel: "DOWNLOAD .PBIX",

    github:
      "https://github.com/naichal18/netflix-dashboard-analysis",
  },

  {
    id: "04",
    name: "Event Management System",

    description:
      "A full-stack web application for managing and organizing events, allowing users to explore event information while providing a centralized platform for event-related activities.",

    stack: [
      "React.js",
      "Vite",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Vercel",
      "Git",
      "GitHub",
    ],

    image: "/projects/event-management.png",

    accent: "#00b8d9",

    liveDemo:
      "https://event-management-system-bzhp.vercel.app/login",

    github:
      "https://github.com/naichal18/event-management-system",
  },

  {
    id: "05",
    name: "Nexora IT Solution",

    description:
      "A professional IT training and services platform designed to help users discover industry-relevant courses, explore learning resources, and connect with Nexora IT Solution for career-focused opportunities and services.",

    stack: [
      "HTML",
      "CSS",
      "JavaScript",
      "Tailwind CSS",
      "Django",
    ],

    image: "/projects/nexora-it-solution.png",

    accent: "#2563eb",

    liveDemo:
      "https://nexora-it-solution.onrender.com/Home/",

    github:
      "https://github.com/naichal18/Nexora-it-solution",
  },
];


/* =========================================================
   CAROUSEL ITEMS
========================================================= */

const carouselItems = projects.map((project) => ({
  image: project.image,
  alt: project.name,
}));


/* =========================================================
   GITHUB ICON
========================================================= */

function GithubIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.85 10.91.57.1.78-.25.78-.55v-2.13c-3.19.69-3.86-1.54-3.86-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.67 1.24 3.32.95.1-.74.4-1.24.73-1.53-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.47.11-3.06 0 0 .96-.31 3.15 1.18a10.9 10.9 0 0 1 5.74 0c2.19-1.49 3.15-1.18 3.15-1.18.62 1.59.23 2.77.11 3.06.73.81 1.18 1.84 1.18 3.1 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.07.78 2.16v3.2c0 .3.21.66.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}


/* =========================================================
   SELECTED WORKS
========================================================= */

function SelectedWorks() {
  const [hoveredProject, setHoveredProject] =
    useState(null);

  const [isTouch, setIsTouch] = useState(false);

  const workspaceRef = useRef(null);


  /* =======================================================
     TOUCH / SMALL SCREEN DETECTION
     Hover does not exist on phones, so the details panel
     needs a tapped selection instead.
  ======================================================= */

  useEffect(() => {
    if (typeof window === "undefined") return;

    const query = window.matchMedia(
      "(hover: none), (max-width: 850px)"
    );

    const apply = () => {
      const touch = query.matches;

      setIsTouch(touch);

      setHoveredProject(
        (current) => (touch ? current ?? 0 : current)
      );
    };

    apply();

    query.addEventListener?.("change", apply);

    return () => {
      query.removeEventListener?.("change", apply);
    };
  }, []);


  /* =======================================================
     WORK OUT WHICH CARD WAS POINTED AT
  ======================================================= */

  const projectIndexFromEvent = useCallback((event) => {
    const target = event.target;

    if (!target || !target.closest) return -1;

    const card = target.closest(
      ".depth-carousel__card"
    );

    if (!card) return -1;

    const carousel = card.closest(
      ".depth-carousel"
    );

    if (!carousel) return -1;

    const cards = Array.from(
      carousel.querySelectorAll(
        ".depth-carousel__card"
      )
    );

    const index = cards.indexOf(card);

    return index >= 0 && index < projects.length
      ? index
      : -1;
  }, []);


  /* =======================================================
     HOVER (mouse only)
  ======================================================= */

  const handlePointerMove = (event) => {
    if (event.pointerType === "touch") return;

    const index = projectIndexFromEvent(event);

    if (index >= 0) setHoveredProject(index);
  };


  /* =======================================================
     TAP / CLICK
  ======================================================= */

  const handleClick = (event) => {
    const index = projectIndexFromEvent(event);

    if (index >= 0) setHoveredProject(index);
  };


  /* =======================================================
     POINTER LEAVE (mouse only)
  ======================================================= */

  const handlePointerLeave = (event) => {
    if (isTouch) return;

    if (event && event.pointerType === "touch") return;

    setHoveredProject(null);
  };


  return (
    <section
      className="selected-works"
      id="selected-works"
    >

      {/* =================================================
          HEADER
      ================================================= */}

      <div className="selected-works__header">

        <div className="selected-works__eyebrow">
          04 · SELECTED WORKS
        </div>

        <h2 className="selected-works__title">
          SELECTED{" "}
          <span>WORKS</span>
        </h2>

        <p className="selected-works__intro">
          A selection of projects where data,
          technology and digital experiences come
          together.
        </p>

      </div>


      {/* =================================================
          WORKSPACE
      ================================================= */}

      <div
        className="selected-works__workspace"
        ref={workspaceRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onClick={handleClick}
      >

        {/* =================================================
            LEFT CAROUSEL
        ================================================= */}

        <div className="selected-works__carousel-area">

          <div className="selected-works__carousel">

            <DepthCarousel
              items={carouselItems}

              depth={220}
              spread={105}

              tilt={22}
              tiltDirection="right"

              perspective={1400}

              visibleCards={3}

              falloff={0.18}
              blur={5}

              autoplay={false}
              loop={false}

              cardWidth={300}
              cardHeight={380}

              radius={18}

              tint="#05060a"

              duration={700}
              ease="power3.out"

              autoplayDelay={3200}

              showControls
              showIndicators

              onChange={(index) => {
                if (isTouch && index >= 0) {
                  setHoveredProject(index);
                }
              }}
            />

          </div>

        </div>


        {/* =================================================
            RIGHT PROJECT DETAILS
        ================================================= */}

        <div
          className={`selected-works__details ${
            hoveredProject !== null
              ? "is-visible"
              : ""
          }`}
        >

          {hoveredProject !== null ? (

            <div
              className="project-detail"
              style={{
                "--project-accent":
                  projects[
                    hoveredProject
                  ].accent,
              }}
            >

              {/* =================================================
                  PROJECT NUMBER
              ================================================= */}

              <div className="project-detail__number">

                {
                  projects[
                    hoveredProject
                  ].id
                }

              </div>


              {/* =================================================
                  CONTENT
              ================================================= */}

              <div className="project-detail__content">

                <div className="project-detail__label">
                  SELECTED PROJECT
                </div>


                <h3 className="project-detail__title">

                  {
                    projects[
                      hoveredProject
                    ].name
                  }

                </h3>


                <p className="project-detail__description">

                  {
                    projects[
                      hoveredProject
                    ].description
                  }

                </p>


                {/* =================================================
                    TECH STACK
                ================================================= */}

                <div className="project-detail__stack">

                  <div className="project-detail__stack-label">
                    TECH STACK
                  </div>

                  <div className="project-detail__tags">

                    {
                      projects[
                        hoveredProject
                      ].stack.map(
                        (technology) => (

                          <span
                            key={technology}
                            className="project-detail__tag"
                          >
                            {technology}
                          </span>

                        )
                      )
                    }

                  </div>

                </div>


                {/* =================================================
                    BUTTONS
                ================================================= */}

                <div className="project-detail__actions">

                  {/* ===============================
                      PRIMARY LINK
                  =============================== */}

                  <a
                    href={
                      projects[
                        hoveredProject
                      ].liveDemo
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-detail__button project-detail__button--primary"
                  >

                    <span>
                      {
                        projects[
                          hoveredProject
                        ].liveLabel || "LIVE DEMO"
                      }
                    </span>

                    <span className="project-detail__button-arrow">
                      ↗
                    </span>

                  </a>


                  {/* ===============================
                      GITHUB
                  =============================== */}

                  {
                    projects[
                      hoveredProject
                    ].github
                      ? (

                        <a
                          href={
                            projects[
                              hoveredProject
                            ].github
                          }
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-detail__button project-detail__button--github"
                        >

                          <GithubIcon />

                          <span>
                            GITHUB
                          </span>

                          <span className="project-detail__button-arrow">
                            ↗
                          </span>

                        </a>

                      )
                      : (

                        <button
                          type="button"
                          className="project-detail__button project-detail__button--github project-detail__button--disabled"
                          disabled
                          title="GitHub repository not available"
                        >

                          <GithubIcon />

                          <span>
                            GITHUB
                          </span>

                        </button>

                      )
                  }

                </div>

              </div>


              {/* =================================================
                  FOOTER
              ================================================= */}

              <div className="project-detail__footer">

                <span className="project-detail__dot" />

                <span>
                  PROJECT{" "}
                  {
                    projects[
                      hoveredProject
                    ].id
                  }
                </span>

              </div>

            </div>

          ) : (

            <div className="selected-works__empty">

              <span className="selected-works__empty-line" />

              <span>
                Hover a project to explore
              </span>

            </div>

          )}

        </div>

      </div>


      {/* =================================================
          HINT
      ================================================= */}

      <div className="selected-works__hint">

        <span className="selected-works__hint-line" />

        <span>
          {isTouch
            ? "Tap a project card, or use the arrows, to explore"
            : "Move across the project cards"}
        </span>

      </div>

    </section>
  );
}


export default SelectedWorks;
