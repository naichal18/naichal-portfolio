import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./Preloader.css";

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    // Lock page scrolling while preloader is active
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    let current = 0;

    const interval = setInterval(() => {
      current += Math.floor(Math.random() * 4) + 1;

      if (current >= 100) {
        current = 100;

        clearInterval(interval);

        setTimeout(() => {
          setFinished(true);

          setTimeout(() => {
            onComplete?.();
          }, 750);
        }, 450);
      }

      setProgress(current);
    }, 45);

    return () => {
      clearInterval(interval);

      // Restore original page scrolling
      document.body.style.overflow = previousOverflow;
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!finished && (
        <motion.div
          className="preloader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.02,
            transition: {
              duration: 0.75,
              ease: [0.76, 0, 0.24, 1],
            },
          }}
        >
          {/* BACKGROUND GRID */}
          <div className="preloader__grid" />

          {/* GLOW */}
          <div className="preloader__glow" />

          {/* TOP INFO */}
          <div className="preloader__top">
            <span>NAICHAL GAJERA</span>
            <span>PORTFOLIO / 2026</span>
          </div>

          {/* CENTER */}
          <div className="preloader__center">

            {/* MONOGRAM */}
            <motion.div
              className="preloader__monogram"
              initial={{
                opacity: 0,
                scale: 0.7,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              transition={{
                duration: 0.8,
                ease: "easeOut",
              }}
            >
              NG
            </motion.div>

            {/* PROGRESS LINE */}
            <motion.div
              className="preloader__line"
              initial={{
                scaleX: 0,
              }}
              animate={{
                scaleX: progress / 100,
              }}
              transition={{
                duration: 0.15,
                ease: "linear",
              }}
            />

            {/* STATUS */}
            <div className="preloader__status">
              <span>
                {progress < 100
                  ? "INITIALIZING PORTFOLIO"
                  : "SYSTEM READY"}
              </span>

              <span className="preloader__percentage">
                {String(progress).padStart(3, "0")}%
              </span>
            </div>
          </div>

          {/* BOTTOM */}
          <div className="preloader__bottom">
            <span>DATA · AI · TECHNOLOGY</span>

            <span>
              EST. 2026
            </span>
          </div>

          {/* CORNER MARKS */}
          <span className="preloader__corner preloader__corner--tl" />
          <span className="preloader__corner preloader__corner--tr" />
          <span className="preloader__corner preloader__corner--bl" />
          <span className="preloader__corner preloader__corner--br" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}