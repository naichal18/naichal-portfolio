import React, {
  useEffect,
  useRef,
  useState,
} from "react";

import ReactMarkdown from "react-markdown";

import AIPreloader from "./AIPreloader/AIPreloader";
import AuraBlob from "./AuraBlob/AuraBlob";

import "./AIAssistant.css";


/* =========================================================
   SUGGESTIONS
========================================================= */

const suggestions = [
  {
    icon: "👤",
    text: "Who is Naichal?",
  },
  {
    icon: "💼",
    text: "Explore his projects",
  },
  {
    icon: "🛠️",
    text: "What are his skills?",
  },
  {
    icon: "📜",
    text: "View certifications",
  },
  {
    icon: "📈",
    text: "Tell me about his experience",
  },
  {
    icon: "✉️",
    text: "How to contact him?",
  },
];


/* =========================================================
   COMPONENT
========================================================= */

function AIAssistant() {

  /* =======================================================
     STATES
  ======================================================= */

  const [showPreloader, setShowPreloader] =
    useState(true);

  const [message, setMessage] =
    useState("");

  const [messages, setMessages] =
    useState([]);

  const [isLoading, setIsLoading] =
    useState(false);

  const [voiceOpen, setVoiceOpen] =
    useState(false);

  const [voiceState, setVoiceState] =
    useState("idle");


  /* =======================================================
     REFS
  ======================================================= */

  const recognitionRef =
    useRef(null);

  const greetingTimeoutRef =
    useRef(null);

  const messagesEndRef =
    useRef(null);


  /* =======================================================
     VOICE SUPPORT
  ======================================================= */

  const voiceSupported =
    typeof window !== "undefined" &&
    Boolean(
      window.SpeechRecognition ||
      window.webkitSpeechRecognition
    );


  /* =======================================================
     AUTO SCROLL CHAT
  ======================================================= */

  useEffect(() => {

    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });

  }, [messages, isLoading]);


  /* =======================================================
     NAVIGATION
  ======================================================= */

  const goToPortfolio = () => {

    window.history.pushState(
      {},
      "",
      "/"
    );

    window.dispatchEvent(
      new PopStateEvent("popstate")
    );

  };


  /* =======================================================
     AI PRELOADER
  ======================================================= */

  useEffect(() => {

    document.body.style.overflow = "hidden";

    const timer = setTimeout(() => {

      setShowPreloader(false);

      document.body.style.overflow = "";

    }, 2600);


    return () => {

      clearTimeout(timer);

      document.body.style.overflow = "";

    };

  }, []);


  /* =======================================================
     TEXT TO SPEECH
  ======================================================= */

  const speakText = (
    text,
    onEnd
  ) => {

    if (
      typeof window === "undefined" ||
      !window.speechSynthesis
    ) {

      onEnd?.();

      return;
    }


    window.speechSynthesis.cancel();


    const utterance =
      new SpeechSynthesisUtterance(
        text
      );


    utterance.lang = "en-IN";

    utterance.rate = 0.95;

    utterance.pitch = 1;

    utterance.volume = 1;


    const voices =
      window.speechSynthesis.getVoices();


    const preferredVoice =
      voices.find(
        (voice) =>
          /en-IN/i.test(voice.lang)
      ) ||
      voices.find(
        (voice) =>
          /en-GB|en-US/i.test(voice.lang)
      );


    if (preferredVoice) {

      utterance.voice =
        preferredVoice;

    }


    utterance.onstart = () => {

      setVoiceState("speaking");

    };


    utterance.onend = () => {

      onEnd?.();

    };


    utterance.onerror = () => {

      onEnd?.();

    };


    window.speechSynthesis.speak(
      utterance
    );

  };


  /* =======================================================
     API CALL
  ======================================================= */

  const getAIResponse = async (
    userText
  ) => {

    try {

      const response =
        await fetch(
          "/api/chat",
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",
            },

            body: JSON.stringify({
              message: userText,
            }),
          }
        );


      const data =
        await response.json();


      if (!response.ok) {

        throw new Error(
          data?.message ||
          "AI request failed."
        );

      }


      if (
        !data?.message
      ) {

        throw new Error(
          "AI returned an empty response."
        );

      }


      return data.message;

    } catch (error) {

      console.error(
        "AI API Error:",
        error
      );


      throw error;

    }

  };


  /* =======================================================
     ADD ASSISTANT RESPONSE
  ======================================================= */

  const addAssistantResponse = async (
    userText,
    shouldSpeak = false
  ) => {

    try {

      setIsLoading(true);

      setVoiceState(
        shouldSpeak
          ? "thinking"
          : "idle"
      );


      const response =
        await getAIResponse(
          userText
        );


      setMessages(
        (previousMessages) => [

          ...previousMessages,

          {
            type: "assistant",
            text: response,
          },

        ]
      );


      if (shouldSpeak) {

        speakText(
          response
            .replace(
              /[#*_>`~-]/g,
              ""
            )
            .replace(
              /\[(.*?)\]\(.*?\)/g,
              "$1"
            ),

          () => {

            setVoiceState("idle");

            setVoiceOpen(false);

          }
        );

      } else {

        setVoiceState("idle");

      }

    } catch (error) {

      const errorMessage =
        error?.message ||
        "Something went wrong while connecting to Naichal AI.";


      setMessages(
        (previousMessages) => [

          ...previousMessages,

          {
            type: "assistant",
            text:
              `### Connection Error\n\n` +
              `${errorMessage}\n\n` +
              `The assistant is temporarily unavailable. Please try again in a moment, or email naichalgajera68@gmail.com.`,
          },

        ]
      );


      setVoiceState("idle");

    } finally {

      setIsLoading(false);

    }

  };


  /* =======================================================
     SEND TEXT MESSAGE
  ======================================================= */

  const handleSend = async () => {

    const trimmedMessage =
      message.trim();


    if (
      !trimmedMessage ||
      isLoading
    ) {

      return;

    }


    setMessages(
      (previousMessages) => [

        ...previousMessages,

        {
          type: "user",
          text: trimmedMessage,
        },

      ]
    );


    setMessage("");


    await addAssistantResponse(
      trimmedMessage,
      false
    );

  };


  /* =======================================================
     SUGGESTION
  ======================================================= */

  const handleSuggestion = (
    text
  ) => {

    setMessage(text);

  };


  /* =======================================================
     STOP VOICE MODE
  ======================================================= */

  const stopVoiceMode = () => {

    try {

      recognitionRef
        .current
        ?.stop();

    } catch {
      // Recognition already stopped.
    }


    recognitionRef.current =
      null;


    if (
      typeof window !== "undefined" &&
      window.speechSynthesis
    ) {

      window.speechSynthesis.cancel();

    }


    if (
      greetingTimeoutRef.current
    ) {

      window.clearTimeout(
        greetingTimeoutRef.current
      );

      greetingTimeoutRef.current =
        null;

    }


    setVoiceState("idle");

    setVoiceOpen(false);

  };


  /* =======================================================
     START LISTENING
  ======================================================= */

  const startListening = () => {

    if (
      typeof window === "undefined"
    ) {

      return;

    }


    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;


    if (!SpeechRecognition) {

      setVoiceState(
        "unsupported"
      );

      return;

    }


    try {

      const recognition =
        new SpeechRecognition();


      recognitionRef.current =
        recognition;


      recognition.lang =
        "en-IN";


      recognition.continuous =
        false;


      recognition.interimResults =
        false;


      recognition.maxAlternatives =
        1;


      /* ---------------------------------------------------
         START
      --------------------------------------------------- */

      recognition.onstart = () => {

        setVoiceState(
          "listening"
        );

      };


      /* ---------------------------------------------------
         RESULT
      --------------------------------------------------- */

      recognition.onresult = async (
        event
      ) => {

        const transcript =
          event
            ?.results?.[0]?.[0]
            ?.transcript
            ?.trim();


        if (!transcript) {

          setVoiceState("idle");

          return;

        }


        setMessages(
          (previousMessages) => [

            ...previousMessages,

            {
              type: "user",
              text: transcript,
            },

          ]
        );


        setVoiceState(
          "thinking"
        );


        await addAssistantResponse(
          transcript,
          true
        );

      };


      /* ---------------------------------------------------
         ERROR
      --------------------------------------------------- */

      recognition.onerror = (
        event
      ) => {

        console.error(
          "Speech Recognition Error:",
          event
        );


        if (
          event?.error ===
          "not-allowed"
        ) {

          setVoiceState(
            "unsupported"
          );

          return;

        }


        setVoiceState(
          "idle"
        );

      };


      /* ---------------------------------------------------
         END
      --------------------------------------------------- */

      recognition.onend = () => {

        recognitionRef.current =
          null;

      };


      recognition.start();

    } catch (error) {

      console.error(
        "Voice start error:",
        error
      );


      setVoiceState(
        "idle"
      );

    }

  };


  /* =======================================================
     MIC BUTTON
  ======================================================= */

  const handleMicClick = () => {

    if (voiceOpen) {

      stopVoiceMode();

      return;

    }


    if (!voiceSupported) {

      setVoiceOpen(true);

      setVoiceState(
        "unsupported"
      );

      return;

    }


    setVoiceOpen(true);

    setVoiceState(
      "speaking"
    );


    const greeting =
      "Hello sir, how can I help you?";


    speakText(
      greeting,
      () => {

        greetingTimeoutRef.current =
          window.setTimeout(
            () => {

              startListening();

            },
            300
          );

      }
    );

  };


  /* =======================================================
     KEYBOARD
  ======================================================= */

  const handleKeyDown = (
    event
  ) => {

    if (
      event.key === "Enter" &&
      !event.shiftKey
    ) {

      event.preventDefault();

      handleSend();

    }

  };


  /* =======================================================
     CLEANUP
  ======================================================= */

  useEffect(() => {

    return () => {

      try {

        recognitionRef
          .current
          ?.stop();

      } catch {
        // Recognition already stopped.
      }


      if (
        typeof window !== "undefined" &&
        window.speechSynthesis
      ) {

        window.speechSynthesis.cancel();

      }


      if (
        greetingTimeoutRef.current
      ) {

        window.clearTimeout(
          greetingTimeoutRef.current
        );

      }


      document.body.style.overflow =
        "";

    };

  }, []);


  /* =======================================================
     PRELOADER
  ======================================================= */

  if (showPreloader) {

    return (
      <AIPreloader />
    );

  }


  /* =======================================================
     AI ASSISTANT PAGE
  ======================================================= */

  return (

    <main className="ai-assistant-page">

      {/* ===================================================
          BACKGROUND
      =================================================== */}

      <div className="ai-background-grid" />

      <div
        className="
          ai-background-glow
          ai-glow-one
        "
      />

      <div
        className="
          ai-background-glow
          ai-glow-two
        "
      />


      {/* ===================================================
          HEADER
      =================================================== */}

      <header className="ai-page-header">

        <div className="ai-page-header-left">

          <div className="ai-page-number">
            09
          </div>

          <div className="ai-page-divider">
            •
          </div>

          <div className="ai-page-label">
            AI ASSISTANT
          </div>

        </div>


        <button
          type="button"
          className="ai-back-button"
          onClick={goToPortfolio}
        >
          ← BACK TO PORTFOLIO
        </button>

      </header>


      {/* ===================================================
          MAIN
      =================================================== */}

      <section className="ai-main">

        {/* =================================================
            LEFT INTRO
        ================================================= */}

        <div className="ai-intro">

          <div className="ai-intro-label">
            PERSONAL INTELLIGENCE SYSTEM
          </div>


          <h1 className="ai-main-title">

            <span className="ai-title-white">
              MEET MY
            </span>

            <span className="ai-title-orange">
              AI ASSISTANT
            </span>

          </h1>


          <div className="ai-title-line">
            <span />
          </div>


          <p className="ai-intro-description">
            Naichal AI is your personal
            assistant designed to help you
            explore my work, skills,
            experience and more through
            intelligent conversations.
          </p>


          {/* ===============================================
              SYSTEM INFO
          =============================================== */}

          <div className="ai-system-info">

            <div className="ai-system-header">
              SYSTEM INFO
            </div>


            <div className="ai-system-line">

              <span>
                SYSTEM NAME
              </span>

              <strong>
                NAICHAL AI
              </strong>

            </div>


            <div className="ai-system-line">

              <span>
                VERSION
              </span>

              <strong>
                1.0.0
              </strong>

            </div>


            <div className="ai-system-line">

              <span>
                STATUS
              </span>

              <strong className="ai-online">

                <i />

                ONLINE

              </strong>

            </div>


            <div className="ai-system-line">

              <span>
                MODEL
              </span>

              <strong>
                GPT-5 MINI
              </strong>

            </div>

          </div>

        </div>


        {/* =================================================
            RIGHT CHAT
        ================================================= */}

        <div className="ai-chat-wrapper">

          <div className="ai-chat-panel">


            {/* =============================================
                CHAT HEADER
            ============================================= */}

            <div className="ai-chat-header">

              <div className="ai-chat-title">

                <h2>
                  NAICHAL AI
                </h2>

                <span>
                  PERSONAL PORTFOLIO ASSISTANT
                </span>

              </div>


              <div className="ai-chat-controls">

                <div className="ai-status-pill">

                  <i />

                  ONLINE

                </div>


                <button
                  type="button"
                  className="ai-control-button"
                  aria-label="Expand"
                >
                  ↗
                </button>


                <button
                  type="button"
                  className="ai-control-button"
                  aria-label="Close"
                  onClick={goToPortfolio}
                >
                  ×
                </button>

              </div>

            </div>


            {/* =============================================
                CHAT CONTENT
            ============================================= */}

            <div className="ai-chat-content">


              {/* ===========================================
                  INTRO MESSAGE
              =========================================== */}

              <div className="ai-message ai-message-assistant">

                <div className="ai-avatar">
                  NG
                </div>


                <div className="ai-message-body">

                  <div className="ai-message-bubble">

                    <strong>
                      Hello! 👋
                    </strong>

                    <br />

                    I'm Naichal AI, your personal
                    assistant.

                    <br />

                    Ask me anything about Naichal's
                    projects, skills, experience,
                    certifications and more.

                  </div>


                  <span className="ai-message-time">
                    10:30 AM
                  </span>

                </div>

              </div>


              {/* ===========================================
                  SUGGESTIONS
              =========================================== */}

              <div className="ai-suggestions">

                <div className="ai-suggestions-title">
                  SUGGESTED QUESTIONS
                </div>


                <div className="ai-suggestion-grid">

                  {suggestions.map(
                    (suggestion) => (

                      <button
                        type="button"
                        key={suggestion.text}
                        className="ai-suggestion"
                        onClick={() =>
                          handleSuggestion(
                            suggestion.text
                          )
                        }
                      >

                        <span className="ai-suggestion-icon">
                          {suggestion.icon}
                        </span>

                        <span>
                          {suggestion.text}
                        </span>

                      </button>

                    )
                  )}

                </div>

              </div>


              {/* ===========================================
                  USER / AI MESSAGES
              =========================================== */}

              {messages.map(
                (item, index) => (

                  <div
                    className={`ai-message ${
                      item.type === "assistant"
                        ? "ai-message-assistant"
                        : "ai-message-user"
                    }`}
                    key={`${item.type}-${index}`}
                  >

                    {item.type === "assistant" ? (

                      <>

                        <div className="ai-avatar">
                          NG
                        </div>


                        <div className="ai-message-body">

                          <div className="ai-message-bubble">

                            <ReactMarkdown>
                              {item.text}
                            </ReactMarkdown>

                          </div>


                          <span className="ai-message-time">
                            10:31 AM
                          </span>

                        </div>

                      </>

                    ) : (

                      <div className="ai-user-message-body">

                        <div className="ai-user-message-bubble">
                          {item.text}
                        </div>


                        <span className="ai-message-time">
                          10:31 AM
                          <b>✓✓</b>
                        </span>

                      </div>

                    )}

                  </div>

                )
              )}


              {/* ===========================================
                  THINKING INDICATOR
              =========================================== */}

              {isLoading && (

                <div className="ai-message ai-message-assistant">

                  <div className="ai-avatar">
                    NG
                  </div>


                  <div className="ai-message-body">

                    <div className="ai-message-bubble ai-thinking-bubble">

                      <span className="ai-thinking-text">
                        Naichal AI is thinking
                      </span>

                      <span className="ai-thinking-dots">
                        <i />
                        <i />
                        <i />
                      </span>

                    </div>

                  </div>

                </div>

              )}


              <div
                ref={messagesEndRef}
              />

            </div>


            {/* =============================================
                VOICE ASSISTANT
            ============================================= */}

            {voiceOpen && (

              <div
                className="ai-voice-mode"
                role="dialog"
                aria-label="AI voice assistant"
              >

                <div
                  className="ai-voice-backdrop"
                  onClick={stopVoiceMode}
                />


                <div className="ai-voice-panel">

                  <button
                    type="button"
                    className="ai-voice-close"
                    onClick={stopVoiceMode}
                    aria-label="Close voice assistant"
                  >
                    ×
                  </button>


                  <div className="ai-voice-status-label">

                    {voiceState === "listening"
                      ? "LISTENING"

                      : voiceState === "thinking"
                        ? "ANALYSING"

                        : voiceState === "unsupported"
                          ? "VOICE NOT SUPPORTED"

                          : voiceState === "speaking"
                            ? "SPEAKING"

                            : "NAICHAL AI"}

                  </div>


                  <div
                    className={`ai-voice-blob ai-voice-${voiceState}`}
                  >

                    <AuraBlob

                      speed={0.5}

                      layers={10}

                      stagger={2.3}

                      radius={4}

                      density={0.9}

                      softness={0.01}

                      warp={0.25}

                      warpScale={1.8}

                      gain={2.6}

                      exposure={130}

                      contrast={1}

                      cameraDistance={13}

                      focal={1}

                      hueDrift={1}

                      pulse={
                        voiceState === "listening"
                          ? 0.2
                          : 0.12
                      }

                      pulseRate={
                        voiceState === "listening"
                          ? 0.8
                          : 0.5
                      }

                      grain={0.05}

                      grainSize={1}

                      grainRate={24}

                      color="#ff6f37"

                      midColor="#ff8a52"

                      deepColor="#7a2410"

                      backgroundColor="transparent"

                      opacity={1}

                      cursorInteraction={true}

                      cursorTilt={0.6}

                      paused={false}

                      adaptiveQuality={true}

                      targetFps={60}

                      dpr={1.5}

                    />

                  </div>


                  <div className="ai-voice-message">

                    {voiceState === "listening"

                      ? "I'm listening... tell me what you need."

                      : voiceState === "thinking"

                        ? "Processing your request..."

                        : voiceState === "unsupported"

                          ? "Voice input is not supported or permission was denied."

                          : voiceState === "speaking"

                            ? "Naichal AI is speaking..."

                            : "Hello sir, how can I help you?"}

                  </div>


                  {voiceState === "unsupported" && (

                    <button
                      type="button"
                      className="ai-voice-fallback"
                      onClick={stopVoiceMode}
                    >
                      USE TEXT CHAT
                    </button>

                  )}

                </div>

              </div>

            )}


            {/* =============================================
                INPUT
            ============================================= */}

            <div className="ai-chat-input-area">

              <div className="ai-input-wrapper">

                <textarea
                  value={message}
                  onChange={(event) =>
                    setMessage(
                      event.target.value
                    )
                  }
                  onKeyDown={handleKeyDown}
                  placeholder="Ask something about Naichal..."
                  rows="1"
                  disabled={isLoading}
                />


                {/* =========================================
                    MIC
                ========================================= */}

                <button
                  type="button"
                  className={`ai-mic-button ${
                    voiceOpen
                      ? "is-active"
                      : ""
                  }`}
                  onClick={handleMicClick}
                  aria-label={
                    voiceOpen
                      ? "Close voice assistant"
                      : "Open voice assistant"
                  }
                  title={
                    voiceOpen
                      ? "Close voice assistant"
                      : "Voice assistant"
                  }
                >

                  {voiceOpen ? (

                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >

                      <path
                        d="M6 6L18 18"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />

                      <path
                        d="M18 6L6 18"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />

                    </svg>

                  ) : (

                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >

                      <rect
                        x="9"
                        y="3"
                        width="6"
                        height="11"
                        rx="3"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      />


                      <path
                        d="M5.5 11.5C5.5 15.09 8.41 18 12 18C15.59 18 18.5 15.09 18.5 11.5"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />


                      <path
                        d="M12 18V21"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />


                      <path
                        d="M9 21H15"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />

                    </svg>

                  )}

                </button>


                {/* =========================================
                    SEND
                ========================================= */}

                <button
                  type="button"
                  className="ai-send-button"
                  onClick={handleSend}
                  aria-label="Send message"
                  disabled={
                    isLoading ||
                    !message.trim()
                  }
                >
                  ↗
                </button>

              </div>


              <div className="ai-disclaimer">

                <span>
                  ●
                </span>

                AI responses are based on
                portfolio data and may not
                always be 100% accurate.

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ===================================================
          FOOTER
      =================================================== */}

      <footer className="ai-page-footer">

        <span>
          NAICHAL / 2026
        </span>

        <span>
          BUILD WITH PURPOSE · LEAVE WITH IMPACT
        </span>

        <span>
          AI SYSTEM · ONLINE
        </span>

      </footer>

    </main>

  );
}


export default AIAssistant;