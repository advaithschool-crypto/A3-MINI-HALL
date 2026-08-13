import "./App.css";

import heroInterior from "./assets/hero-interior.png";
import hallExterior from "./assets/hall-exterior.png";
import hallInterior from "./assets/hall-interior.jpg";
import hallInterior2 from "./assets/hall-interior-2.jpg";
import hallInteriorProfessional from "./assets/hall-interior-professional.png";
import hallBack from "./assets/hall-back.jpg";
import hallSeating from "./assets/hall-seating.png";
import hallSeating2 from "./assets/hall-seating-2.jpg";
import hallStage1 from "./assets/hall-stage-1.jpg";
import hallStage2 from "./assets/hall-stage-2.jpg";

function App() {
  return (
    <div className="app">

      {/* ================= NAVIGATION ================= */}

      <nav className="navbar">

        <div className="logo">
          <span>A³</span>

          <div>
            <strong>Mini Hall</strong>
            <small>Kolathur, Chennai</small>
          </div>
        </div>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#facilities">Facilities</a>
          <a href="#gallery">Gallery</a>
          <a href="#contact">Contact</a>
        </div>

        <a
          className="nav-button"
          href="tel:9841390903"
        >
          Call Now
        </a>

      </nav>


      {/* ================= HERO / HOME ================= */}

      <section className="hero">

        <div className="hero-content">

          <p className="eyebrow">
            A/C MINI HALL • KOLATHUR
          </p>

          <h1>
            Your Moments.
            <br />
            <span>Our Space.</span>
          </h1>

          <p className="hero-text">
            A comfortable and convenient venue for birthdays,
            betrothals and special events in Kolathur, Chennai.
          </p>

          <div className="hero-buttons">

            <a
              href="#contact"
              className="primary-button"
            >
              Enquire for Booking
            </a>

            <a
              href="https://maps.app.goo.gl/hvj7MTgqkZNwuao3A"
              target="_blank"
              rel="noreferrer"
              className="secondary-button"
            >
              View Location
            </a>

          </div>

        </div>


        {/* HERO IMAGE */}

        <div className="hero-image-card">

          <img
            src={heroInterior}
            alt="A3 Mini Hall Interior"
          />

          {/* Text over image */}

          <div className="hero-image-overlay">

            <div className="hero-brand">
              A³
            </div>

            <h2>
              Mini Hall
            </h2>

            <div className="hero-divider"></div>

            <p>
              Air Conditioned • Up to 150 Guests
            </p>

          </div>

        </div>

      </section>


      {/* ================= QUICK INFORMATION ================= */}

      <section className="quick-info">

        <div>
          <span>150</span>
          <p>Guest Capacity</p>
        </div>

        <div>
          <span>A/C</span>
          <p>Air Conditioned</p>
        </div>

        <div>
          <span>15</span>
          <p>Car Parking</p>
        </div>

        <div>
          <span>24/7</span>
          <p>Power Backup</p>
        </div>

      </section>


      {/* ================= ABOUT ================= */}

      <section
        className="section"
        id="about"
      >

        <div className="section-heading">

          <p className="eyebrow">
            ABOUT A³
          </p>

          <h2>
            A space for celebrations that matter.
          </h2>

        </div>

        <p className="about-text">
          A³ Mini Hall is an air-conditioned event space in
          Kolathur, Chennai, designed for intimate celebrations
          and gatherings of up to 150 guests.
        </p>

      </section>


      {/* ================= FACILITIES ================= */}

      <section
        className="section facilities-section"
        id="facilities"
      >

        <div className="section-heading">

          <p className="eyebrow">
            FACILITIES
          </p>

          <h2>
            Everything you need for your event.
          </h2>

        </div>


        <div className="facility-grid">

          <div className="facility-card">

            <div className="facility-icon">
              ❄
            </div>

            <h3>
              Air Conditioned
            </h3>

            <p>
              Comfortable A/C hall for your guests.
            </p>

          </div>


          <div className="facility-card">

            <div className="facility-icon">
              🚗
            </div>

            <h3>
              Parking
            </h3>

            <p>
              Space for approximately 15 cars.
            </p>

          </div>


          <div className="facility-card">

            <div className="facility-icon">
              🎵
            </div>

            <h3>
              DJ Facility
            </h3>

            <p>
              DJ arrangements available through our facility.
            </p>

          </div>


          <div className="facility-card">

            <div className="facility-icon">
              🚿
            </div>

            <h3>
              Private Room
            </h3>

            <p>
              A room near the stage with an attached restroom.
            </p>

          </div>


          <div className="facility-card">

            <div className="facility-icon">
              ⚡
            </div>

            <h3>
              Power Backup
            </h3>

            <p>
              Electricity backup available for uninterrupted events.
            </p>

          </div>


          <div className="facility-card">

            <div className="facility-icon">
              🍽
            </div>

            <h3>
              Catering
            </h3>

            <p>
              Arrange your own caterer or choose our catering option.
            </p>

          </div>

        </div>

      </section>


      {/* ================= EVENTS ================= */}

      <section className="events-section">

        <div className="section-heading">

          <p className="eyebrow">
            PERFECT FOR
          </p>

          <h2>
            Celebrate your special occasions.
          </h2>

        </div>


        <div className="event-list">

          <span>
            Birthday Parties
          </span>

          <span>
            Betrothal Functions
          </span>

          <span>
            Family Events
          </span>

          <span>
            Private Celebrations
          </span>

        </div>

      </section>


      {/* ================= GALLERY ================= */}

      <section
        className="section"
        id="gallery"
      >

        <div className="section-heading">

          <p className="eyebrow">
            OUR SPACE
          </p>

          <h2>
            Take a look around.
          </h2>

        </div>


        <div className="gallery-grid">

          <div className="gallery-item large">
            <img
              src={hallExterior}
              alt="A3 Mini Hall Exterior"
            />
          </div>

          <div className="gallery-item">
            <img
              src={hallInteriorProfessional}
              alt="A3 Mini Hall Interior"
            />
          </div>

          <div className="gallery-item">
            <img
              src={hallInterior}
              alt="A3 Mini Hall Interior"
            />
          </div>

          <div className="gallery-item">
            <img
              src={hallInterior2}
              alt="A3 Mini Hall Interior"
            />
          </div>

          <div className="gallery-item">
            <img
              src={hallSeating}
              alt="A3 Mini Hall Seating"
            />
          </div>

          <div className="gallery-item">
            <img
              src={hallSeating2}
              alt="A3 Mini Hall Seating"
            />
          </div>

          <div className="gallery-item">
            <img
              src={hallStage1}
              alt="A3 Mini Hall Stage"
            />
          </div>

          <div className="gallery-item">
            <img
              src={hallStage2}
              alt="A3 Mini Hall Stage"
            />
          </div>

          <div className="gallery-item">
            <img
              src={hallBack}
              alt="A3 Mini Hall"
            />
          </div>

        </div>

      </section>


      {/* ================= CONTACT ================= */}

      <section
        className="contact-section"
        id="contact"
      >

        <div>

          <p className="eyebrow">
            BOOK YOUR EVENT
          </p>

          <h2>
            Let's make your
            <br />
            occasion special.
          </h2>

          <p>
            Call or WhatsApp us to enquire about availability
            and bookings.
          </p>

        </div>


        <div className="contact-buttons">

          <a href="tel:9841390903">
            📞 98413 90903
          </a>

          <a
            href="https://wa.me/919841390903"
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp Us
          </a>

        </div>

      </section>


      {/* ================= FOOTER ================= */}

      <footer>

        <div className="footer-logo">
          <strong>A³</strong> Mini Hall
        </div>

        <p>
          46FF+8MJ, Velavan Nagar, Kolathur,
          Chennai, Tamil Nadu 600099
        </p>


        <div className="footer-links">

          <a href="tel:9841390903">
            98413 90903
          </a>

          <a href="tel:9444453554">
            94444 53554
          </a>

          <a href="tel:8754545159">
            87545 45159
          </a>

        </div>


        <p className="copyright">
          © 2026 A³ Mini Hall. All rights reserved.
        </p>

      </footer>

    </div>
  );
}

export default App;