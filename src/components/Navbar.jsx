import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { List, X, ArrowUpRight } from "@phosphor-icons/react";

import "./navbar.css";

const mainItems = [
  { label: "Home", target: "home" },
  { label: "About", target: "about" },
  { label: "Experience", target: "experience" },
  { label: "Contact", target: "contact" },
];

const columns = [
  {
    title: "EXPLORE",
    links: [
      { label: "About", target: "about" },
      { label: "Education", target: "about" },
      { label: "Skills", target: "skills" },
      { label: "What I Do", target: "what-i-do" },
    ],
  },
  {
    title: "WORK",
    links: [
      { label: "Projects", target: "selected-works" },
      { label: "Experience", target: "experience" },
      { label: "Certificates", target: "certifications" },
    ],
  },
  
  {
    title: "CONNECT",
    links: [
      { label: "Contact", target: "contact" },
      { label: "GitHub", href: "https://github.com/naichal18" },
      { label: "LinkedIn", href: "https://linkedin.com/in/naichal-gajera-5914b229a" },
      { label: "Email", href: "mailto:naichalgajera68@gmail.com" },
    ],
  },
];

const COLLAPSED_HEIGHT = 72;
const EXPANDED_HEIGHT = 365;

export default function Navbar() {
  const navRef = useRef(null);
  const panelRef = useRef(null);
  const itemsRef = useRef(null);
  const moreRef = useRef(null);

  const [isOpen, setIsOpen] = useState(false);

  const isOpenRef = useRef(false);
  const isAnimatingRef = useRef(false);

  useEffect(() => {
    const nav = navRef.current;
    const panel = panelRef.current;
    const items = itemsRef.current;
    const more = moreRef.current;

    if (!nav || !panel || !items || !more) return;

    gsap.set(nav, {
      height: COLLAPSED_HEIGHT,
    });

    gsap.set(panel, {
      autoAlpha: 0,
      scale: 0.96,
      display: "none",
      transformOrigin: "bottom center",
    });

    gsap.set(items, {
      autoAlpha: 1,
      display: "flex",
    });

    gsap.set(more, {
      flexGrow: 0,
    });

    return () => {
      gsap.killTweensOf([nav, panel, items, more]);
    };
  }, []);

  const closeMenu = () => {
    if (!isOpenRef.current || isAnimatingRef.current) return;

    toggleMenu(false);
  };

  const toggleMenu = (nextOpen = !isOpenRef.current) => {
    const nav = navRef.current;
    const panel = panelRef.current;
    const items = itemsRef.current;
    const more = moreRef.current;

    if (
      !nav ||
      !panel ||
      !items ||
      !more ||
      isAnimatingRef.current
    ) {
      return;
    }

    isAnimatingRef.current = true;
    isOpenRef.current = nextOpen;
    setIsOpen(nextOpen);

    if (nextOpen) {
      gsap.to(nav, {
        height: EXPANDED_HEIGHT,
        duration: 0.72,
        ease: "power4.inOut",
      });

      gsap.to(items, {
        autoAlpha: 0,
        duration: 0.12,
        onComplete: () => {
          gsap.set(items, {
            display: "none",
          });
        },
      });

      gsap.to(more, {
        flexGrow: 1,
        duration: 0.24,
        ease: "power4.inOut",
      });

      gsap.to(panel, {
        autoAlpha: 1,
        scale: 1,
        duration: 0.34,
        delay: 0.38,
        onStart: () => {
          gsap.set(panel, {
            display: "block",
          });
        },
        onComplete: () => {
          isAnimatingRef.current = false;
        },
      });
    } else {
      gsap.to(panel, {
        autoAlpha: 0,
        scale: 0.96,
        duration: 0.2,
        onComplete: () => {
          gsap.set(panel, {
            display: "none",
          });
        },
      });

      gsap.to(more, {
        flexGrow: 0,
        duration: 0.24,
        ease: "power4.inOut",
      });

      gsap.to(nav, {
        height: COLLAPSED_HEIGHT,
        duration: 0.72,
        ease: "power4.inOut",
        delay: 0.18,
      });

      gsap.to(items, {
        autoAlpha: 1,
        duration: 0.2,
        delay: 0.5,
        onStart: () => {
          gsap.set(items, {
            display: "flex",
          });
        },
        onComplete: () => {
          isAnimatingRef.current = false;
        },
      });
    }
  };

  const scrollToSection = (target) => {
    const section = document.getElementById(target);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });

      closeMenu();
    }
  };

  return (
    <nav
      ref={navRef}
      className={`portfolio-nav ${isOpen ? "is-open" : ""}`}
      aria-label="Primary navigation"
    >
      {/* EXPANDED MENU */}
      <div
        ref={panelRef}
        className="portfolio-nav__panel"
      >
        <div className="portfolio-nav__panel-inner">
          {columns.map((column) => (
            <div
              className="portfolio-nav__column"
              key={column.title}
            >
              <div className="portfolio-nav__column-title">
                <span />
                {column.title}
              </div>

              {column.links.map((link) => {
                if (link.href) {
                  return (
                    <a
                      key={link.label}
                      href={link.href}
                      className="portfolio-nav__link"
                      target={
                        link.href.startsWith("http")
                          ? "_blank"
                          : undefined
                      }
                      rel={
                        link.href.startsWith("http")
                          ? "noreferrer"
                          : undefined
                      }
                    >
                      <span>{link.label}</span>

                      {link.href.startsWith("http") && (
                        <ArrowUpRight weight="light" />
                      )}
                    </a>
                  );
                }

                return (
                  <button
                    key={link.label}
                    className="portfolio-nav__link"
                    onClick={() =>
                      scrollToSection(link.target)
                    }
                  >
                    {link.label}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* NAVIGATION BAR */}
      <div className="portfolio-nav__bar">

        {/* MORE / CLOSE */}
        <button
          ref={moreRef}
          className={`portfolio-nav__more ${
            isOpen ? "active" : ""
          }`}
          onClick={() => toggleMenu()}
          aria-expanded={isOpen}
          aria-label={
            isOpen
              ? "Close menu"
              : "Open menu"
          }
        >
          {isOpen ? (
            <X weight="light" />
          ) : (
            <List weight="light" />
          )}

          <span>
            {isOpen ? "Close" : "More"}
          </span>
        </button>

        {/* MAIN NAVIGATION */}
        <div
          ref={itemsRef}
          className="portfolio-nav__items"
        >
          {mainItems.map((item) => (
            <button
              key={item.label}
              className="portfolio-nav__item"
              onClick={() =>
                scrollToSection(item.target)
              }
            >
              {item.label}
            </button>
          ))}
        </div>

      </div>
    </nav>
  );
}