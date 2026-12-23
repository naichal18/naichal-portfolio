import { useState } from "react";
import "./Experience.css";

import adsLogo from "../../assets/ads-foundation-logo.png";
import sapLogo from "../../assets/sap_logo.jpg";
const experiences = [   
  {
    index: "01",
    role: "DATA ANALYTICS INTERN",
    organization: "Aspire Disruptive Skill Foundation",
    type: "SKILL BASED TRAINING · SBT",
    duration: "2 WEEKS",
    hours: "90 HOURS",
    logo: adsLogo,

    description:
      "Worked on data analytics using Python and SQL, with hands-on exposure to data preparation, visualization, Power BI dashboards, reporting, and business-oriented insights.",

    responsibilities: [
      "Performed data cleaning and preparation for analysis.",
      "Used Python for data analysis and profiling.",
      "Worked with SQL queries to retrieve and analyze data.",
      "Built interactive Power BI dashboards and visualizations.",
      "Translated analytical findings into clear reports and insights.",
    ],

    technologies: ["Python", "SQL", "Power BI"],

    mentors: ["Vijo Joy", "Meet Rathod"],

    project: {
      title: "Website Traffic & User Behaviour Analytics",
      subtitle: "Netflix Dashboard Case Study",

      technologies: ["Python", "Power BI"],

      details: [
        "Analyzed user behaviour and content trends.",
        "Explored user preferences, ratings, and genres.",
        "Analyzed release patterns and key performance indicators.",
        "Built an interactive Netflix-style Power BI dashboard.",
        "Used Python for data cleaning and preparation.",
      ],

      team: [
        "Aman Verma",
        "Hitesh Sharma",
      ],
    },
  },

  {
    index: "02",
    role: "SMART ATS RESUME BUILDER",
    organization: "TEAM PROJECT",
    type: "AI · RESUME BUILDER",
    duration: "2026",
    hours: "",
    logo: sapLogo,

    description:
      "A modern, AI-powered Resume Builder designed to create ATS-optimized professional resumes using React and Next.js.",

    responsibilities: [
      "Designed a modern resume-building experience.",
      "Focused on creating professional ATS-optimized resumes.",
      "Built the application using React and Next.js.",
    ],

    technologies: ["React", "Next.js"],

    mentors: [],

    project: {
      title: "Smart ATS Resume Builder",
      subtitle: "AI-Powered Resume Builder",

      technologies: ["React", "Next.js"],

      details: [
        "Creates professional ATS-optimized resumes.",
        "Uses React and Next.js for the application.",
        "Designed to improve the resume-building experience.",
      ],

      team: [
        "Aman Verma",
        "Vaidik Patel",
        "Smit Thummar",
        "Satyam Dubey",
      ],
    },
  },
];

export default function Experience() {
  const [openIndex, setOpenIndex] = useState(null);

  const handleToggle = (index) => {
    setOpenIndex((current) =>
      current === index ? null : index
    );
  };

  return (
    <section className="experience" id="experience">
      <div className="experience__container">

        {/* =================================================
            HEADER
        ================================================= */}

        <header className="experience__header">

          <span className="experience__eyebrow">
            05 · EXPERIENCE
          </span>

          <h2 className="experience__title">
            Building experience
            <span> through data.</span>
          </h2>

          <p className="experience__intro">
            A concise record of the work, tools and analytical
            skills I have developed through practical experience.
          </p>

        </header>


        {/* =================================================
            EXPERIENCE LIST
        ================================================= */}

        <div className="experience__list">

          {experiences.map((experience, index) => {

            const isOpen = openIndex === index;

            return (
              <div
                className={`experience__entry ${
                  isOpen ? "is-open" : ""
                }`}
                key={experience.index}
              >

                {/* =================================================
                    EXPERIENCE ROW
                ================================================= */}

                <button
                  type="button"
                  className="experience__row"
                  onClick={() => handleToggle(index)}
                  aria-expanded={isOpen}
                  aria-controls={`experience-details-${index}`}
                >

                  {/* NUMBER */}

                  <span className="experience__number">
                    {experience.index}
                  </span>


                  {/* COMPANY / PROJECT LOGO + ROLE */}

                  <div className="experience__company">

                    <img
                      src={experience.logo}
                      alt={experience.organization}
                      className="experience__company-logo"
                    />

                    <span className="experience__role">

                      <strong>
                        {experience.role}
                      </strong>

                      <small>
                        {experience.organization}
                      </small>

                    </span>

                  </div>


                  {/* META */}

                  <span className="experience__meta">

                    <small>
                      {experience.type}
                    </small>

                    <strong>
                      {experience.duration}
                    </strong>

                  </span>


                  {/* TOGGLE */}

                  <span
                    className="experience__toggle"
                    aria-hidden="true"
                  >

                    <span>
                      {isOpen ? "−" : "+"}
                    </span>

                  </span>

                </button>


                {/* =================================================
                    EXPANDABLE DETAILS
                ================================================= */}

                <div
                  id={`experience-details-${index}`}
                  className="experience__details-wrap"
                  aria-hidden={!isOpen}
                >

                  <div className="experience__details">


                    {/* =================================================
                        LEFT SIDE
                    ================================================= */}

                    <div className="experience__details-main">


                      {/* OVERVIEW */}

                      <span className="experience__label">
                        OVERVIEW
                      </span>

                      <p>
                        {experience.description}
                      </p>


                      {/* RESPONSIBILITIES */}

                      <span className="experience__label">
                        RESPONSIBILITIES
                      </span>

                      <ul>

                        {experience.responsibilities.map(
                          (item) => (
                            <li key={item}>
                              {item}
                            </li>
                          )
                        )}

                      </ul>


                      {/* =================================================
                          MAJOR PROJECT
                      ================================================= */}

                      <div className="experience__project">

                        <span className="experience__label">
                          MAJOR PROJECT
                        </span>

                        <h3>
                          {experience.project.title}
                        </h3>

                        <span className="experience__project-subtitle">
                          {experience.project.subtitle}
                        </span>


                        <ul>

                          {experience.project.details.map(
                            (item) => (
                              <li key={item}>
                                {item}
                              </li>
                            )
                          )}

                        </ul>

                      </div>

                    </div>


                    {/* =================================================
                        RIGHT SIDE
                    ================================================= */}

                    <aside className="experience__details-side">


                      {/* TECHNOLOGIES */}

                      <div>

                        <span className="experience__label">
                          TECHNOLOGIES
                        </span>

                        <div className="experience__chips">

                          {experience.technologies.map(
                            (technology) => (
                              <span key={technology}>
                                {technology}
                              </span>
                            )
                          )}

                        </div>

                      </div>


                      {/* PROJECT STACK */}

                      <div>

                        <span className="experience__label">
                          PROJECT STACK
                        </span>

                        <div className="experience__chips">

                          {experience.project.technologies.map(
                            (technology) => (
                              <span key={technology}>
                                {technology}
                              </span>
                            )
                          )}

                        </div>

                      </div>


                      {/* TEAM MEMBERS */}

                      <div>

                        <span className="experience__label">
                          TEAM MEMBERS
                        </span>

                        <div className="experience__team">

                          {experience.project.team.map(
                            (member) => (
                              <p key={member}>
                                {member}
                              </p>
                            )
                          )}

                        </div>

                      </div>


                      {/* MENTORS */}

                      {experience.mentors.length > 0 && (
                        <div>

                          <span className="experience__label">
                            MENTORS
                          </span>

                          <p className="experience__mentors">
                            {experience.mentors.join(" · ")}
                          </p>

                        </div>
                      )}


                      {/* DURATION */}

                      <div>

                        <span className="experience__label">
                          DURATION
                        </span>

                        <p className="experience__duration">

                          {experience.duration}

                          {experience.hours && (
                            <>
                              <span> · </span>
                              {experience.hours}
                            </>
                          )}

                        </p>

                      </div>

                    </aside>

                  </div>

                </div>

              </div>
            );
          })}

        </div>


        {/* =================================================
            FOOTER
        ================================================= */}

        <div className="experience__footer">

          <span>
            DATA ANALYTICS · AI
          </span>

          <span>
            PYTHON · SQL · POWER BI · REACT · NEXT.JS
          </span>

        </div>

      </div>
    </section>
  );
}