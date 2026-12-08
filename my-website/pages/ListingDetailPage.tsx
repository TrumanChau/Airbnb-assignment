import { useState } from "react";
import "./ListingDetailPage.css";

const ASSET = "/assets";

/* ── Photo data ── */
const galleryPhotos = [
  { src: "stay-gangnam.png", alt: "Main property view" },
  { src: "stay-itaewon.png", alt: "Living area" },
  { src: "stay-namsan.png", alt: "Kitchen" },
  { src: "stay-hongdae.png", alt: "Bedroom" },
  { src: "reservation-ocean.png", alt: "Bathroom" },
] as const;

const bedroomPhotos = [
  { src: "reservation-cozy.png", label: "Bedroom 1 · 1 Queen Bed" },
  { src: "reservation-city.png", label: "Bedroom 2 · 1 Queen Bed" },
];

/* ── Icons ── */
function AirbnbLogo() {
  return (
    <a className="brand" href="/" aria-label="Airbnb home">
      <img className="logo-icon" src="/assets/airbnb-logo.png" alt="Airbnb" />
    </a>
  );
}

function SearchIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
      <circle cx="7" cy="7" r="5" stroke="white" strokeWidth="2"/>
      <line x1="11" y1="11" x2="14" y2="14" stroke="white" strokeWidth="2"/>
    </svg>
  );
}

function ShareIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
      <path d="M4 12L12 4M12 4H6M12 4V10" stroke="currentColor" strokeWidth="1.5"/>
    </svg>
  );
}

function HeartIcon({ filled }: { filled: boolean }) {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
      <path d="M8 14l-5.5-5C1 7.5 1 5 2.5 3.5S6 2 8 4c2-2 4.5-1.5 5.5 0S15 7.5 13.5 9L8 14z" fill={filled ? "#FF385C" : "none"} stroke="currentColor" strokeWidth="1.5"/>
    </svg>
  );
}

function StarIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor">
      <path d="M8 1l2.2 4.5 4.8.7-3.5 3.4.8 4.8L8 12.2 3.7 14.4l.8-4.8L1 6.2l4.8-.7L8 1z"/>
    </svg>
  );
}

function GridIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <rect x="1" y="1" width="6" height="6" stroke="currentColor" strokeWidth="1.5"/>
      <rect x="9" y="1" width="6" height="6" stroke="currentColor" strokeWidth="1.5"/>
      <rect x="1" y="9" width="6" height="6" stroke="currentColor" strokeWidth="1.5"/>
      <rect x="9" y="9" width="6" height="6" stroke="currentColor" strokeWidth="1.5"/>
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M6 6L18 18M6 18L18 6" stroke="currentColor" strokeWidth="2"/>
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M8 4V8L10 10" stroke="currentColor" strokeWidth="1.5"/>
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <line x1="2" y1="4" x2="14" y2="4" stroke="currentColor" strokeWidth="1.5"/>
      <line x1="2" y1="8" x2="14" y2="8" stroke="currentColor" strokeWidth="1.5"/>
      <line x1="2" y1="12" x2="14" y2="12" stroke="currentColor" strokeWidth="1.5"/>
    </svg>
  );
}

function UserIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <circle cx="10" cy="10" r="9" stroke="#717171" strokeWidth="1.5"/>
      <circle cx="10" cy="7" r="3" fill="#717171"/>
      <path d="M4 17C4 14 7 12 10 12C13 12 16 14 16 17" stroke="#717171" strokeWidth="1.5"/>
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M3 8L6.5 11.5L13 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function InfoIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M8 7V11M8 5V5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  );
}

function FlagIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
      <path d="M4 2V14M4 2H12L10 6L12 10H4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

/* ── Header ── */
function Header() {
  return (
    <header className="listing-header">
      <AirbnbLogo />
      <div className="header-search">
        <button className="search-pill" type="button" aria-label="Search">
          <span>Anywhere</span>
          <span className="divider">|</span>
          <span>Any week</span>
          <span className="divider">|</span>
          <span className="placeholder">Add guests</span>
          <span className="search-circle">
            <SearchIcon />
          </span>
        </button>
      </div>
      <nav className="header-nav" aria-label="Main navigation">
        <a href="/become-host">Become a Host</a>
        <button className="icon-btn" aria-label="Language">
          <GlobeIcon />
        </button>
        <button className="profile-btn" aria-label="Menu and profile">
          <MenuIcon />
          <UserIcon />
        </button>
      </nav>
    </header>
  );
}

/* ── Title Row ── */
function TitleRow({ saved, onToggleSave }: { saved: boolean; onToggleSave: () => void }) {
  function handleShare() {
    if (navigator.share) {
      void navigator.share({
        title: "서면/전포역5분/최대8인/프라이빗독채/계단없음/조용한숙소/사잇길",
        url: window.location.href,
      });
    } else {
      void navigator.clipboard?.writeText(window.location.href);
    }
  }

  return (
    <section className="title-row">
      <h1>Kalani's guesthouse TAHAA</h1>
      <div className="title-actions">
        <button className="action-btn" type="button" onClick={handleShare}>
          <ShareIcon />
          <span>Share</span>
        </button>
        <button
          className={`action-btn ${saved ? "saved" : ""}`}
          type="button"
          onClick={onToggleSave}
          aria-pressed={saved}
        >
          <HeartIcon filled={saved} />
          <span>{saved ? "Saved" : "Save"}</span>
        </button>
      </div>
    </section>
  );
}

/* ── Photo Gallery ── */
function PhotoGallery() {
  const [main, s1, s2, s3, s4] = galleryPhotos;
  return (
    <section className="photo-gallery" aria-label="Property photos">
      <div className="gallery-main">
        <img src={`${ASSET}/${main.src}`} alt={main.alt} />
      </div>
      <div className="gallery-side">
        <div className="gallery-row">
          <img src={`${ASSET}/${s1.src}`} alt={s1.alt} />
          <img src={`${ASSET}/${s2.src}`} alt={s2.alt} />
        </div>
        <div className="gallery-row">
          <img src={`${ASSET}/${s3.src}`} alt={s3.alt} />
          <div className="gallery-item-relative">
            <img src={`${ASSET}/${s4.src}`} alt={s4.alt} />
            <span className="show-all-btn">
              <GridIcon />
              사진 모두 보기 → See all photos
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Property Summary ── */
function PropertySummary() {
  return (
    <section className="property-summary">
      <h2>Entire home in Gangneung-si, South Korea</h2>
      <p className="summary-details">4 guests · 2 bedrooms · 2 beds · 2 bathrooms</p>
    </section>
  );
}

/* ── Guest Favourite ── */
function GuestFavourite() {
  return (
    <section className="guest-favourite">
      <div className="favourite-box">
        <strong>Guest favourite</strong>
        <span>One of the most loved homes on Airbnb, according to guests</span>
      </div>
      <div className="rating-display">
        <div className="rating-score">
          <b>4.98</b>
          <div className="stars">
            <StarIcon />
            <StarIcon />
            <StarIcon />
            <StarIcon />
            <StarIcon />
          </div>
        </div>
        <div className="review-count">
          <b>487</b>
          <span>Reviews</span>
        </div>
      </div>
    </section>
  );
}

/* ── Highlights ── */
function Highlights() {
  const highlights = [
    { title: "Top 10% of homes", text: "This home is highly ranked based on ratings, reviews and reliability." },
    { title: "Near Anmok Beach", text: "Anmok Beach is about an 8-min walk away, with the coast close by for a seaside outing." },
    { title: "Roomy home with a full kitchen", text: "A roomy private home with a full kitchen gives your group space to cook and settle in." },
    { title: "Guests praise the cleanliness", text: "Guests repeatedly praise the spotless rooms and thoughtful upkeep throughout the home." },
    { title: "Hosted by (host name)", text: "Superhost · 6 years hosting" },
  ];

  return (
    <section className="highlights">
      <h2>Highlights</h2>
      <ul>
        {highlights.map((item) => (
          <li key={item.title}>
            <div className="highlight-icon">
              <CheckIcon />
            </div>
            <div className="highlight-content">
              <strong>{item.title}</strong>
              <span>{item.text}</span>
            </div>
          </li>
        ))}
      </ul>
      <p className="learn-more">
        <InfoIcon />
        Learn more about summaries
      </p>
    </section>
  );
}

/* ── Translation Notice ── */
function TranslationNotice() {
  return (
    <div className="translation-notice">
      <span>Some info has been automatically translated.</span>
      <a href="#" className="show-original">Show original</a>
    </div>
  );
}

/* ── About This Place ── */
function AboutThisPlace() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className="about-place">
      <h2>About this place</h2>
      <p>This is' stay 2572 ', located on the way to Anmok Coffee Street.</p>
      <p>We will try to provide a complete 'rest' for our guests.</p>
      <p>Stay 2572 provides a 40-pyeong space used by the host as a private house.</p>
      <p>(This is for 4 people)</p>
      {expanded && (
        <p>
          Thoughtfully designed rooms open onto lush tropical gardens, creating a calm
          retreat close to Anmok Beach and local restaurants.
        </p>
      )}
      <button
        className="show-more-btn"
        type="button"
        onClick={() => setExpanded(!expanded)}
      >
        {expanded ? "Show less" : "Show more"}
      </button>
    </section>
  );
}

/* ── Where You'll Sleep ── */
function WhereYoullSleep() {
  return (
    <section className="sleeping-arrangements">
      <h2>Where you'll sleep</h2>
      <div className="bedroom-grid">
        {bedroomPhotos.map((bedroom) => (
          <div key={bedroom.src} className="bedroom-card">
            <img src={`${ASSET}/${bedroom.src}`} alt={bedroom.label} />
            <span>{bedroom.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ── Reservation Card ── */
function ReservationCard() {
  return (
    <aside className="reservation-card" aria-label="Book this property">
      <div className="reservation-header">
        <div className="price-display">
          <span className="price-original">$500</span>
          <span className="price-amount">$440</span>
          <span className="price-unit">night</span>
        </div>
        <span className="reservation-rating">
          <StarIcon /> 4.99 · 337 reviews
        </span>
      </div>

      <div className="reservation-fields">
        <div className="field-pair">
          <div className="field">
            <span className="field-label">CHECK-IN</span>
            <span className="field-value">2/6/2023</span>
          </div>
          <div className="field">
            <span className="field-label">CHECKOUT</span>
            <span className="field-value">2/11/2023</span>
          </div>
        </div>
        <div className="field full">
          <span className="field-label">GUESTS</span>
          <span className="field-value">1 guest</span>
        </div>
      </div>

      <a href="/booking" className="reserve-btn">Reserve</a>
      <p className="charge-note">You won't be charged yet</p>

      <div className="price-breakdown">
        <div className="price-row">
          <span>500 x 5 nights</span>
          <span>$2,500</span>
        </div>
        <div className="price-row">
          <span>Long stay discount</span>
          <span>-$300</span>
        </div>
        <div className="price-row">
          <span>Cleaning fee</span>
          <span>$200</span>
        </div>
        <div className="price-row">
          <span>Service fee</span>
          <span>$0</span>
        </div>
        <div className="price-row total">
          <strong>Total before taxes</strong>
          <strong>$2,400</strong>
        </div>
      </div>
    </aside>
  );
}

/* ── Report Listing Link ── */
function ReportListing() {
  return (
    <a href="#" className="report-link">
      <FlagIcon />
      리스팅 신고하기
    </a>
  );
}

/* ── Inspiration (same as Home page) ── */
function Inspiration() {
  return (
    <section className="inspiration">
      <h2>Inspiration for future getaways</h2>
      <div className="inspiration-tabs">
        {["Popular", "Arts & Culture", "Beaches", "Mountains", "Outdoors", "Unique Stays", "Travel Tips"].map(
          (item) => (
            <button key={item}>{item}</button>
          ),
        )}
      </div>
    </section>
  );
}

/* ── Footer (same as Home page) ── */
function Footer() {
  return (
    <footer className="footer">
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
      </div>
    </footer>
  );
}

/* ── Main Page ── */
export default function ListingDetailPage() {
  const [saved, setSaved] = useState(false);

  return (
    <div className="listing-page">
      <Header />

      <main className="listing-content">
        <TitleRow saved={saved} onToggleSave={() => setSaved(!saved)} />
        <PhotoGallery />

        <div className="listing-layout">
          <div className="listing-main">
            <PropertySummary />
            <GuestFavourite />
            <Highlights />
            <TranslationNotice />
            <AboutThisPlace />
            <WhereYoullSleep />
          </div>
          <div className="listing-sidebar">
            <ReservationCard />
            <ReportListing />
          </div>
        </div>
      </main>

      <Inspiration />
      <Footer />
    </div>
  );
}
