import { useState } from "react";
import {
  ArrowRight,
  Sparkles,
  Moon,
  UserPlus,
  MessageCircle,
  Users,
  Crown,
  Check,
  X,
  Share2,
  TrendingUp,
  CalendarDays,
  Lock,
} from "lucide-react";

import "./App.css";

function App() {
  const [screen, setScreen] = useState("landing");
  const [selectedPrediction, setSelectedPrediction] = useState(null);
  const [reflection, setReflection] = useState(null);
  const [reflectionText, setReflectionText] = useState("");

  const goTo = (nextScreen) => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

    setScreen(nextScreen);
  };

  const predictions = [
    {
      id: "conversation",
      title: "An important conversation",
      icon: MessageCircle,
    },
    {
      id: "message",
      title: "An unexpected message",
      icon: Sparkles,
    },
    {
      id: "connection",
      title: "A new connection",
      icon: Users,
    },
  ];

  const reflectionOptions = [
    {
      id: "exact",
      title: "Exactly",
      subtitle: "It happened just like the moment suggested.",
      icon: Check,
    },
    {
      id: "similar",
      title: "Something similar",
      subtitle: "The day unfolded in a different but familiar way.",
      icon: Sparkles,
    },
    {
      id: "not-really",
      title: "Not really",
      subtitle: "Nothing much matched today's moment.",
      icon: X,
    },
  ];

  return (
    <main className="app">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <div className="stars stars-one" />
      <div className="stars stars-two" />

      {/* NAVIGATION */}

      <nav className="navbar">
        <button
          className="brand brand-button"
          onClick={() => goTo("landing")}
        >
          <div className="brand-mark">
            <Moon size={17} strokeWidth={2} />
          </div>

          <span>AstroLoop</span>
        </button>

        {screen !== "landing" && (
          <div className="nav-status">
            <span className="status-dot" />
            Today's journey
          </div>
        )}
      </nav>

      {/* ================================
          SCREEN 1 — LANDING
      ================================= */}

      {screen === "landing" && (
        <section className="hero-section">
          <div className="hero-content">
            <div className="eyebrow">
              <Sparkles size={15} />
              A new way to experience astrology
            </div>

            <h1>
              Your day.
              <br />
              <span>Your stars.</span>
              <br />
              Your story.
            </h1>

            <p className="hero-description">
              Turn astrology from something you read into
              something you experience — one meaningful moment
              at a time.
            </p>

            <button
              className="primary-button"
              onClick={() => goTo("moment")}
            >
              Start Today's Astro Moment
              <ArrowRight size={18} />
            </button>

            <div className="hero-note">
              <Sparkles size={14} />
              A personalized daily ritual
            </div>
          </div>

          <div className="hero-orbit">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="orbit orbit-three" />

            <div className="cosmic-core">
              <div className="core-glow" />
              <Moon size={42} strokeWidth={1.2} />
            </div>

            <div className="floating-card card-top">
              <Sparkles size={14} />

              <span>Today's theme</span>

              <strong>Unexpected Connection</strong>
            </div>

            <div className="floating-card card-bottom">
              <div className="mini-dot" />

              <span>Your journey is growing</span>
            </div>
          </div>
        </section>
      )}

      {/* ================================
          SCREEN 2 — ASTRO MOMENT
      ================================= */}

      {screen === "moment" && (
        <section className="moment-section">
          <JourneyHeader step={1} />

          <div className="moment-card">
            <div className="moment-icon">
              <Moon size={26} />
            </div>

            <span className="moment-label">
              A signal for your day
            </span>

            <h2>
              Something unexpected may happen through
              communication today.
            </h2>

            <p className="moment-question">
              What do you think it will be?
            </p>

            <div className="prediction-list">
              {predictions.map((prediction) => {
                const Icon = prediction.icon;

                return (
                  <button
                    key={prediction.id}
                    className={`prediction-option ${
                      selectedPrediction === prediction.id
                        ? "selected"
                        : ""
                    }`}
                    onClick={() =>
                      setSelectedPrediction(prediction.id)
                    }
                  >
                    <div className="prediction-icon">
                      <Icon size={18} />
                    </div>

                    <span>{prediction.title}</span>

                    <div className="selection-indicator">
                      {selectedPrediction === prediction.id && (
                        <span />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            <button
              className="primary-button full-width"
              disabled={!selectedPrediction}
              onClick={() => goTo("reveal")}
            >
              Reveal My Prediction
              <ArrowRight size={18} />
            </button>

            <p className="privacy-note">
              Your moment is personal to your journey.
            </p>
          </div>
        </section>
      )}

      {/* ================================
          SCREEN 3 — REVEAL
      ================================= */}

      {screen === "reveal" && (
        <section className="moment-section">
          <JourneyHeader step={2} />

          <div className="moment-card reveal-state">
            <div className="reveal-symbol">
              <Sparkles size={30} />
            </div>

            <span className="moment-label">
              Today's cosmic theme
            </span>

            <h2>Unexpected Connection</h2>

            <p>
              Stay open to conversations that arrive when you
              least expect them. Sometimes a small interaction
              can become the most memorable part of your day.
            </p>

            <div className="challenge-card">
              <span>Today's Astro Challenge</span>

              <strong>
                Start one conversation you've been postponing.
              </strong>
            </div>

            <button
              className="primary-button full-width"
              onClick={() => goTo("reflection")}
            >
              I'll Check Back Tonight
              <ArrowRight size={18} />
            </button>
          </div>
        </section>
      )}

      {/* ================================
          SCREEN 4 — EVENING REFLECTION
      ================================= */}

      {screen === "reflection" && (
        <section className="moment-section">
          <JourneyHeader step={3} />

          <div className="moment-card">
            <div className="reflection-intro">
              <div className="moment-icon">
                <Moon size={26} />
              </div>

              <span className="moment-label">
                Evening reflection
              </span>

              <h2>
                How did your Astro Moment unfold?
              </h2>

              <div className="morning-prediction">
                <span>This morning you predicted</span>

                <strong>Unexpected Connection</strong>
              </div>
            </div>

            <p className="moment-question">
              What happened today?
            </p>

            <div className="prediction-list">
              {reflectionOptions.map((option) => {
                const Icon = option.icon;

                return (
                  <button
                    key={option.id}
                    className={`reflection-option ${
                      reflection === option.id
                        ? "selected"
                        : ""
                    }`}
                    onClick={() =>
                      setReflection(option.id)
                    }
                  >
                    <div className="prediction-icon">
                      <Icon size={18} />
                    </div>

                    <div className="reflection-copy">
                      <strong>{option.title}</strong>

                      <span>{option.subtitle}</span>
                    </div>

                    <div className="selection-indicator">
                      {reflection === option.id && (
                        <span />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            <label className="reflection-label">
              <span>Tell us what happened</span>

              <small>Optional</small>
            </label>

            <textarea
              className="reflection-input"
              value={reflectionText}
              onChange={(event) =>
                setReflectionText(event.target.value)
              }
              placeholder="Something unexpected happened..."
              rows={4}
            />

            <button
              className="primary-button full-width"
              disabled={!reflection}
              onClick={() => goTo("memory")}
            >
              Save My Reflection
              <ArrowRight size={18} />
            </button>

            <p className="privacy-note">
              Your reflections help build your personal Astro
              Memory.
            </p>
          </div>
        </section>
      )}

      {/* ================================
          SCREEN 5 — ASTRO MEMORY
      ================================= */}

      {screen === "memory" && (
        <section className="memory-section">
          <JourneyHeader step={3} />

          <div className="memory-heading">
            <span className="moment-label">
              Your Astro Memory
            </span>

            <h2>
              Your moments are
              <br />
              becoming a story.
            </h2>

            <p>
              The more you reflect, the more AstroLoop helps you
              discover patterns in your journey.
            </p>
          </div>

          <div className="memory-summary">
            <div className="summary-item">
              <div className="summary-icon">
                <CalendarDays size={18} />
              </div>

              <div>
                <strong>12</strong>
                <span>Moments</span>
              </div>
            </div>

            <div className="summary-divider" />

            <div className="summary-item">
              <div className="summary-icon">
                <TrendingUp size={18} />
              </div>

              <div>
                <strong>78%</strong>
                <span>Reflected</span>
              </div>
            </div>

            <div className="summary-divider" />

            <div className="summary-item">
              <div className="summary-icon">
                <Sparkles size={18} />
              </div>

              <div>
                <strong>3</strong>
                <span>Patterns</span>
              </div>
            </div>
          </div>

          <div className="pattern-card">
            <div className="pattern-header">
              <div>
                <span>Emerging pattern</span>

                <h3>Unexpected connections</h3>
              </div>

              <div className="pattern-badge">
                <Sparkles size={14} />
                New
              </div>
            </div>

            <p>
              Your recent Astro Moments often connect with
              conversations, new people, and unexpected
              interactions.
            </p>

            <div className="pattern-bar">
              <div className="pattern-progress" />
            </div>

            <div className="pattern-footer">
              <span>Relationship moments</span>

              <strong>42%</strong>
            </div>
          </div>

          <div className="journey-section">
            <div className="section-heading">
              <div>
                <span>What your journey is showing</span>

                <h3>Your strongest themes</h3>
              </div>

              <span className="small-muted">
                Last 30 days
              </span>
            </div>

            <div className="theme-list">
              <div className="theme-row">
                <div className="theme-info">
                  <div className="theme-dot relationship" />
                  <span>Relationships</span>
                </div>

                <strong>42%</strong>
              </div>

              <div className="theme-track">
                <div
                  className="theme-fill"
                  style={{ width: "42%" }}
                />
              </div>

              <div className="theme-row">
                <div className="theme-info">
                  <div className="theme-dot career" />
                  <span>Career & purpose</span>
                </div>

                <strong>31%</strong>
              </div>

              <div className="theme-track">
                <div
                  className="theme-fill"
                  style={{ width: "31%" }}
                />
              </div>

              <div className="theme-row">
                <div className="theme-info">
                  <div className="theme-dot growth" />
                  <span>Personal growth</span>
                </div>

                <strong>27%</strong>
              </div>

              <div className="theme-track">
                <div
                  className="theme-fill"
                  style={{ width: "27%" }}
                />
              </div>
            </div>
          </div>

          <div className="memory-premium">
            <div className="premium-icon">
              <Lock size={18} />
            </div>

            <div className="premium-copy">
              <span>Your journey has more to reveal</span>

              <strong>
                Unlock deeper patterns from your Astro Memory.
              </strong>
            </div>

            <button
  className="premium-arrow"
  onClick={() => goTo("premium")}
>
  <ArrowRight size={17} />
</button>
          </div>

          <button
  className="text-button"
  onClick={() => goTo("share")}
>
  Share today's Astro Moment
  <Share2 size={15} />
</button>
        </section>
      )}

      {/* ================================
    SCREEN 6 — SHARE
================================= */}

{screen === "share" && (
  <section className="share-section">
    <JourneyHeader step={3} />

    <div className="share-heading">
      <span className="moment-label">
        Your Astro Moment
      </span>

      <h2>
        A moment worth
        <br />
        sharing.
      </h2>

      <p>
        Share the experience, not just the prediction.
      </p>
    </div>

    {/* SHARE CARD */}

    <div className="share-card">
      <div className="share-card-stars" />

      <div className="share-card-top">
        <div className="share-brand">
          <div className="brand-mark">
            <Moon size={14} />
          </div>

          <span>AstroLoop</span>
        </div>

        <Sparkles size={16} />
      </div>

      <div className="share-card-content">
        <span>MY ASTRO MOMENT</span>

        <h3>Unexpected Connection</h3>

        <p>
          Something meaningful may arrive through a
          conversation today.
        </p>

        <div className="share-challenge">
          <span>Today's challenge</span>

          <strong>
            Start one conversation you've been postponing.
          </strong>
        </div>
      </div>

      <div className="share-card-footer">
        <span>Discover your moment</span>

        <span>astrol oop</span>
      </div>
    </div>

    {/* ACTIONS */}

    <div className="share-actions">
      <button
        className="primary-button full-width"
        onClick={() => {
          navigator.clipboard?.writeText(
            "My Astro Moment: Unexpected Connection ✨"
          );

          alert("Astro Moment copied to your clipboard!");
        }}
      >
        <Share2 size={17} />
        Share My Astro Moment
      </button>

      <button
  className="secondary-button full-width"
  onClick={() => goTo("challenge")}
>
  Challenge a Friend
  <UserPlus size={17} />
</button>
    </div>

    <p className="share-note">
      Your personal reflections stay private.
    </p>
  </section>
)}

{/* ================================
    SCREEN 7 — FRIEND CHALLENGE
================================= */}

{screen === "challenge" && (
  <section className="challenge-section">
    <JourneyHeader step={3} />

    <div className="challenge-heading">
      <span className="moment-label">
        Friend Challenge
      </span>

      <h2>
        Let someone
        <br />
        predict with you.
      </h2>

      <p>
        Send your Astro Moment to a friend and see if their
        prediction matches yours.
      </p>
    </div>

    {/* Challenge preview */}

    <div className="friend-challenge-card">
      <div className="challenge-card-glow" />

      <div className="friend-card-top">
        <div className="friend-avatar">
          <Users size={18} />
        </div>

        <div>
          <span>ASTROLOOP CHALLENGE</span>

          <strong>Someone invited you.</strong>
        </div>
      </div>

      <div className="friend-question">
        <span>What do you think happens next?</span>

        <h3>
          An unexpected
          <br />
          connection.
        </h3>
      </div>

      <div className="friend-options">
        <button className="friend-option">
          <span>01</span>
          An important conversation
        </button>

        <button className="friend-option">
          <span>02</span>
          An unexpected message
        </button>

        <button className="friend-option">
          <span>03</span>
          A new connection
        </button>
      </div>
    </div>

    {/* Invite */}

    <div className="invite-box">
      <div className="invite-icon">
        <UserPlus size={18} />
      </div>

      <div className="invite-copy">
        <span>YOUR FRIEND</span>

        <strong>
          Invite someone to make today's moment together.
        </strong>
      </div>
    </div>

    <button
      className="primary-button full-width"
      onClick={() => {
        navigator.clipboard?.writeText(
          "I just got an Astro Moment. Predict what happens next with me ✨"
        );

        alert("Challenge link copied!");
      }}
    >
      <UserPlus size={17} />
      Create Friend Challenge
    </button>

    <button
      className="text-button"
      onClick={() => goTo("premium")}
    >
      See what AstroLoop can unlock
      <ArrowRight size={15} />
    </button>
  </section>
)}

{/* ================================
    SCREEN 8 — PREMIUM
================================= */}

{screen === "premium" && (
  <section className="premium-section">
    <JourneyHeader step={3} />

    <div className="premium-heading">
      <div className="premium-crown">
        <Crown size={20} />
      </div>

      <span className="moment-label">
        AstroLoop Plus
      </span>

      <h2>
        See the story
        <br />
        behind your moments.
      </h2>

      <p>
        Your Astro Memory becomes more powerful as your
        journey grows.
      </p>
    </div>

    <div className="premium-features">
      <PremiumFeature
        icon={<Sparkles size={18} />}
        title="Deeper Pattern Insights"
        description="Discover recurring themes across your relationships, choices and experiences."
      />

      <PremiumFeature
        icon={<TrendingUp size={18} />}
        title="30-Day Journey Analysis"
        description="See how your emotional and personal themes evolve over time."
      />

      <PremiumFeature
        icon={<Users size={18} />}
        title="Relationship Patterns"
        description="Understand the moments and connections that keep appearing in your journey."
      />

      <PremiumFeature
        icon={<CalendarDays size={18} />}
        title="Unlimited Astro Memory"
        description="Keep your reflections and discoveries together in one evolving story."
      />
    </div>

    <div className="premium-plan">
      <div>
        <span>ASTROLOOP PLUS</span>

        <h3>
          ₹99
          <small>/month</small>
        </h3>
      </div>

      <div className="premium-plan-badge">
        7-day free trial
      </div>
    </div>

    <button
      className="premium-cta"
      onClick={() =>
        alert("Premium trial activated for the prototype!")
      }
    >
      <Crown size={17} />
      Start 7-Day Free Trial
      <ArrowRight size={17} />
    </button>

    <p className="premium-disclaimer">
      Cancel anytime · No commitment
    </p>

    <button
      className="text-button"
      onClick={() => goTo("memory")}
    >
      Continue with AstroLoop Free
      <ArrowRight size={15} />
    </button>
  </section>
)}
    </main>
  );
}

/* =================================
   JOURNEY HEADER
================================= */

function JourneyHeader({ step }) {
  return (
    <div className="moment-header">
      <div className="eyebrow">
        <Sparkles size={15} />
        Today's Astro Moment
      </div>

      <div className="progress">
        <span className={step >= 1 ? "active" : ""} />
        <span className={step >= 2 ? "active" : ""} />
        <span className={step >= 3 ? "active" : ""} />
      </div>
    </div>
  );
}

function PremiumFeature({
  icon,
  title,
  description,
}) {
  return (
    <div className="premium-feature">
      <div className="premium-feature-icon">
        {icon}
      </div>

      <div className="premium-feature-copy">
        <strong>{title}</strong>

        <span>{description}</span>
      </div>

      <Check
        className="premium-check"
        size={16}
      />
    </div>
  );
}
export default App;