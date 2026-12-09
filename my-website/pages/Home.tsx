import { useState } from "react";
import { Button } from "@/components/Button";
import { Card, CardStarIcon } from "@/components/Card";
import { Chips } from "@/components/Chips";
import { Link } from "@/components/Link";
import heroBeachVilla from "../../my-assets/images/hero-beach-villa.png";
import logoWhite from "../../my-assets/images/Airbnb-logo-White.png";
import res1 from "../../my-assets/images/res-1.png";
import res2 from "../../my-assets/images/res-2.png";
import res3 from "../../my-assets/images/res-3.png";
import res4 from "../../my-assets/images/res-4.png";
import stay1 from "../../my-assets/images/stay-1.png";
import stay2 from "../../my-assets/images/stay-2.png";
import stay3 from "../../my-assets/images/stay-3.png";
import stay4 from "../../my-assets/images/stay-4.png";
import stay5 from "../../my-assets/images/stay-5.png";
import stay6 from "../../my-assets/images/stay-6.png";
import iconAll from "../../my-assets/icons/Type=All.svg";
import iconHomes from "../../my-assets/icons/Type=Homes.svg";
import iconHotels from "../../my-assets/icons/Type=Hotels.svg";
import iconExperiences from "../../my-assets/icons/Type=Experiences.svg";
import iconServices from "../../my-assets/icons/Type=Services.svg";
import "./Home.css";

const SERVICES = [
  { id: "all", label: "All", icon: iconAll },
  { id: "homes", label: "Homes", icon: iconHomes },
  { id: "hotels", label: "Hotels", icon: iconHotels },
  { id: "experiences", label: "Experience", icon: iconExperiences },
  { id: "services", label: "Services", icon: iconServices },
];

const RESERVATIONS = [
  { id: 1, img: res1, status: "CANCELED", title: "Tiny house, tiny farm", code: "Reservation code: XWPQXVP29D" },
  { id: 2, img: res2, status: "CANCELED", title: "Tiny house, tiny farm", code: "Reservation code: XWPQXVP29D" },
  { id: 3, img: res3, status: "CANCELED", title: "Tiny house, tiny farm", code: "Reservation code: XWPQXVP29D" },
  { id: 4, img: res4, status: "CANCELED", title: "Tiny house, tiny farm", code: "Reservation code: XWPQXVP29D" },
];

const FILTER_OPTIONS = ["Hotels", "Motel", "Guesthouse", "Resort"];

const SEOUL_STAYS = [
  { id: 1, img: stay1, location: "Groveland, California", sub: "Yosemite National Park", rating: "4.91", price: "$289", dates: "Oct 23–28" },
  { id: 2, img: stay2, location: "Groveland, California", sub: "Yosemite National Park", rating: "4.91", price: "$289", dates: "Oct 23–28" },
  { id: 3, img: stay3, location: "Groveland, California", sub: "Yosemite National Park", rating: "4.91", price: "$289", dates: "Oct 23–28" },
  { id: 4, img: stay4, location: "Groveland, California", sub: "Yosemite National Park", rating: "4.91", price: "$289", dates: "Oct 23–28" },
  { id: 5, img: stay5, location: "Groveland, California", sub: "Yosemite National Park", rating: "4.91", price: "$289", dates: "Oct 23–28" },
  { id: 6, img: stay6, location: "Groveland, California", sub: "Yosemite National Park", rating: "4.91", price: "$289", dates: "Oct 23–28" },
];

const GETAWAY_TABS = [
  "Popular",
  "Arts & culture",
  "Beach",
  "Mountains",
  "Outdoors",
  "Things to do",
  "Travel tips & inspiration",
  "Airbnb-friendly apartments",
];

const GETAWAYS = [
  ["Washington", "Apartment rentals"],
  ["West Palm Beach", "Cottage rentals"],
  ["Savannah", "Villa rentals"],
  ["Manhattan", "Vacation rentals"],
  ["Kansas City", "Apartment rentals"],
  ["Destin", "House rentals"],
  ["Amsterdam", "Cabin rentals"],
  ["St. Petersburg", "Vacation rentals"],
  ["Las Vegas", "House rentals"],
  ["Cartagena", "Villa rentals"],
  ["Milan", "Condo rentals"],
  ["Pocono Mountains", "Monthly Rentals"],
  ["Sacramento", "Apartment rentals"],
  ["Jersey City", "House rentals"],
  ["Broken Bow", "Cottage rentals"],
  ["Osaka", "House rentals"],
  ["Sarasota", "House rentals"],
];

const FOOTER_COLS = [
  {
    title: "Support",
    links: ["Help Center", "Get help with a safety issue", "AirCover", "Travel insurance", "Anti-discrimination", "Disability support", "Cancellation options", "Report neighborhood concern"],
  },
  {
    title: "Hosting",
    links: ["Airbnb your home", "Airbnb your hotel", "Airbnb your experience", "Airbnb your service", "AirCover for Hosts", "Earnings Protection", "Hosting resources", "Community Center", "Hosting responsibly", "Airbnb-friendly apartments", "Join a free hosting class", "Find a co-host", "Refer a host"],
  },
  {
    title: "Airbnb",
    links: ["2026 Summer Release", "Newsroom", "Careers", "Investors", "Gift cards", "Airbnb.org emergency stays"],
  },
];

export default function Home() {
  const [activeService, setActiveService] = useState("all");
  const [activeFilter, setActiveFilter] = useState("Hotels");
  const [activeGetawayTab, setActiveGetawayTab] = useState("Popular");
  const [savedIds, setSavedIds] = useState<number[]>([]);
  const [where, setWhere] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(1);
  const [whoOpen, setWhoOpen] = useState(false);

  const toggleSave = (id: number) => {
    setSavedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div className="home-page">
      {/* 1. Hero & Transparent Top Navigation */}
      <section className="home-hero">
        <img src={heroBeachVilla} alt="Beachfront villa" className="home-hero__bg" />
        <div className="home-hero__scrim" />

        <header className="home-hero__nav">
          <a href="/" onClick={(e) => { e.preventDefault(); window.location.assign("/"); }}>
            <img src={logoWhite} alt="airbnb" className="home-hero__logo" />
          </a>
          <div className="home-hero__actions">
            <button type="button" className="home-hero__host">Become a Host</button>
            <button type="button" className="home-hero__globe" aria-label="Language">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                <circle cx="8" cy="8" r="6.5" />
                <ellipse cx="8" cy="8" rx="3" ry="6.5" />
                <path d="M1.5 8h13" />
              </svg>
            </button>
            <button type="button" className="home-hero__profile" aria-label="Account menu">
              <svg width="14" height="10" viewBox="0 0 14 10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
                <path d="M1 1h12M1 5h12M1 9h12" />
              </svg>
              <span className="home-hero__avatar">
                <svg width="15" height="15" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                  <circle cx="8" cy="5.5" r="2.5" />
                  <path d="M3 13.5c0-2.5 2.2-4 5-4s5 1.5 5 4" />
                </svg>
                <span className="home-hero__dot" aria-hidden="true" />
              </span>
            </button>
          </div>
        </header>

        <div className="home-hero__content">
          <h1 className="home-hero__title">Start Your Trip with Airbnb</h1>
          <div className="home-hero__search" role="search" aria-label="Search stays">
            <label className="home-hero__seg">
              <span className="home-hero__seg-label">Where</span>
              <input
                type="text"
                className="home-hero__input"
                placeholder="Search destinations"
                value={where}
                onChange={(e) => setWhere(e.target.value)}
              />
            </label>
            <label className="home-hero__seg">
              <span className="home-hero__seg-label">Check-in</span>
              <input
                type="date"
                className="home-hero__input"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
              />
            </label>
            <label className="home-hero__seg">
              <span className="home-hero__seg-label">Check-out</span>
              <input
                type="date"
                className="home-hero__input"
                value={checkOut}
                min={checkIn || undefined}
                onChange={(e) => setCheckOut(e.target.value)}
              />
            </label>
            <button type="button" className="home-hero__seg" onClick={() => setWhoOpen((v) => !v)}>
              <span className="home-hero__seg-label">Who</span>
              <span className="home-hero__seg-placeholder">
                {guests > 0 ? `${guests} ${guests === 1 ? "guest" : "guests"}` : "Add guests"}
              </span>
            </button>
            <button type="button" className="home-hero__search-btn" aria-label="Search">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <circle cx="7" cy="7" r="4.75" />
                <path d="M10.5 10.5L14 14" />
              </svg>
            </button>
            {whoOpen && (
              <div className="home-hero__who-popover">
                <span style={{ fontSize: 14, fontWeight: 600 }}>Guests</span>
                <button type="button" className="home-hero__stepper-btn" onClick={() => setGuests((g) => Math.max(1, g - 1))}>−</button>
                <span style={{ minWidth: 18, textAlign: "center", fontWeight: 600 }}>{guests}</span>
                <button type="button" className="home-hero__stepper-btn" onClick={() => setGuests((g) => Math.min(12, g + 1))}>+</button>
              </div>
            )}
          </div>
        </div>
      </section>

      <main className="home-container">
        {/* 2. Service Category Bar */}
        <section className="home-services" aria-label="Categories">
          <div className="home-services__bar">
            {SERVICES.map((svc) => (
              <button
                key={svc.id}
                type="button"
                className={`home-services__tab ${activeService === svc.id ? "home-services__tab--active" : ""}`}
                onClick={() => setActiveService(svc.id)}
              >
                <img src={svc.icon} alt="" className="home-services__icon" />
                <span>{svc.label}</span>
              </button>
            ))}
          </div>
        </section>

        {/* 3. Your Reservations */}
        <section className="home-reservations">
          <div className="home-reservations__left">
            <h2 className="home-serif home-reservations__title">
              Your
              <br />
              Reservations
            </h2>
            <Button variant="primary" size="s" className="home-pill-cta">
              View all
            </Button>
          </div>
          <div className="home-reservations__grid">
            {RESERVATIONS.map((item) => (
              <Card key={item.id} className="home-res-card">
                <div className="home-res-card__media">
                  <img src={item.img} alt={item.title} className="home-res-card__img" />
                  <span className="home-res-card__badge">{item.status}</span>
                </div>
                <div className="home-res-card__body">
                  <span className="home-res-card__kicker">Your reservation</span>
                  <span className="home-res-card__name">{item.title}</span>
                  <span className="home-res-card__code">{item.code}</span>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* 4. Stay in Seoul */}
        <section className="home-seoul">
          <h2 className="home-serif home-seoul__title">Stay in Seoul</h2>
          <div className="home-seoul__filters">
            {FILTER_OPTIONS.map((opt) => (
              <Chips
                key={opt}
                selected={activeFilter === opt}
                className="home-filter-chip"
                onClick={() => setActiveFilter(opt)}
              >
                {opt}
              </Chips>
            ))}
            <Button variant="primary" size="s" className="home-pill-cta">
              Discover
            </Button>
          </div>

          <div className="home-seoul__grid">
            {SEOUL_STAYS.map((stay) => (
              <Card
                key={stay.id}
                className="home-stay-card"
                role="link"
                tabIndex={0}
                onClick={() => window.location.assign("/listing")}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    window.location.assign("/listing");
                  }
                }}
              >
                <div className="home-stay-card__top">
                  <div>
                    <p className="home-stay-card__place">{stay.location}</p>
                    <p className="home-stay-card__sub">{stay.sub}</p>
                  </div>
                  <div className="home-stay-card__right">
                    <span className="home-stay-card__rating">
                      <CardStarIcon />
                      {stay.rating}
                    </span>
                    <span className="home-stay-card__price">
                      <strong>{stay.price}</strong> night
                    </span>
                  </div>
                </div>
                <div className="home-stay-card__media">
                  <img src={stay.img} alt={stay.location} className="home-stay-card__img" />
                  <button
                    type="button"
                    className="home-stay-card__heart"
                    aria-label="Save listing"
                    aria-pressed={savedIds.includes(stay.id)}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleSave(stay.id);
                    }}
                  >
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill={savedIds.includes(stay.id) ? "currentColor" : "none"}
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <path d="M12 20.5s-7.5-4.7-9.6-9.2C1.1 8.4 2.7 5 6.2 4.6c2-.2 3.8.8 4.8 2.3 1-1.5 2.8-2.5 4.8-2.3 3.5.4 5.1 3.8 3.8 6.7-2.1 4.5-9.6 9.2-9.6 9.2z" />
                    </svg>
                  </button>
                  <span className="home-stay-card__date">{stay.dates}</span>
                  <div className="home-stay-card__dots" aria-hidden="true">
                    <span className="home-stay-card__dot home-stay-card__dot--active" />
                    <span className="home-stay-card__dot" />
                    <span className="home-stay-card__dot" />
                    <span className="home-stay-card__dot" />
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>
      </main>

      {/* 5. Getaways & 3-Column Footer */}
      <footer className="home-footer-band">
        <div className="home-container">
          <h3 className="home-getaways__heading">Inspiration for future getaways</h3>
          <div className="home-getaways__tabs" role="tablist">
            {GETAWAY_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={activeGetawayTab === tab}
                className={`home-getaways__tab ${activeGetawayTab === tab ? "home-getaways__tab--active" : ""}`}
                onClick={() => setActiveGetawayTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="home-getaways__grid">
            {GETAWAYS.map(([city, type]) => (
              <div key={city} className="home-getaways__item">
                <span className="home-getaways__city">{city}</span>
                <span className="home-getaways__type">{type}</span>
              </div>
            ))}
            <div className="home-getaways__item">
              <Link variant="subtle" size="md" icon href="#show-more">
                Show more
              </Link>
            </div>
          </div>

          <div className="home-footer__cols">
            {FOOTER_COLS.map((col) => (
              <div key={col.title}>
                <h4 className="home-footer__col-title">{col.title}</h4>
                <ul className="home-footer__list">
                  {col.links.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="home-footer__bottom">
            <span>© 2026 Airbnb, Inc. · Privacy · Terms · Your Privacy Choices</span>
            <div className="home-footer__meta">
              <span>English (US)</span>
              <span>₩ KRW</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
