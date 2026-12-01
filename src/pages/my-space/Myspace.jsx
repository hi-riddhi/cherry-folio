
import './MySpace.css';

function MySpace() {
  return (
    <main className="hero">

      {/* ==================================
          SECTION 1: INTRODUCTION / HERO
          ================================== */}

      <section className="hero-content">

        <h1 className="hero-heading">
          <span className="hero-line hero-line--intro">
            hey, this is <em>[YOUR NAME]</em>
          </span>

          <span className="hero-line">
            welcome to my space on
          </span>

          <span className="hero-line">
            the internet
          </span>
        </h1>

        <div className="hero-visual">
          {/* ADD YOUR DECORATIVE HERO IMAGE HERE */}
          <span>IMAGE PLACEHOLDER</span>
        </div>

        <p className="hero-description">
          {/* ADD YOUR INTRODUCTION TEXT HERE */}
          [YOUR INTRODUCTION PLACEHOLDER]
        </p>

      </section>


      {/* ==================================
          SECTION 2: WALL OF FAME
          ================================== */}

      <section className="wall-of-fame">

        <div className="wall-heading">
          <h2>wall of fame</h2>

          {/* ADD YOUR WALL OF FAME SUBTITLE HERE */}
          <p>[SECTION DESCRIPTION PLACEHOLDER]</p>
        </div>

        <div className="fame-grid">

          {/* 
            WALL OF FAME ITEM 1
            Add image, title and description here.
          */}
          <div className="fame-item">
            <div className="fame-image">
              IMAGE 01
            </div>
            <p>[ITEM TITLE]</p>
          </div>

          {/* WALL OF FAME ITEM 2 */}
          <div className="fame-item">
            <div className="fame-image">
              IMAGE 02
            </div>
            <p>[ITEM TITLE]</p>
          </div>

          {/* WALL OF FAME ITEM 3 */}
          <div className="fame-item">
            <div className="fame-image">
              IMAGE 03
            </div>
            <p>[ITEM TITLE]</p>
          </div>

          {/* WALL OF FAME ITEM 4 */}
          <div className="fame-item">
            <div className="fame-image">
              IMAGE 04
            </div>
            <p>[ITEM TITLE]</p>
          </div>

          {/* WALL OF FAME ITEM 5 */}
          <div className="fame-item">
            <div className="fame-image">
              IMAGE 05
            </div>
            <p>[ITEM TITLE]</p>
          </div>

          {/* WALL OF FAME ITEM 6 */}
          <div className="fame-item">
            <div className="fame-image">
              IMAGE 06
            </div>
            <p>[ITEM TITLE]</p>
          </div>

          {/* WALL OF FAME ITEM 7 */}
          <div className="fame-item">
            <div className="fame-image">
              IMAGE 07
            </div>
            <p>[ITEM TITLE]</p>
          </div>

          {/* WALL OF FAME ITEM 8 */}
          <div className="fame-item">
            <div className="fame-image">
              IMAGE 08
            </div>
            <p>[ITEM TITLE]</p>
          </div>

          {/* WALL OF FAME ITEM 9 */}
          <div className="fame-item">
            <div className="fame-image">
              IMAGE 09
            </div>
            <p>[ITEM TITLE]</p>
          </div>

          {/* WALL OF FAME ITEM 10 */}
          <div className="fame-item">
            <div className="fame-image">
              IMAGE 10
            </div>
            <p>[ITEM TITLE]</p>
          </div>

        </div>
      </section>

      {/* =====================================
          SECTION 3: CONTACT / SOCIAL LINKS
          ===================================== */}

      <section className="contact-section">

        {/* CHANGE THIS HEADING HERE */}
        <h2>interested? drop a hi!</h2>

        <div className="social-links">

          {/* LINKEDIN: Replace YOUR-USERNAME with your LinkedIn username */}
          <a
            href="https://www.linkedin.com/in/YOUR-USERNAME/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="social-link"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20.45 2H3.55C2.7 2 2 2.7 2 3.55v16.9c0 .85.7 1.55 1.55 1.55h16.9c.85 0 1.55-.7 1.55-1.55V3.55C22 2.7 21.3 2 20.45 2ZM8 19H5V9h3v10ZM6.5 7.7A1.75 1.75 0 1 1 6.5 4.2a1.75 1.75 0 0 1 0 3.5ZM19 19h-3v-4.9c0-1.17-.02-2.68-1.63-2.68-1.63 0-1.88 1.27-1.88 2.59V19h-3V9h2.88v1.37h.04c.4-.76 1.38-1.57 2.84-1.57 3.04 0 3.75 2 3.75 4.6V19Z" />
            </svg>
          </a>

          {/* GITHUB: Replace YOUR-USERNAME with your GitHub username */}
          <a
            href="https://github.com/YOUR-USERNAME"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="social-link"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.32-3.76-1.32-.5-1.3-1.23-1.64-1.23-1.64-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.93.1-.72.39-1.21.7-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.12-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.61 5.23-5.1 5.51.4.35.76 1.03.76 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
            </svg>
          </a>

          {/* EMAIL: Replace with your actual email address */}
          <a
            href="mailto:YOUR-EMAIL@example.com"
            aria-label="Email"
            className="social-link"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm-.4 4.25-7.1 5.08a.85.85 0 0 1-1 0L4.4 8.25a.85.85 0 1 1 1-1.4l6.6 4.72 6.6-4.72a.85.85 0 1 1 1 1.4Z" />
            </svg>
          </a>

          {/* X: Replace YOUR-USERNAME with your X username */}
          <a
            href="https://x.com/YOUR-USERNAME"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="X"
            className="social-link"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M18.9 2H22l-6.78 7.75L23.2 22h-6.25l-4.9-7.44L5.54 22H2.4l7.25-8.29L1.8 2h6.4l4.43 6.78L18.9 2Zm-1.1 18h1.73L7.27 3.9H5.4L17.8 20Z" />
            </svg>
          </a>

        </div>

      </section>

    </main>
  );
}

export default MySpace;
