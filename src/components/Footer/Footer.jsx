import React from "react";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaEnvelope,
  FaFileAlt,
} from "react-icons/fa";
import "./Footer.css";

const quickLinks = [
  { label: "Home", target: "home" },
  { label: "About", target: "about" },
  { label: "Experience", target: "experience" },
  { label: "Projects", target: "work" },
  { label: "Contact", target: "contact" },
];

const socialLinks = [
  {
    label: "GitHub",
    icon: <FaGithub />,
    href: "https://github.com/",
  },
  {
    label: "LinkedIn",
    icon: <FaLinkedin />,
    href: "https://www.linkedin.com/",
  },
  {
  label: "Email",
  icon: <FaEnvelope />,
  href: "https://mail.google.com/mail/?view=cm&fs=1&to=naichalgajera68@gmail.com",
  },
  {
    label: "Resume",
    icon: <FaFileAlt />,
    href: "/Naichal_Resume.pdf",
  },
  {
    label: "Instagram",
    icon: <FaInstagram />,
    href: "https://www.instagram.com/",
  },
  {
    label: "X (Twitter)",
    icon: <span className="footer__x-icon">𝕏</span>,
    href: "https://x.com/",
  },
];

function scrollToSection(target) {
  const element = document.getElementById(target);

  if (element) {
    element.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }
}

export default function Footer() {
  return (
    <footer className="footer" id="footer">
      {/* Background watermark */}
      <div className="footer__watermark" aria-hidden="true">
        BUILD
      </div>

      {/* Top glowing divider */}
      <div className="footer__top-line">
        <span />
      </div>

      <div className="footer__container">
        {/* =========================
            COLUMN 1 — BRAND
        ========================== */}
        <div className="footer__brand">
          <div className="footer__brand-heading">
            <span className="footer__logo">NG</span>

            <h2>NAICHAL GAJERA</h2>
          </div>

          <p className="footer__description">
            Data Analyst passionate about turning data into insights and
            building solutions that drive real impact.
          </p>

          <a
            href="mailto:your-email@example.com"
            className="footer__opportunity"
          >
            <span>OPEN TO OPPORTUNITIES</span>
            <span className="footer__opportunity-dot" />
          </a>
        </div>

        {/* =========================
            COLUMN 2 — QUICK LINKS
        ========================== */}
        <div className="footer__column">
          <div className="footer__heading">
            <span>QUICK LINKS</span>
            <div />
          </div>

          <nav className="footer__quick-links">
            {quickLinks.map((link) => (
              <button
                key={link.label}
                type="button"
                onClick={() => scrollToSection(link.target)}
              >
                <span className="footer__arrow">›</span>
                <span>{link.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* =========================
            COLUMN 3 — CONNECT
        ========================== */}
        <div className="footer__column">
          <div className="footer__heading">
            <span>CONNECT</span>
            <div />
          </div>

          <div className="footer__social-links">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="footer__social-icon">
                  {social.icon}
                </span>

                <span>{social.label}</span>

                <span className="footer__social-arrow">↗</span>
              </a>
            ))}
          </div>
        </div>

        {/* =========================
            COLUMN 4 — LET'S CONNECT
        ========================== */}
        <div className="footer__connect">
          <div className="footer__heading">
            <span>LET'S CONNECT</span>
            <div />
          </div>

          <p>
            I'm always open to discussing new projects, creative ideas or
            opportunities to be part of your visions.
          </p>

          <a
            href="mailto:your-email@example.com"
            className="footer__message-button"
          >
            <FaEnvelope />
            <a href="#contact" className="footer-message-button">

            <span>SEND ME A MESSAGE</span>

            <span className="footer__message-arrow">↗</span>
            </a>
          </a>
        </div>
      </div>

      {/* =========================
          BOTTOM BAR
      ========================== */}
      <div className="footer__bottom">
        <div className="footer__bottom-left">
          <span className="footer__bottom-dot" />
          <span>NAICHAL GAJERA</span>
        </div>

        <div className="footer__bottom-center">
          BUILD WITH PURPOSE. LEAVE WITH IMPACT.
        </div>

        <div className="footer__bottom-right">
          <span>© 2026 ALL RIGHTS RESERVED</span>
          <span className="footer__bottom-dot" />
        </div>
      </div>

      {/* =========================
          BUILT WITH BAR
      ========================== */}
      <div className="footer__built">
        <span className="footer__code">&lt;/&gt;</span>

        <span>BUILT WITH</span>

        <span className="footer__heart">♥</span>

        <span>BY NAICHAL</span>

        <span>USING REACT JS</span>

        <span className="footer__code">&lt;/&gt;</span>
      </div>
    </footer>
  );
}