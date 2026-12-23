import React, { useEffect, useState } from "react";
import "./AIPreloader.css";

const AIPreloader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let current = 0;

    const interval = setInterval(() => {
      current += Math.floor(Math.random() * 4) + 1;

      if (current >= 100) {
        current = 100;
        clearInterval(interval);

        setTimeout(() => {
          if (onComplete) {
            onComplete();
          }
        }, 500);
      }

      setProgress(current);
    }, 45);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="ai-preloader">

      {/* Background grid */}
      <div className="preloader-grid" />

      {/* Status */}
      <div className="ai-preloader-status">
        <span className="status-dot" />
        AI SYSTEM INITIALIZATION
      </div>

      {/* =================================================
          AI EYE
      ================================================= */}
      <div className="ai-eye-system">

        {/* Scanner corners */}
        <span className="eye-corner eye-corner-tl" />
        <span className="eye-corner eye-corner-tr" />
        <span className="eye-corner eye-corner-bl" />
        <span className="eye-corner eye-corner-br" />

        {/* Outer orbital rings */}
        <div className="eye-orbit orbit-one" />
        <div className="eye-orbit orbit-two" />
        <div className="eye-orbit orbit-three" />

        {/* Eye */}
        <div className="ai-eye">

          {/* Outer glow */}
          <div className="eye-glow" />

          {/* Fiery iris */}
          <div className="eye-iris">

            <div className="iris-energy energy-one" />
            <div className="iris-energy energy-two" />
            <div className="iris-energy energy-three" />
            <div className="iris-energy energy-four" />

            {/* Iris ring */}
            <div className="iris-ring" />

            {/* Pupil */}
            <div className="eye-pupil">
              <div className="pupil-glow" />
            </div>
          </div>

          {/* Horizontal scanning line */}
          <div className="eye-scan-line" />

          {/* Eye highlight */}
          <div className="eye-highlight" />
        </div>

      </div>

      {/* Brand */}
      <div className="ai-preloader-brand">
        <span>NAICHAL</span>
        <strong>AI</strong>
      </div>

      {/* Progress */}
      <div className="ai-preloader-progress">

        <div className="progress-header">
          <span>LOADING KNOWLEDGE SYSTEM</span>
          <strong>{progress}%</strong>
        </div>

        <div className="progress-track">
          <div
            className="progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="progress-footer">
          <span>PERSONAL AI ASSISTANT</span>
          <span>SYSTEM / 01</span>
        </div>

      </div>

    </div>
  );
};

export default AIPreloader;