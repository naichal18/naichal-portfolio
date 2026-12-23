import React, {
  useEffect,
  useState,
} from "react";

import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
} from "framer-motion";

import {
  createPortal,
} from "react-dom";

import "./UserCursor.css";

function UserCursor() {

  const x =
    useMotionValue(0);

  const y =
    useMotionValue(0);

  const springX =
    useSpring(
      x,
      {
        stiffness: 700,
        damping: 35,
        mass: 0.35,
      }
    );

  const springY =
    useSpring(
      y,
      {
        stiffness: 700,
        damping: 35,
        mass: 0.35,
      }
    );

  const [
    visible,
    setVisible,
  ] = useState(false);

  const [
    isMobile,
    setIsMobile,
  ] = useState(false);

  const [
    mounted,
    setMounted,
  ] = useState(false);


  /*
   * ==========================================
   * MOUNT
   * ==========================================
   */

  useEffect(() => {
    setMounted(true);
  }, []);


  /*
   * ==========================================
   * DEVICE DETECTION
   * ==========================================
   */

  useEffect(() => {

    const checkDevice = () => {

      const touchDevice =
        window.matchMedia(
          "(pointer: coarse)"
        ).matches;

      setIsMobile(
        window.innerWidth <= 768 ||
        touchDevice
      );
    };

    checkDevice();

    window.addEventListener(
      "resize",
      checkDevice
    );

    return () => {

      window.removeEventListener(
        "resize",
        checkDevice
      );

    };

  }, []);


  /*
   * ==========================================
   * MOUSE TRACKING
   * ==========================================
   */

  useEffect(() => {

    if (
      !mounted ||
      isMobile
    ) {
      return;
    }

    const handleMouseMove =
      (event) => {

        x.set(
          event.clientX
        );

        y.set(
          event.clientY
        );

        setVisible(true);
      };


    const handleMouseLeave =
      () => {

        setVisible(false);

      };


    const handleMouseEnter =
      () => {

        setVisible(true);

      };


    window.addEventListener(
      "mousemove",
      handleMouseMove
    );


    document.documentElement.addEventListener(
      "mouseleave",
      handleMouseLeave
    );


    document.documentElement.addEventListener(
      "mouseenter",
      handleMouseEnter
    );


    return () => {

      window.removeEventListener(
        "mousemove",
        handleMouseMove
      );


      document.documentElement.removeEventListener(
        "mouseleave",
        handleMouseLeave
      );


      document.documentElement.removeEventListener(
        "mouseenter",
        handleMouseEnter
      );

    };

  }, [
    mounted,
    isMobile,
    x,
    y,
  ]);


  /*
   * ==========================================
   * DON'T RENDER ON TOUCH DEVICES
   * ==========================================
   */

  if (
    !mounted ||
    isMobile
  ) {
    return null;
  }


  /*
   * ==========================================
   * CURSOR
   * ==========================================
   */

  const cursor = (

    <AnimatePresence>

      {visible && (

        <motion.div

          className="user-cursor"

          style={{
            x: springX,
            y: springY,
          }}

          initial={{
            opacity: 0,
            scale: 0.85,
          }}

          animate={{
            opacity: 1,
            scale: 1,
          }}

          exit={{
            opacity: 0,
            scale: 0.85,
          }}

          transition={{
            duration: 0.12,
            ease: "easeOut",
          }}

        >

          {/* ==================================
              CURSOR ARROW
          ================================== */}

          <svg
            className="user-cursor-arrow"
            width="18"
            height="19"
            viewBox="0 0 17 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >

            <path
              d="M15.5036 3.11002L12.5357 15.4055C12.2666 16.5204 10.7637 16.7146 10.22 15.7049L7.4763 10.6094L2.00376 8.65488C0.915938 8.26638 0.891983 6.73663 1.96711 6.31426L13.8314 1.65328C14.7729 1.28341 15.741 2.12672 15.5036 3.11002Z"
              fill="#FF6F37"
              stroke="#FF8A5B"
              strokeWidth="1.5"
            />

          </svg>


          {/* ==================================
              NG NAME TAG
          ================================== */}

          <motion.div
            className="user-cursor-name"

            initial={{
              opacity: 0,
              x: -4,
              y: 2,
            }}

            animate={{
              opacity: 1,
              x: 0,
              y: 2,
            }}

            transition={{
              duration: 0.16,
              ease: "easeOut",
            }}
          >
            NG
          </motion.div>

        </motion.div>

      )}

    </AnimatePresence>
  );


  /*
   * ==========================================
   * PORTAL
   * ==========================================
   *
   * Render cursor directly inside body.
   * This keeps it above the AI interface.
   */

  return createPortal(
    cursor,
    document.body
  );
}

export default UserCursor;