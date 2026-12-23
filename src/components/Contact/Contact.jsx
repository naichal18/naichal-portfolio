import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaTwitter,
  FaEnvelope,
  FaDiscord,
  FaFileAlt,
} from "react-icons/fa";
import "./Contact.css";

const socialItems = [
  {
    letter: "C",
    icon: <FaGithub />,
    label: "GitHub",
    href: "https://github.com/naichal18",
  },
  {
    letter: "O",
    icon: <FaTwitter />,
    label: "Twitter / X",
    href: "https://x.com/NaichalG9519",
  },
  {
    letter: "N",
    icon: <FaLinkedin />,
    label: "LinkedIn",
    href: "https://linkedin.com/in/naichal-gajera-5914b229a",
  },
  {
    letter: "T",
    icon: <FaInstagram />,
    label: "Instagram",
    href: "https://www.instagram.com/aiwalabanda20",
  },
  {
    letter: "A",
    icon: <FaEnvelope />,
    label: "Email",
    href: "https://mail.google.com/mail/?view=cm&fs=1&to=naichalgajera68@gmail.com",
  },
  {
    letter: "C",
    icon: <FaDiscord />,
    label: "Discord",
    href: "https://www.reddit.com/u/Naichal18/s/UxGtkErsQt",
  },
  {
    letter: "T",
    icon: <FaFileAlt />,
    label: "Resume",
    href: "/Naichal_Resume.pdf",
  },
];

function SocialFlipNode({
  item,
  index,
  isHovered,
  setTooltipIndex,
  tooltipIndex,
}) {
  return (
    <a
      href={item.href}
      target={item.href?.startsWith("http") ? "_blank" : undefined}
      rel={
        item.href?.startsWith("http")
          ? "noopener noreferrer"
          : undefined
      }
      className="contact-social-node"
      onMouseEnter={() => setTooltipIndex(index)}
      onMouseLeave={() => setTooltipIndex(null)}
      aria-label={item.label}
    >
      {isHovered && tooltipIndex === index && (
        <motion.div
          className="contact-social-tooltip"
          initial={{
            opacity: 0,
            y: 10,
            scale: 0.8,
            x: "-50%",
          }}
          animate={{
            opacity: 1,
            y: -48,
            scale: 1,
            x: "-50%",
          }}
          exit={{
            opacity: 0,
            y: 10,
            scale: 0.8,
            x: "-50%",
          }}
          transition={{
            duration: 0.2,
            ease: "easeOut",
          }}
        >
          {item.label}

          <span className="contact-social-tooltip-arrow" />
        </motion.div>
      )}

      <motion.div
        className="contact-social-flip"
        initial={false}
        animate={{
          rotateY: isHovered ? 180 : 0,
        }}
        transition={{
          duration: 0.8,
          type: "spring",
          stiffness: 120,
          damping: 15,
          delay: index * 0.08,
        }}
      >
        {/* FRONT */}
        <div className="contact-social-face contact-social-front">
          {item.letter}
        </div>

        {/* BACK */}
        <div className="contact-social-face contact-social-back">
          {item.icon}
        </div>
      </motion.div>
    </a>
  );
}

function SocialFlipButton() {
  const [isHovered, setIsHovered] = useState(false);
  const [tooltipIndex, setTooltipIndex] = useState(null);

  return (
    <div className="contact-social-wrapper">
      <div
        className="contact-social-container"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false);
          setTooltipIndex(null);
        }}
      >
        {/* ANIMATED TOP BORDER */}
        <div className="contact-social-border contact-social-border-top">
          <motion.span
            animate={{
              x: ["-100%", "100%"],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        </div>

        {/* ANIMATED BOTTOM BORDER */}
        <div className="contact-social-border contact-social-border-bottom">
          <motion.span
            animate={{
              x: ["100%", "-100%"],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        </div>

        {socialItems.map((item, index) => (
          <SocialFlipNode
            key={`${item.label}-${index}`}
            item={item}
            index={index}
            isHovered={isHovered}
            setTooltipIndex={setTooltipIndex}
            tooltipIndex={tooltipIndex}
          />
        ))}
      </div>
    </div>
  );
}

export default function Contact() {
  const [result, setResult] = useState("");
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    const form = event.currentTarget;

    setIsSending(true);
    setResult("");

    const formData = new FormData(form);

    formData.append(
      "access_key",
      import.meta.env.VITE_WEB3FORMS_ACCESS_KEY
    );

    formData.append(
      "subject",
      "New Portfolio Contact Message"
    );

    try {
      const response = await fetch(
        "https://api.web3forms.com/submit",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      if (data.success) {
        setResult("Message sent successfully.");
        form.reset();
      } else {
        setResult(
          data.message || "Something went wrong. Please try again."
        );
      }
    } catch (error) {
      setResult(
        "Unable to send message. Please try again later."
      );
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section
      className="contact"
      id="contact"
    >
      {/* BACKGROUND */}
      <div className="contact-background">
        <span>CONTACT</span>
      </div>

      <div className="contact-noise" />

      {/* SECTION LABEL */}
      <div className="contact-label">
        <span>08</span>
        <span>·</span>
        <span>CONTACT</span>
      </div>

      {/* MAIN */}
      <div className="contact-inner">

        {/* LEFT */}
        <div className="contact-intro">

          <span className="contact-eyebrow">
            LET'S CONNECT
          </span>

          <h2>
            LET'S
            <br />
            <span>CONNECT.</span>
          </h2>

          <p>
            Have a question, an opportunity, or simply
            want to start a conversation?
          </p>

          <p>
            I'm always open to meaningful conversations,
            collaborations and interesting ideas.
          </p>

          {/* SOCIAL FLIP */}
          <SocialFlipButton />

        </div>

        {/* RIGHT */}
        <div className="contact-form-wrapper">

          <div className="contact-form-header">
            <span>TRANSMISSION</span>

            <span className="contact-form-status">
              ● ONLINE
            </span>
          </div>

          <form
            className="contact-form"
            onSubmit={handleSubmit}
          >
            <div className="contact-form-row">

              <div className="contact-field">
                <label htmlFor="name">
                  NAME
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Your name"
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="email">
                  EMAIL
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  required
                />
              </div>

            </div>

            <div className="contact-field">
              <label htmlFor="message">
                MESSAGE
              </label>

              <textarea
                id="message"
                name="message"
                rows="7"
                placeholder="Write your message..."
                required
              />
            </div>

            <button
              type="submit"
              className="contact-submit"
              disabled={isSending}
            >
              <span>
                {isSending
                  ? "SENDING..."
                  : "SEND MESSAGE"}
              </span>

              <span className="contact-submit-arrow">
                ↗
              </span>
            </button>

            {result && (
              <p className="contact-form-result">
                {result}
              </p>
            )}

          </form>

        </div>
      </div>

      {/* FOOTER LINE */}
      <div className="contact-footer-line">
        <span>OPEN FOR OPPORTUNITIES</span>
        <span>DATA · AI · TECHNOLOGY</span>
        <span>NAICHAL GAJERA</span>
      </div>
    </section>
  );
}
