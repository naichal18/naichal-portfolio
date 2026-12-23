import React from "react";
import "./WhatIDo.css";

import ScrollStack, {
  ScrollStackItem,
} from "./ScrollStack";

export default function WhatIDo() {
  return (
    <section
      className="what-i-do"
      id="what-i-do"
    >

      {/* ================================
          HEADER
      ================================= */}

      <div className="what-i-do__header">

        <h2>
          WHAT I
          <br />
          DO
        </h2>

        <div className="what-i-do__intro">

          <span>
            (CAPABILITIES)
          </span>

          <p>
            I work across data, technology
            and intelligent systems, turning
            information into insights and
            ideas into practical digital
            solutions.
          </p>

        </div>

      </div>


      {/* ================================
          SCROLL STACK
      ================================= */}

      <div className="what-i-do__stack">

        <ScrollStack
        itemDistance={180}
        itemScale={0.035}
        itemStackDistance={30}
        stackPosition="18%"
        baseScale={0.86}
        rotationAmount={0}
        blurAmount={0}
        >
          {/* ============================
              CARD 01
          ============================ */}

          <ScrollStackItem>

            <div className="what-card">

              <div className="what-card__number">
                (01)
              </div>

              <div className="what-card__content">

                <h3>
                  DATA
                  <br />
                  ANALYTICS
                </h3>

                <div className="what-card__meta">
                  PYTHON · SQL · PANDAS · NUMPY
                </div>

                <p>
                  I analyze raw data to uncover
                  patterns, trends and meaningful
                  insights that support better
                  decisions.
                </p>

              </div>

            </div>

          </ScrollStackItem>


          {/* ============================
              CARD 02
          ============================ */}

          <ScrollStackItem>

            <div className="what-card">

              <div className="what-card__number">
                (02)
              </div>

              <div className="what-card__content">

                <h3>
                  DATA
                  <br />
                  VISUALIZATION
                </h3>

                <div className="what-card__meta">
                  POWER BI · EXCEL · MATPLOTLIB
                </div>

                <p>
                  I transform complex information
                  into clear and interactive
                  visual experiences that make
                  data easier to understand.
                </p>

              </div>

            </div>

          </ScrollStackItem>


          {/* ============================
              CARD 03
          ============================ */}

          <ScrollStackItem>

            <div className="what-card">

              <div className="what-card__number">
                (03)
              </div>

              <div className="what-card__content">

                <h3>
                  DIGITAL
                  <br />
                  SOLUTIONS
                </h3>

                <div className="what-card__meta">
                  HTML · CSS · JAVASCRIPT · REACT · GIT
                </div>

                <p>
                  I turn ideas into structured
                  digital experiences by combining
                  technology, design and practical
                  problem solving.
                </p>

              </div>

            </div>

          </ScrollStackItem>


          {/* ============================
              CARD 04
          ============================ */}

          <ScrollStackItem>

            <div className="what-card">

              <div className="what-card__number">
                (04)
              </div>

              <div className="what-card__content">

                <h3>
                  INTELLIGENT
                  <br />
                  SYSTEMS
                </h3>

                <div className="what-card__meta">
                  AI · AUTOMATION · SYSTEM DESIGN
                </div>

                <p>
                  I explore how artificial
                  intelligence, automation and
                  data can work together to create
                  smarter systems.
                </p>

              </div>

            </div>

          </ScrollStackItem>

        </ScrollStack>

      </div>

    </section>
  );
}