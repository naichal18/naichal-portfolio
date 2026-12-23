import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Certifications.css";

gsap.registerPlugin(ScrollTrigger);

const certifications = [
  {
    id: "01",
    issuer: "GOOGLE DEVELOPER STUDENT CLUB",
    title: "Generative AI Course",
    description:
      "Successfully completed a Generative AI course conducted by Google Developer Student Clubs at Shree Swaminarayan Institute of Technology.",
    tags: ["GenAI", "Vertex AI", "Gemini", "Streamlit"],
    year: "2025",
    type: "COURSE",
  },
  {
    id: "02",
    issuer: "EDUNET FOUNDATION × SAP",
    title: "Emerging Technologies",
    description:
      "Advanced course covering Artificial Intelligence, Machine Learning, Deep Learning, Edge Computing, SAP Analytics Cloud and SAP ABAP.",
    tags: ["AI / ML", "Deep Learning", "SAP", "BTP"],
    year: "2025 – 2026",
    type: "COURSE",
  },
  {
    id: "03",
    issuer: "DELOITTE × FORAGE",
    title: "Cyber Job Simulation",
    description:
      "Completed a virtual experience program focused on cybersecurity tasks and practical problem-solving.",
    tags: ["Cybersecurity", "Forage", "Simulation"],
    year: "2025",
    type: "JOB SIMULATION",
  },
  {
    id: "04",
    issuer: "C-DAC × GIST PACE",
    title: "C Programming",
    description:
      "Completed a 72-hour C programming training program at Megabyte Computer Education, Bapunagar.",
    tags: ["C", "72 Hours", "Grade A+"],
    year: "2023",
    type: "CERTIFICATION",
  },
  {
    id: "05",
    issuer: "C-DAC × GIST PACE",
    title: "Python Programming",
    description:
      "Completed a 60-hour Python programming course by C-DAC PACE at Megabyte Computer Education, Bapunagar, with Grade A+.",
    tags: ["Python", "60 Hours", "Grade A+"],
    year: "2025 – 2026",
    type: "CERTIFICATION",
  },
  {
    id: "06",
    issuer: "C-DAC × GIST PACE",
    title: "C++ Programming",
    description:
      "Completed a 72-hour C++ programming training program at Megabyte Computer Education, Bapunagar.",
    tags: ["C++", "72 Hours", "Grade A"],
    year: "2023",
    type: "CERTIFICATION",
  },
  {
    id: "07",
    issuer: "SHREE SWAMINARAYAN INSTITUTE OF TECHNOLOGY",
    title: "Robo Race",
    description:
      "Participated in Robo Race under co-curricular activities and sports at Shree Swaminarayan Institute of Technology.",
    tags: ["Robo Race", "Co-Curricular", "SSIT"],
    year: "2024",
    type: "ACHIEVEMENT",
  },
  {
    id: "08",
    issuer: "ADS FOUNDATION",
    title: "Data Analytics Internship",
    description:
      "Completed a Skill Based Training internship in Data Analytics using Python and SQL with an assigned project.",
    tags: ["Python", "SQL", "Power BI", "90 Hours"],
    year: "06 Jul – 17 Jul 2026",
    type: "INTERNSHIP",
  },
];

function CertificationCard({ certificate, index, cardRef }) {
  return (
    <article
      ref={cardRef}
      className={`certifications__card certifications__card--${
        index + 1
      }`}
    >
      <div className="certifications__card-glow" />

      <div className="certifications__card-top">
        <span className="certifications__number">
          {certificate.id}
        </span>

        <span className="certifications__type">
          {certificate.type}
        </span>
      </div>

      <div className="certifications__card-content">
        <span className="certifications__issuer">
          {certificate.issuer}
        </span>

        <h3>{certificate.title}</h3>

        <p>{certificate.description}</p>
      </div>

      <div className="certifications__card-bottom">
        <div className="certifications__tags">
          {certificate.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>

        <div className="certifications__verified">
          <span>{certificate.year}</span>

          <span className="certifications__status">
            VERIFIED
          </span>
        </div>
      </div>

      <span className="certifications__dot" />
    </article>
  );
}

export default function Certifications() {
  const sectionRef = useRef(null);
  const folderBackRef = useRef(null);
  const folderFrontRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = cardsRef.current.filter(Boolean);

      if (
        !folderBackRef.current ||
        !folderFrontRef.current ||
        cards.length !== 8
      ) {
        return;
      }

      /* ================================================
         INITIAL STATE
      ================================================ */

      gsap.set(folderBackRef.current, {
        xPercent: -50,
        yPercent: -50,
        zIndex: 5,
      });

      gsap.set(folderFrontRef.current, {
        xPercent: -50,
        yPercent: -50,
        rotationX: 0,
        transformOrigin: "bottom center",

        /*
         * Cover starts ABOVE folder body,
         * but BELOW cards.
         */
        zIndex: 60,
      });

      gsap.set(cards, {
        xPercent: -50,
        yPercent: -50,

        x: 0,
        y: 0,

        scale: 0.82,

        opacity: 0,

        rotation: 0,

        /*
         * IMPORTANT:
         * ALL cards stay above folder cover.
         */
        zIndex: 70,

        transformStyle: "preserve-3d",
      });

      /* ================================================
         GRID
      ================================================ */

      const getGridPosition = (index) => {
        if (index < 3) {
          return {
            row: 0,
            col: index,
          };
        }

        if (index === 3) {
          return {
            row: 1,
            col: 0,
          };
        }

        if (index === 4) {
          return {
            row: 1,
            col: 2,
          };
        }

        return {
          row: 2,
          col: index - 5,
        };
      };

      /* ================================================
         RESPONSIVE
      ================================================ */

      const mm = gsap.matchMedia();

      mm.add(
        "(min-width: 769px)",
        () => {
          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,

              start: "top 55%",

              end: "bottom 45%",

              toggleActions:
                "play reverse play reverse",

              invalidateOnRefresh: true,
            },
          });

          /* ============================================
             1. COVER OPENS
          ============================================ */

          timeline.to(
            folderFrontRef.current,
            {
              rotationX: -130,

              duration: 1.15,

              ease: "power3.inOut",

              /*
               * COVER remains below cards.
               */
              zIndex: 60,
            }
          );

          /* ============================================
             2. CARDS RISE FROM FOLDER
          ============================================ */

          timeline.to(
            cards,
            {
              y: -120,

              opacity: 1,

              scale: 0.88,

              /*
               * Cards ABOVE cover.
               */
              zIndex: 70,

              duration: 0.65,

              stagger: 0.045,

              ease: "back.out(1.25)",
            },
            "-=0.5"
          );

          /* ============================================
             3. CARDS SPREAD
          ============================================ */

          timeline.to(
            cards,
            {
              x: (index) => {
                const cardWidth =
                  cards[0]?.offsetWidth || 370;

                const gap = 32;

                const { col } =
                  getGridPosition(index);

                return (
                  (col - 1) *
                  (cardWidth + gap)
                );
              },

              y: (index) => {
                const cardHeight =
                  cards[0]?.offsetHeight || 235;

                const gap = 38;

                const { row } =
                  getGridPosition(index);

                return (
                  (row - 1) *
                  (cardHeight + gap)
                );
              },

              rotation: (index) => {
                const rotations = [
                  -5,
                  1,
                  5,
                  -3,
                  3,
                  5,
                  -1,
                  -5,
                ];

                return rotations[index];
              },

              scale: 1,

              opacity: 1,

              /*
               * CRITICAL:
               * Cards always remain above cover.
               */
              zIndex: 70,

              duration: 1.35,

              stagger: {
                amount: 0.45,

                from: "center",
              },

              ease: "expo.out",
            },
            "-=0.15"
          );

          /* ============================================
             4. SUBTLE FLOATING
          ============================================ */

          timeline.call(() => {
            gsap.to(cards, {
              y: "+=7",

              rotation: "+=0.5",

              duration: 3.5,

              yoyo: true,

              repeat: -1,

              ease: "sine.inOut",

              stagger: {
                amount: 1.2,

                from: "random",
              },
            });
          });
        }
      );

      /* ================================================
         MOBILE
      ================================================ */

      mm.add(
        "(max-width: 768px)",
        () => {
          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,

              start: "top 60%",

              toggleActions:
                "play reverse play reverse",

              invalidateOnRefresh: true,
            },
          });

          gsap.set(cards, {
            xPercent: -50,
            yPercent: -50,

            x: 0,
            y: 0,

            scale: 0.45,

            opacity: 0,

            rotation: 0,

            zIndex: 70,
          });

          timeline.to(
            folderFrontRef.current,
            {
              rotationX: -130,

              duration: 0.9,

              ease: "power3.inOut",

              zIndex: 60,
            }
          );

          timeline.to(
            cards,
            {
              y: -90,

              opacity: 1,

              scale: 0.75,

              zIndex: 70,

              duration: 0.6,

              stagger: 0.05,

              ease: "back.out(1.2)",
            },
            "-=0.4"
          );

          timeline.to(
            cards,
            {
              x: (index) => {
                const column = index % 2;

                return column === 0
                  ? -125
                  : 125;
              },

              y: (index) => {
                const row =
                  Math.floor(index / 2);

                return (
                  (row - 1.5) * 165
                );
              },

              scale: 0.68,

              opacity: 1,

              zIndex: 70,

              rotation: (index) =>
                index % 2 === 0
                  ? -3
                  : 3,

              duration: 1.1,

              stagger: {
                amount: 0.35,

                from: "center",
              },

              ease: "expo.out",
            },
            "-=0.15"
          );
        }
      );

      return () => {
        mm.revert();
      };
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="certifications"
      className="certifications"
    >
      {/* BACKGROUND */}

      <div className="certifications__background">
        <span>CERTIFICATIONS</span>
      </div>

      <div className="certifications__noise" />

      {/* LABEL */}

      <div className="certifications__label">
        <span>07</span>
        <span>·</span>
        <span>CERTIFICATIONS</span>
      </div>

      {/* STAGE */}

      <div className="certifications__stage">

        <div className="certifications__origin">

          {/* FOLDER BACK */}

          <div
            ref={folderBackRef}
            className="certifications__folder-back"
          >
            <div className="certifications__folder-tab" />

            <div className="certifications__folder-text">
              CERTIFICATIONS_ARCHIVE
            </div>

            <div className="certifications__folder-glow" />
          </div>

          {/* CARDS */}

          <div className="certifications__cards">
            {certifications.map(
              (certificate, index) => (
                <CertificationCard
                  key={certificate.id}
                  certificate={certificate}
                  index={index}
                  cardRef={(element) => {
                    cardsRef.current[index] =
                      element;
                  }}
                />
              )
            )}
          </div>

          {/* FOLDER COVER */}

          <div
            ref={folderFrontRef}
            className="certifications__folder-front"
          >
            <div className="certifications__folder-front-body">
              <div className="certifications__folder-handle" />
            </div>
          </div>

        </div>
      </div>

      {/* FOOTER */}

      <div className="certifications__footer-line">
        <span>COURSES</span>
        <span>CREDENTIALS</span>
        <span>ACHIEVEMENTS</span>
        <span>08 ITEMS</span>
      </div>
    </section>
  );
}