import { useState } from "react";
import DepthCarousel from "../DepthCarousel/DepthCarousel";
import "./SelectedWorks.css";

/* =========================================================
   PROJECT DATA
========================================================= */

const projects = [
  {
    id: "01",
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
    id: "02",
    name: "Netflix Content & User Behaviour Analytics Dashboard",

    description:
      "An interactive Power BI dashboard designed to analyze Netflix content trends, user preferences, ratings, genres, release patterns, and key performance indicators to uncover meaningful insights from entertainment data.",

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
      "https://app.powerbi.com/",

    github: null,
  },

  {
    id: "03",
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
    id: "04",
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


  /* =======================================================
     DETECT WHICH CAROUSEL CARD IS HOVERED
  ======================================================= */

  const handlePointerMove = (event) => {
    const card = event.target.closest(
      ".depth-carousel__card"
    );

    if (!card) return;

    const carousel = card.closest(
      ".depth-carousel"
    );

    if (!carousel) return;

    const cards = Array.from(
      carousel.querySelectorAll(
        ".depth-carousel__card"
      )
    );

    const index = cards.indexOf(card);

    if (
      index >= 0 &&
      index < projects.length
    ) {
      setHoveredProject(index);
    }
  };


  /* =======================================================
     POINTER LEAVE
  ======================================================= */

  const handlePointerLeave = () => {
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
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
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
                      LIVE DEMO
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
                      LIVE DEMO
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
          Move across the project cards
        </span>

      </div>

    </section>
  );
}


export default SelectedWorks;