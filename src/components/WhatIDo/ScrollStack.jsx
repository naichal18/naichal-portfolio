import React, {
  useCallback,
  useLayoutEffect,
  useRef,
} from "react";

import "./ScrollStack.css";


/* =========================================================
   SCROLL STACK ITEM
========================================================= */

export const ScrollStackItem = ({
  children,
  itemClassName = "",
}) => {
  return (
    <div
      className={`scroll-stack-card ${itemClassName}`.trim()}
    >
      {children}
    </div>
  );
};


/* =========================================================
   SCROLL STACK
========================================================= */

const ScrollStack = ({
  children,
  className = "",

  /*
   * Space between cards in the
   * normal document flow.
   *
   * This controls how long the
   * user scrolls before the next
   * card reaches the stack.
   */
  itemDistance = 180,

  /*
   * Scale difference between
   * cards behind the active card.
   */
  itemScale = 0.035,

  /*
   * ACTUAL VISIBLE STACK GAP.
   *
   * 30px = React Bits style
   * tight stacked cards.
   */
  itemStackDistance = 30,

  /*
   * Stack starts at 18% from
   * the top of the viewport.
   */
  stackPosition = "18%",

  /*
   * Minimum scale of cards
   * deeper in the stack.
   */
  baseScale = 0.86,

  /*
   * Optional rotation.
   */
  rotationAmount = 0,

  /*
   * Optional blur.
   */
  blurAmount = 0,

  onStackComplete,
}) => {
  const containerRef =
    useRef(null);

  const cardsRef =
    useRef([]);

  const rafRef =
    useRef(null);

  const lastActiveIndexRef =
    useRef(-1);

  const resizeObserverRef =
    useRef(null);


  /* =======================================================
     PARSE STACK POSITION
  ======================================================= */

  const getStackPosition =
    useCallback(() => {
      const value =
        stackPosition;

      const viewportHeight =
        window.innerHeight;

      if (
        typeof value === "string" &&
        value.includes("%")
      ) {
        return (
          (parseFloat(value) / 100) *
          viewportHeight
        );
      }

      return parseFloat(value);
    }, [stackPosition]);


  /* =======================================================
     UPDATE CARD SCALE
     
     IMPORTANT:
     
     We DO NOT change translateY.
     
     CSS sticky handles vertical
     positioning completely.
  ======================================================= */

  const updateStack =
    useCallback(() => {
      const cards =
        cardsRef.current;

      if (!cards.length) {
        return;
      }


      const stackTop =
        getStackPosition();


      let activeIndex = -1;


      /*
       * Find the card currently
       * reaching the stack area.
       */
      cards.forEach(
        (card, index) => {
          if (!card) return;

          const rect =
            card.getBoundingClientRect();

          /*
           * Because the cards are
           * sticky, rect.top tells
           * us when the card has
           * reached its sticky zone.
           */
          if (
            rect.top <=
            stackTop +
              itemStackDistance *
                index +
              2
          ) {
            activeIndex =
              index;
          }
        }
      );


      /*
       * Nothing has entered stack.
       */
      if (
        activeIndex < 0
      ) {
        cards.forEach(
          (card) => {
            if (!card) return;

            card.style.transform =
              "scale(1)";

            card.style.filter =
              "none";
          }
        );

        lastActiveIndexRef.current =
          -1;

        return;
      }


      /* =====================================================
         UPDATE EACH CARD
      ===================================================== */

      cards.forEach(
        (card, index) => {
          if (!card) return;


          /*
           * Cards which haven't reached
           * the stack remain completely
           * normal.
           */
          if (
            index >
            activeIndex
          ) {
            card.style.transform =
              "scale(1)";

            card.style.filter =
              "none";

            return;
          }


          /*
           * Depth inside stack.
           *
           * Current card:
           * depth = 0
           *
           * Previous:
           * depth = 1
           *
           * Previous:
           * depth = 2
           */
          const depth =
            activeIndex -
            index;


          /*
           * Scale.
           *
           * Example:
           *
           * Card 3 = 1
           * Card 2 = .965
           * Card 1 = .93
           */
          const scale =
            Math.max(
              baseScale,
              1 -
                depth *
                  itemScale
            );


          /*
           * Optional rotation.
           */
          const rotation =
            rotationAmount
              ? depth *
                rotationAmount
              : 0;


          /*
           * Optional blur.
           */
          const blur =
            blurAmount
              ? depth *
                blurAmount
              : 0;


          card.style.transform = `
            scale(${scale})
            rotate(${rotation}deg)
          `;


          card.style.filter =
            blur > 0
              ? `blur(${blur}px)`
              : "none";
        }
      );


      /*
       * Stack completion callback.
       */
      if (
        activeIndex !==
        lastActiveIndexRef.current
      ) {
        if (
          activeIndex ===
          cards.length - 1
        ) {
          onStackComplete?.();
        }

        lastActiveIndexRef.current =
          activeIndex;
      }
    }, [
      getStackPosition,
      itemStackDistance,
      itemScale,
      baseScale,
      rotationAmount,
      blurAmount,
      onStackComplete,
    ]);


  /* =======================================================
     RAF
======================================================= */

  const requestUpdate =
    useCallback(() => {
      if (
        rafRef.current
      ) {
        return;
      }

      rafRef.current =
        requestAnimationFrame(
          () => {
            rafRef.current =
              null;

            updateStack();
          }
        );
    }, [updateStack]);


  /* =======================================================
     SETUP
======================================================= */

  useLayoutEffect(() => {
    const container =
      containerRef.current;

    if (!container) {
      return;
    }


    const cards =
      Array.from(
        container.querySelectorAll(
          ".scroll-stack-card"
        )
      );


    if (!cards.length) {
      return;
    }


    cardsRef.current =
      cards;


    /* =====================================================
       INITIAL CARD SETUP
    ===================================================== */

    cards.forEach(
      (card, index) => {

        /*
         * Distance between the cards
         * in normal document flow.
         */
        if (
          index <
          cards.length - 1
        ) {
          card.style.marginBottom =
            `${itemDistance}px`;
        } else {
          card.style.marginBottom =
            "0px";
        }


        /*
         * Each card gets a different
         * sticky top position.
         *
         * Card 1:
         * 18vh
         *
         * Card 2:
         * 18vh + 30px
         *
         * Card 3:
         * 18vh + 60px
         *
         * Card 4:
         * 18vh + 90px
         */
        const stickyOffset =
          getStackPosition() +
          index *
            itemStackDistance;


        card.style.setProperty(
          "--stack-top",
          `${stickyOffset}px`
        );


        /*
         * Cards later in DOM should
         * appear above earlier cards.
         */
        card.style.zIndex =
          index + 1;


        /*
         * GPU optimization.
         *
         * Only scale/rotation are
         * animated by JS.
         */
        card.style.willChange =
          "transform";


        card.style.transformOrigin =
          "top center";


        card.style.backfaceVisibility =
          "hidden";


        card.style.webkitBackfaceVisibility =
          "hidden";


        card.style.transform =
          "scale(1)";


        card.style.filter =
          "none";
      }
    );


    /*
     * Initial update.
     */
    updateStack();


    /* =====================================================
       SCROLL
    ===================================================== */

    const handleScroll =
      () => {
        requestUpdate();
      };


    window.addEventListener(
      "scroll",
      handleScroll,
      {
        passive: true,
      }
    );


    /* =====================================================
       RESIZE
    ===================================================== */

    const handleResize =
      () => {

        /*
         * Recalculate sticky
         * positions on resize.
         */
        cards.forEach(
          (card, index) => {
            const stickyOffset =
              getStackPosition() +
              index *
                itemStackDistance;

            card.style.setProperty(
              "--stack-top",
              `${stickyOffset}px`
            );
          }
        );

        requestUpdate();
      };


    window.addEventListener(
      "resize",
      handleResize
    );


    /* =====================================================
       RESIZE OBSERVER
       
       Useful if card content changes
       its height after mounting.
    ===================================================== */

    if (
      typeof ResizeObserver !==
      "undefined"
    ) {
      const observer =
        new ResizeObserver(
          () => {
            requestUpdate();
          }
        );

      observer.observe(
        container
      );

      resizeObserverRef.current =
        observer;
    }


    /* =====================================================
       CLEANUP
    ===================================================== */

    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll
      );


      window.removeEventListener(
        "resize",
        handleResize
      );


      if (
        rafRef.current
      ) {
        cancelAnimationFrame(
          rafRef.current
        );

        rafRef.current =
          null;
      }


      if (
        resizeObserverRef.current
      ) {
        resizeObserverRef.current.disconnect();

        resizeObserverRef.current =
          null;
      }


      cardsRef.current =
        [];

      lastActiveIndexRef.current =
        -1;
    };
  }, [
    itemDistance,
    itemStackDistance,
    getStackPosition,
    updateStack,
    requestUpdate,
  ]);


  /* =======================================================
     RENDER
  ======================================================= */

  return (
    <div
      ref={containerRef}
      className={`scroll-stack-scroller ${className}`.trim()}
    >
      <div className="scroll-stack-inner">

        {children}

        <div
          className="scroll-stack-end"
        />

      </div>
    </div>
  );
};


export default ScrollStack;