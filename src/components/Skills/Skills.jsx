import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Skills.css";

gsap.registerPlugin(ScrollTrigger);

const skillCategories = [
  {
    title: "Data & Analytics",
    description:
      "Working with data to clean, analyze, visualize and transform raw information into meaningful business insights.",
    tag: "ANALYTICS",
    skills: ["Python", "SQL", "Power BI", "Pandas", "NumPy", "Matplotlib"],
  },
  {
    title: "Development",
    description:
      "Building modern interfaces and technical projects using web technologies with a focus on clean and practical implementation.",
    tag: "DEVELOPMENT",
    skills: ["HTML", "CSS", "JavaScript", "React", "Next.js"],
  },
  {
    title: "Databases",
    description:
      "Working with relational and NoSQL databases for storing, querying and managing application and analytical data.",
    tag: "DATABASE",
    skills: ["MySQL", "MongoDB"],
  },
  {
    title: "Tools & Version Control",
    description:
      "Using modern development tools and version control workflows to manage projects, collaborate and maintain code.",
    tag: "WORKFLOW",
    skills: ["Git", "GitHub", "VS Code"],
  },
  {
    title: "Core Skills",
    description:
      "Applying analytical thinking and problem-solving techniques to turn technical challenges and raw data into useful outcomes.",
    tag: "FOUNDATION",
    skills: [
      "Data Cleaning",
      "Data Analysis",
      "Data Visualization",
      "Dashboard Development",
      "Problem Solving",
    ],
  },
];

export default function Skills() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);
  const backgroundTextRef = useRef([]);
  const mobileContainerRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      /* =========================================
         DESKTOP
      ========================================= */

      mm.add("(min-width: 769px)", () => {
        const cards = cardsRef.current;

        const updateCards = (progress) => {
          cards.forEach((card, index) => {
            if (!card) return;

            const offset = index - progress;

            /*
              Curved horizontal movement
            */
            const angle = offset * 18;
            const radians = (angle * Math.PI) / 180;

            const radius = 1550;

            const x = Math.sin(radians) * radius;
            const y = radius - Math.cos(radians) * radius;

            /*
              Depth
            */
            const z = -Math.abs(offset) * 90;

            /*
              Scale
            */
            const scale = Math.max(
              0.55,
              1 - Math.abs(offset) * 0.14
            );

            /*
              Transparency
            */
            const opacity = Math.max(
              0.18,
              1 - Math.abs(offset) * 0.28
            );

            /*
              Side card rotation
            */
            const rotation = angle;

            /*
              Center card always on top
            */
            const zIndex = Math.round(
              100 - Math.abs(offset) * 10
            );

            gsap.set(card, {
              x,
              y,
              z,
              scale,
              rotationZ: rotation,
              rotationY: 0,
              opacity,
              zIndex,
            });
          });

          /*
            Background SKILLS typography
          */
          backgroundTextRef.current.forEach((text, index) => {
            if (!text) return;

            const distance = Math.abs(index - progress);

            const opacity = Math.max(
              0,
              0.16 - distance * 0.12
            );

            gsap.set(text, {
              opacity,
            });
          });
        };

        updateCards(0);

        const trigger = ScrollTrigger.create({
          trigger: section,
          start: "top top",
          end: "+=450%",
          pin: true,
          scrub: 1,
          anticipatePin: 1,

          onUpdate: (self) => {
            const progress =
              self.progress *
              (skillCategories.length - 1);

            updateCards(progress);
          },
        });

        return () => {
          trigger.kill();
        };
      });


      /* =========================================
         MOBILE
      ========================================= */

      mm.add("(max-width: 768px)", () => {
        const cards = cardsRef.current;

        cards.forEach((card, index) => {
          if (!card) return;

          gsap.set(card, {
            clearProps:
              "x,y,z,rotation,scale,opacity",
            scale: index === 0 ? 1 : 0.92,
            opacity: index === 0 ? 1 : 0.65,
          });
        });

        const container =
          mobileContainerRef.current;

        if (!container) return;

        const updateMobileCards = () => {
          const center =
            container.scrollLeft +
            container.offsetWidth / 2;

          let activeIndex = 0;
          let smallestDistance = Infinity;

          cards.forEach((card, index) => {
            if (!card) return;

            const cardCenter =
              card.offsetLeft +
              card.offsetWidth / 2;

            const distance = Math.abs(
              cardCenter - center
            );

            if (distance < smallestDistance) {
              smallestDistance = distance;
              activeIndex = index;
            }
          });

          cards.forEach((card, index) => {
            if (!card) return;

            gsap.to(card, {
              scale:
                index === activeIndex
                  ? 1
                  : 0.9,

              opacity:
                index === activeIndex
                  ? 1
                  : 0.55,

              duration: 0.35,

              ease: "power2.out",

              overwrite: true,
            });
          });

          backgroundTextRef.current.forEach(
            (text, index) => {
              if (!text) return;

              gsap.to(text, {
                opacity:
                  index === activeIndex
                    ? 0.16
                    : 0,

                duration: 0.35,

                overwrite: true,
              });
            }
          );
        };

        updateMobileCards();

        container.addEventListener(
          "scroll",
          updateMobileCards,
          { passive: true }
        );

        return () => {
          container.removeEventListener(
            "scroll",
            updateMobileCards
          );
        };
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="skills"
    >
    
    <div className="skills__section-label">
      06 · SKILLS
    </div>
      {/* =====================================
          BACKGROUND TYPOGRAPHY
      ===================================== */}

      <div className="skills__background">
        {skillCategories.map((_, index) => (
          <span
            key={index}
            ref={(element) => {
              backgroundTextRef.current[index] =
                element;
            }}
          >
            SKILLS
          </span>
        ))}
      </div>


      {/* =====================================
          CAROUSEL
      ===================================== */}

      <div
        ref={mobileContainerRef}
        className="skills__carousel"
      >

        {skillCategories.map(
          (category, index) => (
            <article
              key={category.title}
              ref={(element) => {
                cardsRef.current[index] =
                  element;
              }}
              className="skills__card"
            >

              {/* Card glow */}
              <div className="skills__card-glow" />


              {/* Top metadata */}
              <div className="skills__card-top">

                <span className="skills__tag">
                  {category.tag}
                </span>

                <span className="skills__counter">
                  [ {String(index + 1).padStart(2, "0")} /{" "}
                  {String(skillCategories.length).padStart(
                    2,
                    "0"
                  )} ]
                </span>

              </div>


              {/* Main content */}
              <div className="skills__card-content">

                <h2>
                  {category.title}
                </h2>

                <p>
                  {category.description}
                </p>

              </div>


              {/* Skills */}
              <div className="skills__card-bottom">

                <div className="skills__skill-list">

                  {category.skills.map(
                    (skill) => (
                      <span
                        key={skill}
                        className="skills__skill"
                      >
                        {skill}
                      </span>
                    )
                  )}

                </div>

              </div>


              {/* Orange indicator */}
              <span className="skills__indicator" />

            </article>
          )
        )}

      </div>

    </section>
  );
}