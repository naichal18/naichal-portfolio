import React, { useEffect, useRef } from "react";
import Globe from "react-globe.gl";
import { feature } from "topojson-client";
import world from "world-atlas/countries-110m.json";
import "./AboutMe.css";

/* =========================================================
   TECHNOLOGY LOGOS
========================================================= */

import ArduinoLogo from "../../assets/tech/Arduino.png";
import CLogo from "../../assets/tech/c-.png";
import CSSLogo from "../../assets/tech/css-3.png";
import FirebaseLogo from "../../assets/tech/Firebase.png";
import GitLogo from "../../assets/tech/Git.png";
import GitHubLogo from "../../assets/tech/github.png";
import HTMLLogo from "../../assets/tech/html-5.png";
import JavaScriptLogo from "../../assets/tech/js.png";
import JupyterLogo from "../../assets/tech/Jupyter.png";
import MongoDBLogo from "../../assets/tech/MongoDB.png";
import NodeLogo from "../../assets/tech/node.js.png";
import PowerBILogo from "../../assets/tech/power_bi.png";
import PythonLogo from "../../assets/tech/python.png";
import ReactLogo from "../../assets/tech/React.png";
import SQLLogo from "../../assets/tech/SQL.png";
import TailwindLogo from "../../assets/tech/Tailwind CSS.png";
import TypeScriptLogo from "../../assets/tech/TypeScript.png";
import VercelLogo from "../../assets/tech/Vercel.png";
import ViteLogo from "../../assets/tech/Vite.js.png";
import VSCodeLogo from "../../assets/tech/vs code.png";


/* =========================================================
   TECHNOLOGIES
========================================================= */

const technologies = [
  {
    name: "Arduino",
    logo: ArduinoLogo,
  },
  {
    name: "C",
    logo: CLogo,
  },
  {
    name: "CSS3",
    logo: CSSLogo,
  },
  {
    name: "Firebase",
    logo: FirebaseLogo,
  },
  {
    name: "Git",
    logo: GitLogo,
  },
  {
    name: "GitHub",
    logo: GitHubLogo,
  },
  {
    name: "HTML5",
    logo: HTMLLogo,
  },
  {
    name: "JavaScript",
    logo: JavaScriptLogo,
  },
  {
    name: "Jupyter",
    logo: JupyterLogo,
  },
  {
    name: "MongoDB",
    logo: MongoDBLogo,
  },
  {
    name: "Node.js",
    logo: NodeLogo,
  },
  {
    name: "Power BI",
    logo: PowerBILogo,
  },
  {
    name: "Python",
    logo: PythonLogo,
  },
  {
    name: "React",
    logo: ReactLogo,
  },
  {
    name: "SQL",
    logo: SQLLogo,
  },
  {
    name: "Tailwind CSS",
    logo: TailwindLogo,
  },
  {
    name: "TypeScript",
    logo: TypeScriptLogo,
  },
  {
    name: "Vercel",
    logo: VercelLogo,
  },
  {
    name: "Vite",
    logo: ViteLogo,
  },
  {
    name: "VS Code",
    logo: VSCodeLogo,
  },
];


/* =========================================================
   TECHNOLOGY POSITIONS
========================================================= */

const techPositions = technologies.map((tech, index) => {
  const total = technologies.length;

  const y =
    1 -
    (index / (total - 1)) * 2;

  const radius =
    Math.sqrt(
      Math.max(
        0,
        1 - y * y
      )
    );

  const theta =
    Math.PI *
    (3 - Math.sqrt(5)) *
    index;

  return {
    ...tech,

    x:
      Math.cos(theta) *
      radius,

    y,

    z:
      Math.sin(theta) *
      radius,
  };
});


/* =========================================================
   GLOBE LOCATIONS
========================================================= */

const locations = [
  {
    name: "India",
    lat: 23.5937,
    lng: 78.9629,
  },

  {
    name: "USA",
    lat: 37.0902,
    lng: -95.7129,
  },

  {
    name: "UK",
    lat: 55.3781,
    lng: -3.436,
  },

  {
    name: "Singapore",
    lat: 1.3521,
    lng: 103.8198,
  },

  {
    name: "Australia",
    lat: -25.2744,
    lng: 133.7751,
  },
];


/* =========================================================
   CONNECTION ARCS
========================================================= */

const arcs = [
  {
    startLat: 23.5937,
    startLng: 78.9629,

    endLat: 37.0902,
    endLng: -95.7129,
  },

  {
    startLat: 23.5937,
    startLng: 78.9629,

    endLat: 55.3781,
    endLng: -3.436,
  },

  {
    startLat: 23.5937,
    startLng: 78.9629,

    endLat: 1.3521,
    endLng: 103.8198,
  },

  {
    startLat: 23.5937,
    startLng: 78.9629,

    endLat: -25.2744,
    endLng: 133.7751,
  },
];


/* =========================================================
   ABOUT ME COMPONENT
========================================================= */

const AboutMe = () => {

  const globeRef =
    useRef(null);

  const techRefs =
    useRef([]);

  const animationRef =
    useRef(null);


  /* =======================================================
     COUNTRY DATA
  ======================================================= */

  const countries =
    feature(
      world,
      world.objects.countries
    );


  /* =======================================================
     GLOBE + TECHNOLOGY ROTATION
  ======================================================= */

  useEffect(() => {

    if (!globeRef.current) {
      return;
    }


    const globe =
      globeRef.current;


    /* =====================================================
       GLOBE CONTROLS
    ===================================================== */

    const controls =
      globe.controls();


    controls.autoRotate =
      true;

    controls.autoRotateSpeed =
      0.38;

    controls.enableZoom =
      false;

    controls.enablePan =
      false;

    controls.enableRotate =
      true;


    /* =====================================================
       INITIAL CAMERA
    ===================================================== */

    globe.pointOfView(
      {
        lat: 20,
        lng: 78,
        altitude: 2.6,
      },
      0
    );


    /* =====================================================
       TECHNOLOGY SPHERE ROTATION
    ===================================================== */

    let rotation = 0;

    const rotationSpeed =
      0.0025;


    const animate = () => {

      rotation +=
        rotationSpeed;


      if (
        rotation >
        Math.PI * 2
      ) {

        rotation -=
          Math.PI * 2;

      }


      techRefs.current.forEach(
        (element, index) => {

          if (!element) {
            return;
          }


          const point =
            techPositions[index];


          const cos =
            Math.cos(rotation);

          const sin =
            Math.sin(rotation);


          const x =
            point.x * cos -
            point.z * sin;


          const z =
            point.x * sin +
            point.z * cos;


          const y =
            point.y;


          const radius =
            250;


          const depth =
            (z + 1) / 2;


          const scale =
            0.72 +
            depth * 0.32;


          const opacity =
            0.28 +
            depth * 0.72;


          element.style.transform = `
            translate3d(
              ${x * radius}px,
              ${-y * radius}px,
              ${z * radius}px
            )
            translate(-50%, -50%)
            scale(${scale})
          `;


          element.style.opacity =
            opacity;


          element.style.zIndex =
            Math.round(
              10 +
              depth * 30
            );

        }
      );


      animationRef.current =
        requestAnimationFrame(
          animate
        );

    };


    animationRef.current =
      requestAnimationFrame(
        animate
      );


    /* =====================================================
       CLEANUP
    ===================================================== */

    return () => {

      if (
        animationRef.current
      ) {

        cancelAnimationFrame(
          animationRef.current
        );

      }

    };

  }, []);


  /* =========================================================
     RETURN
  ========================================================= */

  return (

    <section
      className="about-me"
      id="about"
    >

      {/* ==================================================
          BACKGROUND GLOW
      ================================================== */}

      <div
        className="about-me__glow"
      />


      {/* ==================================================
          SECTION LABEL
      ================================================== */}

      <div
        className="about-me__header"
      >

        <span
          className="about-me__eyebrow"
        >
          WHO I AM
        </span>

      </div>


      {/* ==================================================
          MAIN CONTENT
      ================================================== */}

      <div
        className="about-me__main"
      >

        {/* =================================================
            LEFT SIDE
        ================================================= */}

        <div
          className="about-me__info"
        >

          {/* =================================================
              HEADING
          ================================================= */}

          <h2
            className="about-me__heading"
          >

            <span
              className="heading-white"
            >
              Turning data into
            </span>

            <span
              className="heading-orange"
            >
              meaningful decisions.
            </span>

          </h2>


          {/* =================================================
              MAIN DESCRIPTION
          ================================================= */}

          <p
            className="about-me__lead"
          >
            I'm a Computer Engineering
            student focused on Data
            Analytics, with a strong
            interest in transforming raw
            data into insights that can
            actually drive decisions.
          </p>


          {/* =================================================
              SECOND DESCRIPTION
          ================================================= */}

          <p
            className="about-me__text"
          >
            I enjoy working with Python,
            SQL and Power BI, building
            dashboards, discovering
            patterns and solving problems
            through data. Alongside
            analytics, I'm continuously
            expanding my understanding
            of modern technology and
            cybersecurity.
          </p>


          {/* =================================================
              DETAILS
          ================================================= */}

          <div
            className="about-me__details"
          >

            <div
              className="about-me__detail"
            >

              <span>
                EDUCATION
              </span>

              <strong>
                B.Tech · Computer Engineering
              </strong>

            </div>


            <div
              className="about-me__detail"
            >

              <span>
                FOCUS
              </span>

              <strong>
                Data Analytics & Visualization
              </strong>

            </div>


            <div
              className="about-me__detail"
            >

              <span>
                EXPERIENCE
              </span>

              <strong>
                Data Analytics Intern
              </strong>

            </div>

          </div>


          {/* =================================================
              RESUME
              Opens PDF in a NEW browser tab
              Does NOT download
          ================================================= */}

          <a
            href="/Naichal_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="about-me__resume"
            aria-label="View Naichal Gajera resume in a new tab"
          >

            <span>
              VIEW RESUME
            </span>

            <span>
              ↗
            </span>

          </a>


        </div>


        {/* =================================================
            RIGHT SIDE
        ================================================= */}

        <div
          className="about-me__visual"
        >


          {/* =================================================
              ORBIT 1
          ================================================= */}

          <div
            className="
              about-me__ring
              about-me__ring--outer
            "
          />


          {/* =================================================
              ORBIT 2
          ================================================= */}

          <div
            className="
              about-me__ring
              about-me__ring--inner
            "
          />


          {/* =================================================
              TECHNOLOGY SPHERE
          ================================================= */}

          <div
            className="
              about-me__technology-sphere
            "
          >

            {techPositions.map(
              (technology, index) => (

                <div
                  key={
                    technology.name
                  }

                  ref={(element) => {

                    techRefs.current[index] =
                      element;

                  }}

                  className="
                    about-me__technology
                  "
                >

                  <div
                    className="
                      about-me__technology-content
                    "
                  >

                    {/* =====================================
                        TECHNOLOGY LOGO
                    ====================================== */}

                    <div
                      className="
                        about-me__technology-icon
                      "
                    >

                      <img
                        src={
                          technology.logo
                        }

                        alt={
                          `${technology.name} logo`
                        }

                        className="
                          about-me__technology-logo
                        "

                        draggable="false"
                      />

                    </div>


                    {/* =====================================
                        TECHNOLOGY NAME
                    ====================================== */}

                    <span>
                      {technology.name}
                    </span>

                  </div>

                </div>

              )
            )}

          </div>


          {/* =================================================
              GLOBE
          ================================================= */}

          <div
            className="about-me__globe"
          >

            <Globe

              ref={globeRef}

              width={400}
              height={400}

              backgroundColor="rgba(0,0,0,0)"

              showGlobe={true}

              globeImageUrl=
                "https://cdn.jsdelivr.net/npm/three-globe/example/img/earth-dark.jpg"


              /* ---------------------------------------------
                 COUNTRY DOTS
              --------------------------------------------- */

              hexPolygonsData={
                countries.features
              }

              hexPolygonGeoJsonGeometry={
                (d) => d.geometry
              }

              hexPolygonResolution={
                3
              }

              hexPolygonMargin={
                0.30
              }

              hexPolygonUseDots={
                true
              }

              hexPolygonDotResolution={
                8
              }

              hexPolygonAltitude={
                0.018
              }

              hexPolygonColor={() =>
                "#E2E2E5"
              }


              /* ---------------------------------------------
                 ORANGE LOCATION DOTS
              --------------------------------------------- */

              labelsData={
                locations
              }

              labelLat="lat"

              labelLng="lng"

              labelText={() => ""}

              labelSize={
                0.5
              }

              labelColor={() =>
                "#FF6F37"
              }

              labelDotRadius={
                0.22
              }

              labelAltitude={
                0.035
              }


              /* ---------------------------------------------
                 ARCS
              --------------------------------------------- */

              arcsData={
                arcs
              }

              arcStartLat="startLat"

              arcStartLng="startLng"

              arcEndLat="endLat"

              arcEndLng="endLng"

              arcColor={() => [
                "#FF6F37",
                "#FF9A75",
              ]}

              arcAltitude={
                0.28
              }

              arcStroke={
                0.55
              }

              arcDashLength={
                0.42
              }

              arcDashGap={
                1.15
              }

              arcDashAnimateTime={
                2200
              }


              /* ---------------------------------------------
                 PULSING RINGS
              --------------------------------------------- */

              ringsData={
                locations
              }

              ringLat="lat"

              ringLng="lng"

              ringColor={() =>
                "#FF6F37"
              }

              ringMaxRadius={
                1.8
              }

              ringPropagationSpeed={
                1.1
              }

              ringRepeatPeriod={
                1900
              }


              /* ---------------------------------------------
                 ATMOSPHERE
              --------------------------------------------- */

              showAtmosphere={
                true
              }

              atmosphereColor=
                "#FF6F37"

              atmosphereAltitude={
                0.07
              }


              /* ---------------------------------------------
                 INTERACTION
              --------------------------------------------- */

              showPointerCursor={
                false
              }

              animateIn={
                false
              }

            />

          </div>

        </div>

      </div>

    </section>

  );

};


export default AboutMe;