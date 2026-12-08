import { useState } from "react";
import "./HomePage.css";

const assetPath = "/assets";

type Stay = {
  name: string;
  area: string;
  rating: string;
  image: string;
};

const stays: Stay[] = [
  { name: "Gangnam Modern Stay", area: "Gangnam-gu, Seoul", rating: "4.9 (124)", image: "stay-gangnam.png" },
  { name: "Itaewon Cozy House", area: "Yongsan-gu, Seoul", rating: "4.8 (98)", image: "stay-itaewon.png" },
  { name: "Namsan View Apartment", area: "Yongsan-gu, Seoul", rating: "4.9 (210)", image: "stay-namsan.png" },
  { name: "Hongdae Studio", area: "Mapo-gu, Seoul", rating: "4.7 (87)", image: "stay-hongdae.png" },
];

const reservations = [
  { name: "Cozy House, Seoul", dates: "Dec 15 – 20, 2024", image: "reservation-cozy.png" },
  { name: "Ocean View Villa", dates: "Dec 18 – 22, 2024", image: "reservation-ocean.png" },
  { name: "City Center Apartment", dates: "Dec 20 – 25, 2024", image: "reservation-city.png" },
];

function AirbnbLogo() {
  return (
    <a className="brand" href="/" aria-label="Airbnb home">
      <img className="logo-icon" src="/assets/airbnb-logo.png" alt="Airbnb" />
    </a>
  );
}

function StayCard({ stay, saved, onSave }: { stay: Stay; saved: boolean; onSave: () => void }) {
  return (
    <article className="stay-card" onClick={() => { window.location.href = "/listing"; }} style={{ cursor: "pointer" }}>
      <div className="stay-image-wrapper">
        <img src={`${assetPath}/${stay.image}`} alt={stay.name} className="stay-image" />
        <button
          className={`heart-button ${saved ? "saved" : ""}`}
          onClick={(e) => { e.stopPropagation(); onSave(); }}
          aria-label={saved ? `Remove ${stay.name} from saved homes` : `Save ${stay.name}`}
          aria-pressed={saved}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" stroke="white" strokeWidth="2" fill={saved ? "#FF385C" : "rgba(0,0,0,0.5)"} />
          </svg>
        </button>
      </div>
      <div className="stay-info">
        <h3>{stay.name}</h3>
        <p className="stay-location">{stay.area}</p>
        <span className="stay-rating">★ {stay.rating}</span>
      </div>
    </article>
  );
}

function ReservationCard({ reservation }: { reservation: typeof reservations[0] }) {
  return (
    <article className="reservation-card" onClick={() => { window.location.href = "/listing"; }} style={{ cursor: "pointer" }}>
      <div className="reservation-image-wrapper">
        <img src={`${assetPath}/${reservation.image}`} alt={reservation.name} className="reservation-image" />
      </div>
      <div className="reservation-info">
        <span className="upcoming-badge">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <circle cx="6" cy="6" r="5" fill="#2E7D32"/>
          </svg>
          Upcoming
        </span>
        <h3>{reservation.name}</h3>
        <p>{reservation.dates}</p>
      </div>
    </article>
  );
}

function SearchPanel() {
  const [activeTab, setActiveTab] = useState("Find a stay");
  const [destination, setDestination] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("Add guests");

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    document.querySelector("#stays")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="search-panel" aria-label="Trip search">
      <div className="search-tabs" role="tablist">
        {["Find a stay", "Your reservations", "Saved homes"].map((tab) => (
          <button
            key={tab}
            role="tab"
            aria-selected={activeTab === tab}
            className={activeTab === tab ? "active" : ""}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>
      <form className="search-fields" onSubmit={submit}>
        <label className="search-field">
          <span className="field-label">Where</span>
          <input
            value={destination}
            onChange={(event) => setDestination(event.target.value)}
            placeholder="Search destinations"
            aria-label="Destination"
          />
        </label>
        <label className="search-field">
          <span className="field-label">Check-in</span>
          <input
            type="date"
            value={checkIn}
            onChange={(event) => setCheckIn(event.target.value)}
            aria-label="Check-in date"
          />
        </label>
        <label className="search-field">
          <span className="field-label">Check-out</span>
          <input
            type="date"
            value={checkOut}
            min={checkIn}
            onChange={(event) => setCheckOut(event.target.value)}
            aria-label="Check-out date"
          />
        </label>
        <label className="search-field">
          <span className="field-label">Who</span>
          <select value={guests} onChange={(event) => setGuests(event.target.value)} aria-label="Guests">
            <option>Add guests</option>
            <option>1 guest</option>
            <option>2 guests</option>
            <option>3 guests</option>
            <option>4+ guests</option>
          </select>
        </label>
        <button className="search-button" type="submit" aria-label="Search">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <circle cx="10" cy="10" r="7" stroke="white" strokeWidth="2"/>
            <line x1="15" y1="15" x2="21" y2="21" stroke="white" strokeWidth="2"/>
          </svg>
        </button>
      </form>
    </section>
  );
}

export default function HomePage() {
  const [saved, setSaved] = useState<number[]>([2]);
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleSaved = (index: number) => {
    setSaved((current) =>
      current.includes(index) ? current.filter((item) => item !== index) : [...current, index],
    );
  };

  return (
    <div className="page-background" id="top">
      {/* Header Row 1 */}
      <header className="header-top">
        <AirbnbLogo />
        <nav className="main-nav" aria-label="Primary navigation">
          <a href="#top">Home</a>
          <a href="#stays">Explore</a>
          <a href="#footer">Become a host</a>
        </nav>
        <div className="header-actions">
          <button aria-label="Choose language" className="icon-btn">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M8 4V8L10 10" stroke="currentColor" strokeWidth="1.5"/>
            </svg>
          </button>
          <button
            aria-label="Open navigation menu"
            className="icon-btn"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <line x1="2" y1="4" x2="14" y2="4" stroke="currentColor" strokeWidth="1.5"/>
              <line x1="2" y1="8" x2="14" y2="8" stroke="currentColor" strokeWidth="1.5"/>
              <line x1="2" y1="12" x2="14" y2="12" stroke="currentColor" strokeWidth="1.5"/>
            </svg>
          </button>
          <button
            className="profile-button"
            aria-label="Profile"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <circle cx="10" cy="10" r="9" stroke="#717171" strokeWidth="1.5"/>
              <circle cx="10" cy="7" r="3" fill="#717171"/>
              <path d="M4 17C4 14 7 12 10 12C13 12 16 14 16 17" stroke="#717171" strokeWidth="1.5"/>
            </svg>
          </button>
        </div>
        {menuOpen && (
          <div className="profile-menu">
            <button>Log in</button>
            <button>Sign up</button>
            <button>Help Center</button>
          </div>
        )}
      </header>

      {/* Header Row 2 - Category Nav */}
      <nav className="category-nav" aria-label="Travel categories">
        <ul className="category-links">
          <li><a href="#top" className="active">Home</a></li>
          <li><a href="#stays">Stays</a></li>
          <li><a href="#stays">Experiences</a></li>
          <li><a href="#stays">Online Experiences</a></li>
          <li><a href="#inspiration">Travel Inspiration</a></li>
        </ul>
        <a className="help-link" href="#footer">Help</a>
      </nav>

      <main className="app-shell">

        {/* Hero Section */}
        <section className="hero">
          <div className="hero-photo-wrapper">
            <img src={`${assetPath}/hero-bg.png`} alt="A modern coastal home at sunset" className="hero-photo" />
          </div>
          <div className="hero-shade" />
          <div className="hero-copy">
            <h1>Start your trip</h1>
            <p>Find a place to stay with Airbnb</p>
            <a href="#stays" className="explore-button">Explore stays</a>
          </div>
        </section>

        {/* Search Panel */}
        <SearchPanel />

        {/* Popular Stays */}
        <section className="content-section stays-section" id="stays">
          <div className="section-heading">
            <h2>Stay in Seoul</h2>
            <a href="#stays" className="view-all">View all stays</a>
          </div>
          <div className="stays-grid">
            {stays.map((stay, index) => (
              <StayCard
                key={stay.name}
                stay={stay}
                saved={saved.includes(index)}
                onSave={() => toggleSaved(index)}
              />
            ))}
          </div>
        </section>

        <div className="section-divider" />

        {/* Your Reservations */}
        <section className="content-section reservations-section">
          <div className="section-heading">
            <h2>Your reservations</h2>
            <a href="#reservations" className="view-all">View all reservations</a>
          </div>
          <div className="reservations-grid" id="reservations">
            {reservations.map((reservation) => (
              <ReservationCard key={reservation.name} reservation={reservation} />
            ))}
          </div>
        </section>
      </main>

      {/* Travel Inspiration */}
      <section className="inspiration" id="inspiration">
        <h2>Inspiration for future getaways</h2>
        <div className="inspiration-tabs">
          {["Popular", "Arts & Culture", "Beaches", "Mountains", "Outdoors", "Unique Stays", "Travel Tips"].map(
            (item) => (
              <button key={item}>{item}</button>
            ),
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="footer" id="footer">
        <div className="footer-columns">
          <div>
            <h3>Destinations</h3>
            <ul>
              <li>Jeju Island</li>
              <li>Tokyo</li>
              <li>Kyoto</li>
              <li>Bali</li>
              <li>Paris</li>
              <li>Seoul</li>
              <li>New York</li>
              <li>London</li>
            </ul>
          </div>
          <div>
            <h3>Support</h3>
            <ul>
              <li>Help Center</li>
              <li>Safety Information</li>
              <li>Cancellation Options</li>
              <li>Airbnb Neighbor</li>
              <li>Community Forum</li>
              <li>Trust & Safety</li>
            </ul>
          </div>
          <div>
            <h3>Hosting</h3>
            <ul>
              <li>Become a Host</li>
              <li>Hosting Resources</li>
              <li>Airbnb your experience</li>
              <li>Community Support</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2024 Airbnb, Inc.</span>
          <span>Privacy</span>
          <span>Terms</span>
          <span>Sitemap</span>
          <span>Cookie Preferences</span>
        </div>
      </footer>
    </div>
  );
}
